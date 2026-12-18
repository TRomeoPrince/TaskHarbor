import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore } from '../store.js';
import {
  approveClientSettlement, getClientSettlement, getClientSettlementEvents,
  initializeClientSettlements, markClientSettlementOutcomeUnknown,
  reconcileClientSettlement, rejectClientSettlement, requestClientSettlement,
  startClientSettlementProcessing
} from '../client-settlement.js';

function fixture() {
  const db=openStore(':memory:');
  initializeClientSettlements(db);
  const created=requestClientSettlement(db,{
    idempotencyKey:'closeout-1',clientRef:'client-1',campaignRef:'campaign-1',
    currency:'USD',unusedFundsMinor:100000,memberObligationsMinor:25000,
    settlementMinor:75000,choice:'refund',requestedBy:'client-1',reason:'Campaign closeout'
  });
  return {db,id:created.settlement.id};
}

test('reserves member obligations before permitting client refund or credit',()=>{
  const {db}=fixture();
  try {
    assert.throws(()=>requestClientSettlement(db,{
      idempotencyKey:'too-large',clientRef:'client-1',campaignRef:'campaign-1',
      currency:'USD',unusedFundsMinor:100000,memberObligationsMinor:25000,
      settlementMinor:80000,choice:'account_credit',requestedBy:'client-1',reason:'Overdraw'
    }),/after member obligations/);
  } finally {db.close();}
});

test('requires independent approval, processing and reconciliation with evidence',()=>{
  const {db,id}=fixture();
  try {
    assert.throws(()=>approveClientSettlement(db,{id,actorId:'client-1',actionKey:'approve',reason:'self'}),/cannot approve/);
    approveClientSettlement(db,{id,actorId:'finance-1',actionKey:'approve',reason:'Verified closeout'});
    assert.throws(()=>startClientSettlementProcessing(db,{id,actorId:'finance-1',actionKey:'process',reason:'same person'}),/independent/);
    startClientSettlementProcessing(db,{id,actorId:'ops-1',actionKey:'process',reason:'Refund submitted'});
    assert.throws(()=>reconcileClientSettlement(db,{id,actorId:'ops-1',actionKey:'reconcile',reason:'same person',evidenceRef:'ev-1',externalRef:'bank-1'}),/independent/);
    const result=reconcileClientSettlement(db,{id,actorId:'audit-1',actionKey:'reconcile',reason:'Bank settlement matched',evidenceRef:'ev-1',externalRef:'bank-1'});
    assert.equal(result.settlement.status,'settled');
    assert.equal(getClientSettlementEvents(db,id).length,4);
  } finally {db.close();}
});

test('unknown provider result cannot be blindly reprocessed and needs independent evidence',()=>{
  const {db,id}=fixture();
  try {
    approveClientSettlement(db,{id,actorId:'finance-1',actionKey:'approve',reason:'Approved'});
    startClientSettlementProcessing(db,{id,actorId:'ops-1',actionKey:'process',reason:'Sent'});
    markClientSettlementOutcomeUnknown(db,{id,actorId:'ops-1',actionKey:'unknown',reason:'Provider confirmation pending'});
    assert.throws(()=>startClientSettlementProcessing(db,{id,actorId:'ops-2',actionKey:'retry',reason:'Retry'}),/Cannot processing from outcome_unknown/);
    reconcileClientSettlement(db,{id,actorId:'audit-1',actionKey:'reconcile',reason:'Matched',evidenceRef:'ev-2',externalRef:'bank-2'});
    assert.equal(getClientSettlement(db,id).status,'settled');
  } finally {db.close();}
});

test('request idempotency rejects changed details and event history is immutable',()=>{
  const {db,id}=fixture();
  try {
    const duplicate=requestClientSettlement(db,{
      idempotencyKey:'closeout-1',clientRef:'client-1',campaignRef:'campaign-1',
      currency:'USD',unusedFundsMinor:100000,memberObligationsMinor:25000,
      settlementMinor:75000,choice:'refund',requestedBy:'client-1',reason:'Campaign closeout'
    });
    assert.equal(duplicate.settlement.id,id);
    assert.equal(duplicate.duplicate,true);
    assert.throws(()=>requestClientSettlement(db,{
      idempotencyKey:'closeout-1',clientRef:'client-1',campaignRef:'campaign-1',
      currency:'USD',unusedFundsMinor:100000,memberObligationsMinor:25000,
      settlementMinor:70000,choice:'refund',requestedBy:'client-1',reason:'Changed'
    }),/different settlement details/);
    assert.throws(()=>db.prepare('DELETE FROM client_settlement_events WHERE settlement_id=?').run(id),/immutable/);
  } finally {db.close();}
});

test('supports rejection without allowing later processing',()=>{
  const {db,id}=fixture();
  try {
    rejectClientSettlement(db,{id,actorId:'finance-1',actionKey:'reject',reason:'Evidence incomplete'});
    assert.equal(getClientSettlement(db,id).status,'rejected');
    assert.throws(()=>startClientSettlementProcessing(db,{id,actorId:'ops-1',actionKey:'process',reason:'Attempt'}),/Cannot processing from rejected/);
  } finally {db.close();}
});
