import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore } from '../store.js';
import {
  approvePayoutControlRequest, createPayoutControlRequest, getPayoutControlEvents,
  getPayoutControlRequest, initializePayoutApprovals, markPayoutControlDispatched,
  markPayoutControlOutcomeUnknown, reconcilePayoutControlRequest,
  rejectPayoutControlRequest
} from '../finance-payout-approvals.js';

function fixture() {
  const db = openStore(':memory:');
  initializePayoutApprovals(db);
  const created = createPayoutControlRequest(db, {
    idempotencyKey:'withdrawal-001', memberId:'member-1', amountMinor:12500,
    currency:'USD', destinationRef:'vault-ref-abc', requestedBy:'member-1',
    reason:'Member requested withdrawal'
  });
  return { db, requestId:created.request.id };
}

test('requires an independent approver and records immutable approval history', () => {
  const {db,requestId}=fixture();
  try {
    assert.throws(()=>approvePayoutControlRequest(db,{requestId,actorId:'member-1',actionKey:'approve-1',reason:'self'}),/cannot approve/);
    const result=approvePayoutControlRequest(db,{requestId,actorId:'finance-1',actionKey:'approve-1',reason:'Verified request'});
    assert.equal(result.request.status,'approved');
    assert.throws(()=>db.prepare('DELETE FROM payout_control_events WHERE request_id=?').run(requestId),/immutable/);
    assert.equal(getPayoutControlEvents(db,requestId).length,2);
  } finally { db.close(); }
});

test('separates requester, approver, dispatcher and reconciler', () => {
  const {db,requestId}=fixture();
  try {
    approvePayoutControlRequest(db,{requestId,actorId:'finance-1',actionKey:'approve-1',reason:'Approved'});
    assert.throws(()=>markPayoutControlDispatched(db,{requestId,actorId:'finance-1',actionKey:'dispatch-1',reason:'Dispatch'}),/independent/);
    markPayoutControlDispatched(db,{requestId,actorId:'ops-1',actionKey:'dispatch-1',reason:'Manual dispatch recorded',evidenceRef:'dispatch-batch-7'});
    assert.throws(()=>reconcilePayoutControlRequest(db,{requestId,actorId:'ops-1',actionKey:'reconcile-1',outcome:'paid',reason:'Confirm',evidenceRef:'bank-ref-7'}),/independently/);
    const paid=reconcilePayoutControlRequest(db,{requestId,actorId:'audit-1',actionKey:'reconcile-1',outcome:'paid',reason:'Matched settlement',evidenceRef:'bank-ref-7'});
    assert.equal(paid.request.status,'paid');
  } finally { db.close(); }
});

test('keeps uncertain dispatch outcomes out of paid state until reconciliation', () => {
  const {db,requestId}=fixture();
  try {
    approvePayoutControlRequest(db,{requestId,actorId:'finance-1',actionKey:'approve-1',reason:'Approved'});
    markPayoutControlDispatched(db,{requestId,actorId:'ops-1',actionKey:'dispatch-1',reason:'Sent to bank'});
    const unknown=markPayoutControlOutcomeUnknown(db,{requestId,actorId:'ops-1',actionKey:'unknown-1',reason:'Provider confirmation delayed'});
    assert.equal(unknown.request.status,'outcome_unknown');
    assert.throws(()=>markPayoutControlDispatched(db,{requestId,actorId:'ops-2',actionKey:'dispatch-again',reason:'Retry'}),/cannot dispatched/);
    const failed=reconcilePayoutControlRequest(db,{requestId,actorId:'audit-1',actionKey:'reconcile-1',outcome:'failed',reason:'Bank confirms return',evidenceRef:'return-ref-1'});
    assert.equal(failed.request.status,'failed');
  } finally { db.close(); }
});

test('rejects duplicate or conflicting idempotency keys', () => {
  const {db,requestId}=fixture();
  try {
    const duplicate=createPayoutControlRequest(db,{idempotencyKey:'withdrawal-001',memberId:'member-1',amountMinor:12500,currency:'USD',destinationRef:'vault-ref-abc',requestedBy:'member-1',reason:'Member requested withdrawal'});
    assert.equal(duplicate.request.id,requestId);
    assert.equal(duplicate.duplicate,true);
    assert.throws(()=>createPayoutControlRequest(db,{idempotencyKey:'withdrawal-001',memberId:'member-1',amountMinor:13000,currency:'USD',destinationRef:'vault-ref-abc',requestedBy:'member-1',reason:'Changed amount'}),/different details/);
  } finally { db.close(); }
});

test('requires evidence and prevents reconciliation by an involved actor', () => {
  const {db,requestId}=fixture();
  try {
    approvePayoutControlRequest(db,{requestId,actorId:'finance-1',actionKey:'approve-1',reason:'Approved'});
    markPayoutControlDispatched(db,{requestId,actorId:'ops-1',actionKey:'dispatch-1',reason:'Sent'});
    assert.throws(()=>reconcilePayoutControlRequest(db,{requestId,actorId:'audit-1',actionKey:'reconcile-1',outcome:'paid',reason:'Matched',evidenceRef:''}),/evidence reference/);
    assert.equal(getPayoutControlRequest(db,requestId).status,'dispatched');
  } finally { db.close(); }
});

test('supports independent rejection and does not permit later dispatch', () => {
  const {db,requestId}=fixture();
  try {
    const rejected=rejectPayoutControlRequest(db,{requestId,actorId:'finance-1',actionKey:'reject-1',reason:'Destination mismatch'});
    assert.equal(rejected.request.status,'rejected');
    assert.throws(()=>markPayoutControlDispatched(db,{requestId,actorId:'ops-1',actionKey:'dispatch-1',reason:'Attempt'}),/cannot dispatched/);
  } finally { db.close(); }
});
