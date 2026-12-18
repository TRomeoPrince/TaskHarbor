import { randomUUID } from 'node:crypto';

/**
 * Evidence register for period-end bank/provider-to-ledger reconciliation.
 * It does not connect to bank/provider APIs or change the accounting ledger.
 * Statement and internal lines are append-only; corrections require new lines.
 */
export function initializeFinanceReconciliation(db) {
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS finance_reconciliation_sessions (
      id TEXT PRIMARY KEY,
      account_ref TEXT NOT NULL,
      currency TEXT NOT NULL CHECK(length(currency)=3),
      period_start TEXT NOT NULL,
      period_end TEXT NOT NULL,
      statement_opening_minor INTEGER NOT NULL,
      statement_closing_minor INTEGER NOT NULL,
      ledger_opening_minor INTEGER NOT NULL,
      ledger_closing_minor INTEGER NOT NULL,
      prepared_by TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('open','signed_off')),
      signed_off_by TEXT,
      signed_off_at TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CHECK(period_end >= period_start)
    );
    CREATE TABLE IF NOT EXISTS finance_reconciliation_lines (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL REFERENCES finance_reconciliation_sessions(id),
      idempotency_key TEXT NOT NULL UNIQUE,
      side TEXT NOT NULL CHECK(side IN ('statement','ledger')),
      transaction_date TEXT NOT NULL,
      signed_amount_minor INTEGER NOT NULL CHECK(signed_amount_minor <> 0),
      currency TEXT NOT NULL CHECK(length(currency)=3),
      reference TEXT NOT NULL,
      description TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS finance_reconciliation_matches (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL REFERENCES finance_reconciliation_sessions(id),
      statement_line_id TEXT NOT NULL UNIQUE REFERENCES finance_reconciliation_lines(id),
      ledger_line_id TEXT NOT NULL UNIQUE REFERENCES finance_reconciliation_lines(id),
      action_key TEXT NOT NULL UNIQUE,
      actor_id TEXT NOT NULL,
      reason TEXT NOT NULL,
      evidence_ref TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS finance_reconciliation_exceptions (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL REFERENCES finance_reconciliation_sessions(id),
      line_id TEXT NOT NULL REFERENCES finance_reconciliation_lines(id),
      action_key TEXT NOT NULL UNIQUE,
      assigned_to TEXT NOT NULL,
      due_date TEXT NOT NULL,
      reason TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('open','resolved')),
      resolved_by TEXT,
      resolution TEXT,
      resolution_ref TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      resolved_at TEXT,
      UNIQUE(session_id,line_id)
    );
    CREATE TABLE IF NOT EXISTS finance_reconciliation_audit (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL REFERENCES finance_reconciliation_sessions(id),
      action_key TEXT NOT NULL UNIQUE,
      event_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      reason TEXT NOT NULL,
      evidence_ref TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS finance_recon_lines_session_idx
      ON finance_reconciliation_lines(session_id,side);
    CREATE INDEX IF NOT EXISTS finance_recon_exceptions_session_idx
      ON finance_reconciliation_exceptions(session_id,status,due_date);
    CREATE TRIGGER IF NOT EXISTS finance_recon_lines_no_update
      BEFORE UPDATE ON finance_reconciliation_lines BEGIN SELECT RAISE(ABORT, 'Reconciliation lines are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS finance_recon_lines_no_delete
      BEFORE DELETE ON finance_reconciliation_lines BEGIN SELECT RAISE(ABORT, 'Reconciliation lines are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS finance_recon_audit_no_update
      BEFORE UPDATE ON finance_reconciliation_audit BEGIN SELECT RAISE(ABORT, 'Reconciliation audit is immutable'); END;
    CREATE TRIGGER IF NOT EXISTS finance_recon_audit_no_delete
      BEFORE DELETE ON finance_reconciliation_audit BEGIN SELECT RAISE(ABORT, 'Reconciliation audit is immutable'); END;
  `);
}
function required(value,label,max=300) {
  if(typeof value!=='string'||!value.trim()||value.length>max) throw new Error(`${label} is required`);
  return value.trim();
}
function currency(value) {
  if(!/^[A-Z]{3}$/.test(value||'')) throw new Error('A valid ISO currency is required');
}
function signedAmount(value) {
  if(!Number.isSafeInteger(value)||value===0) throw new Error('Signed amount must be a non-zero safe integer in minor units');
}
function audit(db,sessionId,actionKey,eventType,entityId,actorId,reason,evidenceRef=null) {
  db.prepare(`INSERT INTO finance_reconciliation_audit
    (id,session_id,action_key,event_type,entity_id,actor_id,reason,evidence_ref)
    VALUES(?,?,?,?,?,?,?,?)`).run(randomUUID(),sessionId,actionKey,eventType,entityId,actorId,reason,evidenceRef);
}
function session(db,id) {
  const s=db.prepare('SELECT * FROM finance_reconciliation_sessions WHERE id=?').get(id);
  if(!s) throw new Error('Reconciliation session not found');
  return s;
}
function snapshot(db,id) {
  const s=session(db,id);
  const totals=db.prepare(`SELECT side,COALESCE(SUM(signed_amount_minor),0) AS movement,
    COUNT(*) AS line_count FROM finance_reconciliation_lines WHERE session_id=? GROUP BY side`).all(id);
  const map=Object.fromEntries(totals.map(x=>[x.side,x]));
  const matched=db.prepare('SELECT COUNT(*) AS count FROM finance_reconciliation_matches WHERE session_id=?').get(id).count;
  const exceptions=db.prepare(`SELECT COUNT(*) AS total,
    SUM(CASE WHEN status='open' THEN 1 ELSE 0 END) AS open_count
    FROM finance_reconciliation_exceptions WHERE session_id=?`).get(id);
  const statementMovement=map.statement?.movement ?? 0;
  const ledgerMovement=map.ledger?.movement ?? 0;
  return {
    id,currency:s.currency,status:s.status,
    statementOpeningMinor:s.statement_opening_minor,
    statementMovementMinor:statementMovement,
    calculatedStatementClosingMinor:s.statement_opening_minor+statementMovement,
    statementClosingMinor:s.statement_closing_minor,
    ledgerOpeningMinor:s.ledger_opening_minor,
    ledgerMovementMinor:ledgerMovement,
    calculatedLedgerClosingMinor:s.ledger_opening_minor+ledgerMovement,
    ledgerClosingMinor:s.ledger_closing_minor,
    statementLineCount:map.statement?.line_count ?? 0,
    ledgerLineCount:map.ledger?.line_count ?? 0,
    matchedCount:matched,exceptionCount:exceptions.total ?? 0,
    openExceptionCount:exceptions.open_count ?? 0,
    unmatchedCount:(map.statement?.line_count ?? 0)+(map.ledger?.line_count ?? 0)-2*matched,
    movementDifferenceMinor:statementMovement-ledgerMovement
  };
}
export function createFinanceReconciliationSession(db,input) {
  const accountRef=required(input?.accountRef,'Account reference');
  const actorId=required(input?.actorId,'Preparer');
  const reason=required(input?.reason,'Opening reason',1000);
  const c=input?.currency;currency(c);
  for(const field of ['statementOpeningMinor','statementClosingMinor','ledgerOpeningMinor','ledgerClosingMinor']) {
    if(!Number.isSafeInteger(input?.[field])) throw new Error(`${field} must be an integer minor-unit balance`);
  }
  const start=required(input?.periodStart,'Period start');
  const end=required(input?.periodEnd,'Period end');
  if(end<start) throw new Error('Reconciliation period end precedes start');
  const id=randomUUID();
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare(`INSERT INTO finance_reconciliation_sessions
      (id,account_ref,currency,period_start,period_end,statement_opening_minor,statement_closing_minor,
       ledger_opening_minor,ledger_closing_minor,prepared_by,status)
      VALUES(?,?,?,?,?,?,?,?,?,?,'open')`)
      .run(id,accountRef,c,start,end,input.statementOpeningMinor,input.statementClosingMinor,
        input.ledgerOpeningMinor,input.ledgerClosingMinor,actorId);
    audit(db,id,`session:create:${id}`,'session_created',id,actorId,reason);
    db.exec('COMMIT');
    return getFinanceReconciliationSnapshot(db,id);
  } catch(error) { try{db.exec('ROLLBACK')}catch{} throw error; }
}
export function addFinanceReconciliationLine(db,input) {
  const sessionId=required(input?.sessionId,'Session ID');
  const actionKey=required(input?.idempotencyKey,'Line idempotency key');
  const actorId=required(input?.actorId,'Actor');
  const reference=required(input?.reference,'Transaction reference');
  const description=required(input?.description,'Description',1000);
  const side=input?.side;
  if(!['statement','ledger'].includes(side)) throw new Error('Line side must be statement or ledger');
  signedAmount(input?.signedAmountMinor);
  const date=required(input?.transactionDate,'Transaction date');
  db.exec('BEGIN IMMEDIATE');
  try {
    const s=session(db,sessionId);
    if(s.status!=='open') throw new Error('Signed-off reconciliation is read-only');
    const prior=db.prepare('SELECT * FROM finance_reconciliation_lines WHERE idempotency_key=?').get(actionKey);
    if(prior) {
      const same=prior.session_id===sessionId&&prior.side===side&&prior.signed_amount_minor===input.signedAmountMinor&&
        prior.reference===reference&&prior.transaction_date===date;
      if(!same) throw new Error('Line idempotency key was used for different data');
      db.exec('COMMIT');return {line:prior,duplicate:true};
    }
    const id=randomUUID();
    db.prepare(`INSERT INTO finance_reconciliation_lines
      (id,session_id,idempotency_key,side,transaction_date,signed_amount_minor,currency,reference,description,actor_id)
      VALUES(?,?,?,?,?,?,?,?,?,?)`)
      .run(id,sessionId,actionKey,side,date,input.signedAmountMinor,s.currency,reference,description,actorId);
    audit(db,sessionId,`line:${actionKey}`,'line_added',id,actorId,`Added ${side} line: ${description}`);
    db.exec('COMMIT');
    return {line:db.prepare('SELECT * FROM finance_reconciliation_lines WHERE id=?').get(id),duplicate:false};
  } catch(error) { try{db.exec('ROLLBACK')}catch{} throw error; }
}
export function matchFinanceReconciliationLines(db,input) {
  const sessionId=required(input?.sessionId,'Session ID');
  const statementLineId=required(input?.statementLineId,'Statement line ID');
  const ledgerLineId=required(input?.ledgerLineId,'Ledger line ID');
  const actionKey=required(input?.actionKey,'Match idempotency key');
  const actorId=required(input?.actorId,'Actor');
  const reason=required(input?.reason,'Match reason',1000);
  const evidenceRef=required(input?.evidenceRef,'Match evidence reference');
  db.exec('BEGIN IMMEDIATE');
  try {
    const s=session(db,sessionId);
    if(s.status!=='open') throw new Error('Signed-off reconciliation is read-only');
    const prior=db.prepare('SELECT * FROM finance_reconciliation_matches WHERE action_key=?').get(actionKey);
    if(prior) {
      if(prior.session_id!==sessionId||prior.statement_line_id!==statementLineId||prior.ledger_line_id!==ledgerLineId) {
        throw new Error('Match idempotency key was used for a different match');
      }
      db.exec('COMMIT');return {match:prior,duplicate:true};
    }
    const a=db.prepare('SELECT * FROM finance_reconciliation_lines WHERE id=? AND session_id=?').get(statementLineId,sessionId);
    const b=db.prepare('SELECT * FROM finance_reconciliation_lines WHERE id=? AND session_id=?').get(ledgerLineId,sessionId);
    if(!a||!b) throw new Error('Both reconciliation lines must belong to this session');
    if(a.side!=='statement'||b.side!=='ledger') throw new Error('Match must pair a statement line with a ledger line');
    if(a.currency!==b.currency||a.currency!==s.currency||a.signed_amount_minor!==b.signed_amount_minor) {
      throw new Error('Reconciliation lines do not agree on currency and signed amount');
    }
    if(db.prepare('SELECT 1 FROM finance_reconciliation_matches WHERE statement_line_id=? OR ledger_line_id=?').get(statementLineId,ledgerLineId)) {
      throw new Error('A reconciliation line can only be matched once');
    }
    const id=randomUUID();
    db.prepare(`INSERT INTO finance_reconciliation_matches
      (id,session_id,statement_line_id,ledger_line_id,action_key,actor_id,reason,evidence_ref)
      VALUES(?,?,?,?,?,?,?,?)`).run(id,sessionId,statementLineId,ledgerLineId,actionKey,actorId,reason,evidenceRef);
    for(const lineId of [statementLineId,ledgerLineId]) {
      db.prepare(`UPDATE finance_reconciliation_exceptions SET status='resolved',resolved_by=?,
        resolution='matched_to_counterpart',resolution_ref=?,resolved_at=CURRENT_TIMESTAMP
        WHERE session_id=? AND line_id=? AND status='open'`).run(actorId,evidenceRef,sessionId,lineId);
    }
    audit(db,sessionId,actionKey,'lines_matched',id,actorId,reason,evidenceRef);
    db.exec('COMMIT');
    return {match:db.prepare('SELECT * FROM finance_reconciliation_matches WHERE id=?').get(id),duplicate:false};
  } catch(error) { try{db.exec('ROLLBACK')}catch{} throw error; }
}
export function flagFinanceReconciliationException(db,input) {
  const sessionId=required(input?.sessionId,'Session ID');
  const lineId=required(input?.lineId,'Line ID');
  const actionKey=required(input?.actionKey,'Exception idempotency key');
  const actorId=required(input?.actorId,'Actor');
  const assignedTo=required(input?.assignedTo,'Exception owner');
  const dueDate=required(input?.dueDate,'Resolution due date');
  const reason=required(input?.reason,'Exception reason',1000);
  db.exec('BEGIN IMMEDIATE');
  try {
    const s=session(db,sessionId);
    if(s.status!=='open') throw new Error('Signed-off reconciliation is read-only');
    const line=db.prepare('SELECT * FROM finance_reconciliation_lines WHERE id=? AND session_id=?').get(lineId,sessionId);
    if(!line) throw new Error('Exception line not found in session');
    if(db.prepare('SELECT 1 FROM finance_reconciliation_matches WHERE statement_line_id=? OR ledger_line_id=?').get(lineId,lineId)) {
      throw new Error('Matched lines cannot be flagged as unmatched exceptions');
    }
    const prior=db.prepare('SELECT * FROM finance_reconciliation_exceptions WHERE action_key=?').get(actionKey);
    if(prior) {
      if(prior.session_id!==sessionId||prior.line_id!==lineId) throw new Error('Exception idempotency key was used for different data');
      db.exec('COMMIT');return {exception:prior,duplicate:true};
    }
    const id=randomUUID();
    db.prepare(`INSERT INTO finance_reconciliation_exceptions
      (id,session_id,line_id,action_key,assigned_to,due_date,reason,status)
      VALUES(?,?,?,?,?,?,?,'open')`).run(id,sessionId,lineId,actionKey,assignedTo,dueDate,reason);
    audit(db,sessionId,`exception:${actionKey}`,'exception_opened',id,actorId,reason);
    db.exec('COMMIT');
    return {exception:db.prepare('SELECT * FROM finance_reconciliation_exceptions WHERE id=?').get(id),duplicate:false};
  } catch(error) { try{db.exec('ROLLBACK')}catch{} throw error; }
}
export function getFinanceReconciliationSnapshot(db,id) { return snapshot(db,id); }
export function getFinanceReconciliationExceptions(db,id) {
  return db.prepare('SELECT * FROM finance_reconciliation_exceptions WHERE session_id=? ORDER BY due_date,id').all(id);
}
export function getFinanceReconciliationLines(db,id) {
  return db.prepare('SELECT * FROM finance_reconciliation_lines WHERE session_id=? ORDER BY transaction_date,id').all(id);
}
export function signOffFinanceReconciliation(db,input) {
  const id=required(input?.sessionId,'Session ID');
  const actorId=required(input?.actorId,'Reviewer');
  const actionKey=required(input?.actionKey,'Sign-off idempotency key');
  const reason=required(input?.reason,'Sign-off reason',1000);
  const evidenceRef=required(input?.evidenceRef,'Statement archive/evidence reference');
  db.exec('BEGIN IMMEDIATE');
  try {
    const s=session(db,id);
    if(s.status==='signed_off') {
      const prior=db.prepare('SELECT * FROM finance_reconciliation_audit WHERE action_key=?').get(actionKey);
      if(prior&&prior.event_type==='signed_off'&&prior.entity_id===id) { db.exec('COMMIT');return {snapshot:snapshot(db,id),duplicate:true}; }
      throw new Error('Reconciliation is already signed off');
    }
    if(actorId===s.prepared_by) throw new Error('Preparer cannot sign off their own reconciliation');
    const result=snapshot(db,id);
    if(result.unmatchedCount!==0) throw new Error('All statement and ledger lines must be matched before sign-off');
    if(result.openExceptionCount!==0) throw new Error('Open reconciliation exceptions must be resolved before sign-off');
    if(result.calculatedStatementClosingMinor!==s.statement_closing_minor) throw new Error('Statement movement does not reconcile to closing balance');
    if(result.calculatedLedgerClosingMinor!==s.ledger_closing_minor) throw new Error('Ledger movement does not reconcile to closing balance');
    if(result.statementClosingMinor!==result.ledgerClosingMinor) throw new Error('Statement and ledger closing balances differ');
    db.prepare(`UPDATE finance_reconciliation_sessions SET status='signed_off',signed_off_by=?,signed_off_at=CURRENT_TIMESTAMP WHERE id=? AND status='open'`)
      .run(actorId,id);
    audit(db,id,actionKey,'signed_off',id,actorId,reason,evidenceRef);
    db.exec('COMMIT');
    return {snapshot:snapshot(db,id),duplicate:false};
  } catch(error) { try{db.exec('ROLLBACK')}catch{} throw error; }
}
export function getFinanceReconciliationAudit(db,id) {
  return db.prepare('SELECT * FROM finance_reconciliation_audit WHERE session_id=? ORDER BY created_at,id').all(id);
}
