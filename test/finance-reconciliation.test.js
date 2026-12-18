import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore } from '../store.js';
import {
  addFinanceReconciliationLine, createFinanceReconciliationSession,
  flagFinanceReconciliationException, getFinanceReconciliationAudit,
  getFinanceReconciliationExceptions, getFinanceReconciliationLines,
  getFinanceReconciliationSnapshot, initializeFinanceReconciliation,
  matchFinanceReconciliationLines, signOffFinanceReconciliation
} from '../finance-reconciliation.js';

function fixture() {
  const db=openStore(':memory:');initializeFinanceReconciliation(db);
  const session=createFinanceReconciliationSession(db,{accountRef:'bank-main',currency:'UGX',
    periodStart:'2026-12-01',periodEnd:'2026-12-31',statementOpeningMinor:1000000,
    statementClosingMinor:1075000,ledgerOpeningMinor:1000000,ledgerClosingMinor:1075000,
    actorId:'finance-preparer',reason:'December close'});
  return {db,id:session.id};
}
function line(db,id,side,key,amount,ref) {
 return addFinanceReconciliationLine(db,{sessionId:id,side,idempotencyKey:key,
   transactionDate:'2026-12-15',signedAmountMinor:amount,currency:'UGX',reference:ref,
   description:'Verified transfer',actorId:'finance-preparer'});
}

test('matches statement and ledger lines and signs off independently',()=>{
 const {db,id}=fixture();try{
  const a=line(db,id,'statement','stmt-1',50000,'bank-ref-1');
  const b=line(db,id,'ledger','ledger-1',50000,'journal-ref-1');
  matchFinanceReconciliationLines(db,{sessionId:id,statementLineId:a.line.id,ledgerLineId:b.line.id,
    actionKey:'match-1',actorId:'finance-preparer',reason:'Amount and date verified',evidenceRef:'statement-page-2'});
  const signed=signOffFinanceReconciliation(db,{sessionId:id,actorId:'finance-reviewer',
    actionKey:'sign-1',reason:'Reconciled to statement',evidenceRef:'archive-dec-2026'});
  assert.equal(signed.snapshot.status,'signed_off');
  assert.equal(signed.snapshot.unmatchedCount,0);
 }finally{db.close();}
});

test('blocks sign-off when a statement line has no ledger match',()=>{
 const {db,id}=fixture();try{
  line(db,id,'statement','stmt-1',50000,'bank-ref-1');
  assert.throws(()=>signOffFinanceReconciliation(db,{sessionId:id,actorId:'finance-reviewer',
    actionKey:'sign-1',reason:'Close',evidenceRef:'archive'}),/must be matched/);
 }finally{db.close();}
});

test('blocks preparer self-approval and mismatched closing balances',()=>{
 const {db,id}=fixture();try{
  const a=line(db,id,'statement','stmt-1',50000,'bank-ref-1');
  const b=line(db,id,'ledger','ledger-1',50000,'journal-ref-1');
  matchFinanceReconciliationLines(db,{sessionId:id,statementLineId:a.line.id,ledgerLineId:b.line.id,
    actionKey:'match-1',actorId:'finance-preparer',reason:'Matched',evidenceRef:'evidence-1'});
  assert.throws(()=>signOffFinanceReconciliation(db,{sessionId:id,actorId:'finance-preparer',
    actionKey:'sign-1',reason:'Self signoff',evidenceRef:'archive'}),/cannot sign off/);
  assert.throws(()=>signOffFinanceReconciliation(db,{sessionId:id,actorId:'finance-reviewer',
    actionKey:'sign-1',reason:'Close',evidenceRef:'archive'}),/closing balance/);
 }finally{db.close();}
});

test('tracks unmatched items with owner and due date, then resolves on match',()=>{
 const {db,id}=fixture();try{
  const a=line(db,id,'statement','stmt-1',50000,'bank-ref-1');
  const b=line(db,id,'ledger','ledger-1',50000,'journal-ref-1');
  const ex=flagFinanceReconciliationException(db,{sessionId:id,lineId:a.line.id,actionKey:'ex-1',
    actorId:'finance-preparer',assignedTo:'finance-analyst',dueDate:'2027-01-03',
    reason:'Awaiting internal posting reference'});
  assert.equal(ex.exception.status,'open');
  matchFinanceReconciliationLines(db,{sessionId:id,statementLineId:a.line.id,ledgerLineId:b.line.id,
    actionKey:'match-1',actorId:'finance-preparer',reason:'Located counterpart',evidenceRef:'journal-ref-1'});
  assert.equal(getFinanceReconciliationExceptions(db,id)[0].status,'resolved');
  assert.equal(getFinanceReconciliationSnapshot(db,id).openExceptionCount,0);
 }finally{db.close();}
});

test('requires exact signed amount/currency and prevents double matching',()=>{
 const {db,id}=fixture();try{
  const a=line(db,id,'statement','stmt-1',50000,'bank-ref-1');
  const b=line(db,id,'ledger','ledger-1',49999,'journal-ref-1');
  assert.throws(()=>matchFinanceReconciliationLines(db,{sessionId:id,statementLineId:a.line.id,
    ledgerLineId:b.line.id,actionKey:'match-1',actorId:'finance-preparer',reason:'Mismatch',evidenceRef:'evidence'}),/do not agree/);
  const c=line(db,id,'ledger','ledger-2',50000,'journal-ref-2');
  matchFinanceReconciliationLines(db,{sessionId:id,statementLineId:a.line.id,ledgerLineId:c.line.id,
    actionKey:'match-2',actorId:'finance-preparer',reason:'Correct match',evidenceRef:'evidence'});
  assert.throws(()=>matchFinanceReconciliationLines(db,{sessionId:id,statementLineId:a.line.id,
    ledgerLineId:b.line.id,actionKey:'match-3',actorId:'finance-preparer',reason:'Duplicate',evidenceRef:'evidence'}),/only be matched once/);
 }finally{db.close();}
});

test('line imports are idempotent and historical lines cannot be edited',()=>{
 const {db,id}=fixture();try{
  const a=line(db,id,'statement','stmt-1',50000,'bank-ref-1');
  const b=line(db,id,'statement','stmt-1',50000,'bank-ref-1');
  assert.equal(b.duplicate,true);assert.equal(a.line.id,b.line.id);
  assert.throws(()=>db.prepare('UPDATE finance_reconciliation_lines SET signed_amount_minor=1 WHERE id=?').run(a.line.id),/immutable/);
  assert.throws(()=>db.prepare('DELETE FROM finance_reconciliation_lines WHERE id=?').run(a.line.id),/immutable/);
  assert.ok(getFinanceReconciliationLines(db,id).length===1);
  assert.ok(getFinanceReconciliationAudit(db,id).length>=2);
 }finally{db.close();}
});

test('signed-off reconciliation is read-only',()=>{
 const {db,id}=fixture();try{
  const a=line(db,id,'statement','stmt-1',50000,'bank-ref-1');
  const b=line(db,id,'ledger','ledger-1',50000,'journal-ref-1');
  matchFinanceReconciliationLines(db,{sessionId:id,statementLineId:a.line.id,ledgerLineId:b.line.id,
    actionKey:'match-1',actorId:'finance-preparer',reason:'Matched',evidenceRef:'evidence'});
  signOffFinanceReconciliation(db,{sessionId:id,actorId:'finance-reviewer',
    actionKey:'sign-1',reason:'Close',evidenceRef:'archive'});
  assert.throws(()=>line(db,id,'statement','stmt-2',25000,'bank-ref-2'),/read-only/);
 }finally{db.close();}
});
