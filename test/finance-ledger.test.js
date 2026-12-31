import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore } from '../store.js';
import { createFinanceAccount, financeTrialBalance, initializeFinanceLedger, postFinanceJournal } from '../finance-ledger.js';

function fixture() {
  const db = openStore(':memory:');
  initializeFinanceLedger(db);
  const cash = createFinanceAccount(db,{code:'1000',name:'Settlement cash',accountType:'asset',currency:'USD'});
  const campaign = createFinanceAccount(db,{code:'2100',name:'Campaign funds liability',accountType:'liability',currency:'USD'});
  return {db,cash,campaign};
}
const funding = (cash,campaign,key='receipt-1') => ({
  idempotencyKey:key,sourceType:'verified_funding_receipt',sourceId:'receipt-001',
  currency:'USD',description:'Test-only cleared funding journal',actorId:'test-actor',
  lines:[{accountId:cash,debitMinor:10000,campaignId:'campaign-1'},{accountId:campaign,creditMinor:10000,campaignId:'campaign-1'}]
});

test('posts balanced journal in integer minor units and reports balanced trial balance',()=>{
 const {db,cash,campaign}=fixture();
 try {
  const posted=postFinanceJournal(db,funding(cash,campaign));
  assert.equal(posted.duplicate,false);
  const rows=financeTrialBalance(db,'USD');
  assert.equal(rows.reduce((n,r)=>n+r.debits_minor,0),10000);
  assert.equal(rows.reduce((n,r)=>n+r.credits_minor,0),10000);
 } finally { db.close(); }
});

test('rejects unbalanced journals without leaving partial records',()=>{
 const {db,cash,campaign}=fixture();
 try {
  const input=funding(cash,campaign);input.lines[1].creditMinor=9999;
  assert.throws(()=>postFinanceJournal(db,input),/not balanced/);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM finance_journals').get().n,0);
 } finally { db.close(); }
});

test('idempotent retries return the original journal without duplicate lines',()=>{
 const {db,cash,campaign}=fixture();
 try {
  const input=funding(cash,campaign);
  const first=postFinanceJournal(db,input),second=postFinanceJournal(db,input);
  assert.equal(second.id,first.id);assert.equal(second.duplicate,true);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM finance_journals').get().n,1);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM finance_journal_lines').get().n,2);
 } finally { db.close(); }
});

test('rejects reuse of idempotency key with a different payload',()=>{
 const {db,cash,campaign}=fixture();
 try {
  postFinanceJournal(db,funding(cash,campaign));
  const changed=funding(cash,campaign);changed.lines[0].debitMinor=20000;changed.lines[1].creditMinor=20000;
  assert.throws(()=>postFinanceJournal(db,changed),/different journal/);
 } finally { db.close(); }
});

test('enforces account currency and immutable journal history',()=>{
 const {db,cash,campaign}=fixture();
 try {
  const ugx=createFinanceAccount(db,{code:'1001',name:'UGX cash',accountType:'asset',currency:'UGX'});
  const mixed=funding(cash,campaign);mixed.lines[0].accountId=ugx;
  assert.throws(()=>postFinanceJournal(db,mixed),/currency does not match/);
  const posted=postFinanceJournal(db,funding(cash,campaign));
  assert.throws(()=>db.prepare("UPDATE finance_journals SET description='changed' WHERE id=?").run(posted.id),/immutable/);
  assert.throws(()=>db.prepare('DELETE FROM finance_journal_lines WHERE journal_id=?').run(posted.id),/immutable/);
 } finally { db.close(); }
});

test('rejects zero, fractional, negative and two-sided journal lines',()=>{
 const {db,cash,campaign}=fixture();
 try {
  for(const bad of [0,1.5,-1]) {
   const input=funding(cash,campaign);input.lines[0].debitMinor=bad;
   assert.throws(()=>postFinanceJournal(db,input));
  }
  const both=funding(cash,campaign);both.lines[0].creditMinor=1;
  assert.throws(()=>postFinanceJournal(db,both));
 } finally { db.close(); }
});
