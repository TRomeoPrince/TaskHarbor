import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore } from '../store.js';
import {
  createCampaignFundingAccount, createCampaignFundingHold, getCampaignFundingAudit,
  getCampaignFundingSnapshot, initializeCampaignFunding, recordClearedCampaignFunding,
  releaseCampaignFundingHold, releaseCampaignReservation, reserveCampaignCapacity,
  setCampaignFundingStatus, consumeCampaignReservation, updateCampaignReservationKind
} from '../campaign-funding.js';

function fixture() {
  const db=openStore(':memory:');
  initializeCampaignFunding(db);
  createCampaignFundingAccount(db,{campaignId:'camp-1',currency:'UGX',actorId:'finance-1',reason:'Approved campaign'});
  return {db};
}
function fund(db,amount=100000,key='receipt-1') {
  return recordClearedCampaignFunding(db,{campaignId:'camp-1',idempotencyKey:key,amountMinor:amount,
    actorId:'verifier-1',evidenceRef:'bank-statement-line-55',externalRef:key,description:'Cleared bank receipt verified'});
}
function reserve(db,amount,key='claim-1') {
  return reserveCampaignCapacity(db,{campaignId:'camp-1',idempotencyKey:key,memberId:'member-1',
    taskId:'task-1',amountMinor:amount,actorId:'task-engine',reason:'Worst-case reward and cost reserve'});
}

test('only verified cleared funding increases campaign capacity',()=>{
 const {db}=fixture();try{
  const snap= fund(db,50000).snapshot;
  assert.equal(snap.clearedFundingMinor,50000);assert.equal(snap.freeCapacityMinor,50000);
 }finally{db.close();}
});

test('reserves full work exposure and rejects claims beyond free capacity',()=>{
 const {db}=fixture();try{
  fund(db,50000);const first=reserve(db,35000);
  assert.equal(first.snapshot.freeCapacityMinor,15000);
  assert.throws(()=>reserve(db,15001,'claim-2'),/Insufficient cleared/);
  assert.equal(getCampaignFundingSnapshot(db,'camp-1').reservedMinor,35000);
 }finally{db.close();}
});

test('serial reservation checks prevent spending the same campaign capacity twice',()=>{
 const {db}=fixture();try{
  fund(db,10000);reserve(db,7000);
  assert.throws(()=>reserve(db,7000,'claim-2'),/Insufficient cleared/);
  assert.equal(getCampaignFundingSnapshot(db,'camp-1').freeCapacityMinor,3000);
 }finally{db.close();}
});

test('reservation retries are idempotent and conflicting retries are rejected',()=>{
 const {db}=fixture();try{
  fund(db);const a=reserve(db,12000);const b=reserve(db,12000);
  assert.equal(b.reservation.id,a.reservation.id);assert.equal(b.duplicate,true);
  assert.throws(()=>reserve(db,13000),/different work/);
  assert.equal(getCampaignFundingSnapshot(db,'camp-1').reservedMinor,12000);
 }finally{db.close();}
});

test('pending review and approved unpaid remain reserved until terminal evidence',()=>{
 const {db}=fixture();try{
  fund(db);const r=reserve(db,20000).reservation;
  updateCampaignReservationKind(db,{reservationId:r.id,reservationKind:'pending_review',
    actorId:'reviewer-1',actionKey:'stage-1',reason:'Submission received'});
  updateCampaignReservationKind(db,{reservationId:r.id,reservationKind:'approved_unpaid',
    actorId:'reviewer-1',actionKey:'stage-2',reason:'Reward approved'});
  assert.throws(()=>updateCampaignReservationKind(db,{reservationId:r.id,reservationKind:'active_claim',
    actorId:'reviewer-1',actionKey:'stage-back',reason:'Invalid backwards move'}),/advance one stage/);
  assert.throws(()=>updateCampaignReservationKind(db,{reservationId:r.id,reservationKind:'approved_unpaid',
    actorId:'reviewer-1',actionKey:'stage-1',reason:'Conflicting replay'}),/different action/);
  assert.equal(getCampaignFundingSnapshot(db,'camp-1').reservedMinor,20000);
  consumeCampaignReservation(db,{reservationId:r.id,actorId:'finance-1',actionKey:'consume-1',
    reason:'Member earning posted in the approved accounting workflow',evidenceRef:'earning-decision-9'});
  const s=getCampaignFundingSnapshot(db,'camp-1');
  assert.equal(s.reservedMinor,0);assert.equal(s.consumedMinor,20000);assert.equal(s.freeCapacityMinor,80000);
 }finally{db.close();}
});

test('rejected or cancelled work releases reservation only with terminal evidence',()=>{
 const {db}=fixture();try{
  fund(db);const r=reserve(db,15000).reservation;
  releaseCampaignReservation(db,{reservationId:r.id,actorId:'reviewer-1',actionKey:'release-1',
    reason:'Terminal rejection recorded',evidenceRef:'decision-12'});
  assert.equal(getCampaignFundingSnapshot(db,'camp-1').reservedMinor,0);
  assert.equal(getCampaignFundingSnapshot(db,'camp-1').freeCapacityMinor,100000);
 }finally{db.close();}
});

test('refund and risk holds reduce free capacity until explicitly released',()=>{
 const {db}=fixture();try{
  fund(db);const hold=createCampaignFundingHold(db,{campaignId:'camp-1',idempotencyKey:'risk-1',
    holdType:'risk',amountMinor:25000,actorId:'finance-1',reason:'Receipt dispute reserve',evidenceRef:'case-1'});
  assert.equal(hold.snapshot.freeCapacityMinor,75000);
  assert.throws(()=>reserve(db,75001),/Insufficient cleared/);
  releaseCampaignFundingHold(db,{holdId:hold.hold.id,actorId:'finance-2',actionKey:'release-risk-1',
    reason:'Dispute resolved',evidenceRef:'case-closed-1'});
  assert.equal(getCampaignFundingSnapshot(db,'camp-1').freeCapacityMinor,100000);
 }finally{db.close();}
});

test('paused and closed campaigns cannot accept new reservations; closure requires no open obligations',()=>{
 const {db}=fixture();try{
  fund(db);const r=reserve(db,1000).reservation;
  assert.throws(()=>setCampaignFundingStatus(db,{campaignId:'camp-1',status:'closed',actorId:'owner-1',actionKey:'close-1',reason:'Close'}),/reservations remain/);
  setCampaignFundingStatus(db,{campaignId:'camp-1',status:'paused',actorId:'owner-1',actionKey:'pause-1',reason:'Funding review'});
  assert.throws(()=>reserve(db,1000,'claim-2'),/not accepting/);
  releaseCampaignReservation(db,{reservationId:r.id,actorId:'reviewer-1',actionKey:'release-1',reason:'Work cancelled',evidenceRef:'cancel-1'});
  setCampaignFundingStatus(db,{campaignId:'camp-1',status:'closed',actorId:'owner-1',actionKey:'close-2',reason:'Settled'});
  assert.equal(getCampaignFundingSnapshot(db,'camp-1').status,'closed');
 }finally{db.close();}
});

test('funding and audit history are immutable and idempotent',()=>{
 const {db}=fixture();try{
  const a=fund(db,50000);const b=fund(db,50000);
  assert.equal(b.duplicate,true);
  assert.equal(a.event.id,b.event.id);
  assert.throws(()=>db.prepare('UPDATE campaign_funding_events SET amount_minor=1').run(),/immutable/);
  assert.throws(()=>db.prepare('DELETE FROM campaign_funding_audit_events').run(),/immutable/);
  assert.ok(getCampaignFundingAudit(db,'camp-1').length>=2);
 }finally{db.close();}
});

test('does not accept invalid minor-unit amounts, currencies or missing evidence',()=>{
 const {db}=fixture();try{
  assert.throws(()=>recordClearedCampaignFunding(db,{campaignId:'camp-1',idempotencyKey:'bad',amountMinor:1.2,
    actorId:'v',evidenceRef:'e',description:'bad'}),/positive integer/);
  assert.throws(()=>createCampaignFundingAccount(db,{campaignId:'bad',currency:'US',actorId:'a',reason:'x'}),/ISO currency/);
  assert.throws(()=>recordClearedCampaignFunding(db,{campaignId:'camp-1',idempotencyKey:'bad2',amountMinor:100,
    actorId:'v',evidenceRef:'',description:'bad'}),/evidence/);
 }finally{db.close();}
});
