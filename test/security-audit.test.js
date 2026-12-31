import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore } from '../store.js';
import { appendSecurityAuditEvent, initializeSecurityAudit, verifySecurityAuditChain } from '../security-audit.js';

function fixture(){const db=openStore(':memory:');initializeSecurityAudit(db);return db;}
function event(overrides={}){return {
 actorId:'staff-1',actorRole:'finance.reviewer',action:'withdrawal.review',
 resourceType:'withdrawal',resourceId:'wd-1',requestId:'req-1',
 reason:'Reviewed supporting reference',outcome:'completed',
 beforeSummary:{status:'requested'},afterSummary:{status:'approved'},...overrides
};}

test('appends hash-linked audit events and verifies the chain',()=>{
 const db=fixture();try{
  const a=appendSecurityAuditEvent(db,event());
  const b=appendSecurityAuditEvent(db,event({requestId:'req-2',action:'withdrawal.approve'}));
  assert.equal(a.sequence,1);assert.equal(b.sequence,2);
  assert.equal(verifySecurityAuditChain(db).valid,true);
 }finally{db.close();}
});

test('rejects sensitive fields from before and after summaries',()=>{
 const db=fixture();try{
  assert.throws(()=>appendSecurityAuditEvent(db,event({afterSummary:{password:'dont-log'}})),/Sensitive field/);
  assert.throws(()=>appendSecurityAuditEvent(db,event({beforeSummary:{nested:{access_token:'dont-log'}}})),/Sensitive field/);
  assert.equal(verifySecurityAuditChain(db).eventsChecked,0);
 }finally{db.close();}
});

test('prevents update and delete of audit records',()=>{
 const db=fixture();try{
  appendSecurityAuditEvent(db,event());
  assert.throws(()=>db.prepare('UPDATE security_audit_events SET reason=?').run('rewritten'),/immutable/);
  assert.throws(()=>db.prepare('DELETE FROM security_audit_events').run(),/immutable/);
 }finally{db.close();}
});

test('detects a modified or broken hash chain',()=>{
 const db=fixture();try{
  appendSecurityAuditEvent(db,event());
  appendSecurityAuditEvent(db,event({requestId:'req-2'}));
  db.exec('DROP TRIGGER security_audit_no_update');
  db.prepare('UPDATE security_audit_events SET reason=? WHERE sequence=1').run('tampered');
  assert.equal(verifySecurityAuditChain(db).valid,false);
 }finally{db.close();}
});

test('rejects invalid outcomes and missing attribution',()=>{
 const db=fixture();try{
  assert.throws(()=>appendSecurityAuditEvent(db,event({outcome:'maybe'})),/Invalid audit outcome/);
  assert.throws(()=>appendSecurityAuditEvent(db,event({actorId:''})),/actor id/);
 }finally{db.close();}
});
