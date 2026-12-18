import { randomUUID } from 'node:crypto';

/**
 * Isolated client campaign closeout settlement controls.
 * This records a refund OR account-credit decision; it never calls a payment
 * rail, creates a live credit, posts a ledger journal, or changes member funds.
 */
export function initializeClientSettlements(db) {
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS client_settlements (
      id TEXT PRIMARY KEY,
      idempotency_key TEXT NOT NULL UNIQUE,
      client_ref TEXT NOT NULL,
      campaign_ref TEXT NOT NULL,
      currency TEXT NOT NULL CHECK(length(currency)=3),
      unused_funds_minor INTEGER NOT NULL CHECK(unused_funds_minor >= 0),
      member_obligations_minor INTEGER NOT NULL CHECK(member_obligations_minor >= 0),
      settlement_minor INTEGER NOT NULL CHECK(settlement_minor > 0),
      choice TEXT NOT NULL CHECK(choice IN ('refund','account_credit')),
      status TEXT NOT NULL CHECK(status IN ('requested','approved','processing','outcome_unknown','settled','rejected')),
      requested_by TEXT NOT NULL,
      approved_by TEXT,
      processed_by TEXT,
      reconciled_by TEXT,
      reason TEXT NOT NULL,
      external_ref TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CHECK(settlement_minor <= unused_funds_minor - member_obligations_minor)
    );
    CREATE TABLE IF NOT EXISTS client_settlement_events (
      id TEXT PRIMARY KEY,
      settlement_id TEXT NOT NULL REFERENCES client_settlements(id),
      action_key TEXT NOT NULL UNIQUE,
      event_type TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      reason TEXT NOT NULL,
      evidence_ref TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS client_settlement_campaign_idx
      ON client_settlements(campaign_ref, created_at);
    CREATE INDEX IF NOT EXISTS client_settlement_status_idx
      ON client_settlements(status, created_at);
    CREATE TRIGGER IF NOT EXISTS client_settlement_events_no_update
      BEFORE UPDATE ON client_settlement_events BEGIN SELECT RAISE(ABORT, 'Settlement events are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS client_settlement_events_no_delete
      BEFORE DELETE ON client_settlement_events BEGIN SELECT RAISE(ABORT, 'Settlement events are immutable'); END;
  `);
}

function textValue(value, label, max = 300) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new Error(`${label} is required`);
  return value.trim();
}

function event(db, settlementId, actionKey, type, actorId, reason, evidenceRef = null) {
  db.prepare(`INSERT INTO client_settlement_events
    (id,settlement_id,action_key,event_type,actor_id,reason,evidence_ref)
    VALUES(?,?,?,?,?,?,?)`).run(randomUUID(), settlementId, actionKey, type, actorId, reason, evidenceRef);
}

function transition(db, input) {
  const actionKey = textValue(input.actionKey, 'Action idempotency key');
  const actorId = textValue(input.actorId, 'Actor');
  const reason = textValue(input.reason, 'Reason', 1000);
  db.exec('BEGIN IMMEDIATE');
  try {
    const prior = db.prepare('SELECT settlement_id,event_type FROM client_settlement_events WHERE action_key=?').get(actionKey);
    if (prior) {
      if (prior.settlement_id !== input.id || prior.event_type !== input.type) throw new Error('Action idempotency key reused for a different action');
      const existing = db.prepare('SELECT * FROM client_settlements WHERE id=?').get(input.id);
      db.exec('COMMIT');
      return { settlement: existing, duplicate: true };
    }
    const current = db.prepare('SELECT * FROM client_settlements WHERE id=?').get(input.id);
    if (!current) throw new Error('Settlement not found');
    if (!input.from.includes(current.status)) throw new Error(`Cannot ${input.type} from ${current.status}`);
    const updates = { status: input.to, updated_at: new Date().toISOString(), ...(input.updates ?? {}) };
    const columns = Object.keys(updates);
    const result = db.prepare(`UPDATE client_settlements SET ${columns.map(c => `${c}=?`).join(',')} WHERE id=? AND status=?`)
      .run(...columns.map(c => updates[c]), input.id, current.status);
    if (result.changes !== 1) throw new Error('Settlement changed concurrently; reload before retrying');
    event(db, input.id, actionKey, input.type, actorId, reason, input.evidenceRef ?? null);
    const settlement = db.prepare('SELECT * FROM client_settlements WHERE id=?').get(input.id);
    db.exec('COMMIT');
    return { settlement, duplicate: false };
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function requestClientSettlement(db, input) {
  const clientRef = textValue(input?.clientRef, 'Client reference');
  const campaignRef = textValue(input?.campaignRef, 'Campaign reference');
  const requestedBy = textValue(input?.requestedBy, 'Requester');
  const idempotencyKey = textValue(input?.idempotencyKey, 'Request idempotency key');
  const reason = textValue(input?.reason, 'Settlement reason', 1000);
  const currency = input?.currency;
  if (!/^[A-Z]{3}$/.test(currency || '')) throw new Error('A valid ISO currency is required');
  if (!['refund','account_credit'].includes(input?.choice)) throw new Error('Client must choose refund or account credit');
  for (const field of ['unusedFundsMinor','memberObligationsMinor','settlementMinor']) {
    if (!Number.isSafeInteger(input[field]) || input[field] < 0) throw new Error(`${field} must be a non-negative integer in minor units`);
  }
  if (input.settlementMinor <= 0) throw new Error('Settlement amount must be positive');
  const free = input.unusedFundsMinor - input.memberObligationsMinor;
  if (free < 0 || input.settlementMinor > free) throw new Error('Settlement exceeds unused funds after member obligations are reserved');
  db.exec('BEGIN IMMEDIATE');
  try {
    const prior = db.prepare('SELECT * FROM client_settlements WHERE idempotency_key=?').get(idempotencyKey);
    if (prior) {
      const same = prior.client_ref === clientRef && prior.campaign_ref === campaignRef &&
        prior.currency === currency && prior.unused_funds_minor === input.unusedFundsMinor &&
        prior.member_obligations_minor === input.memberObligationsMinor &&
        prior.settlement_minor === input.settlementMinor && prior.choice === input.choice &&
        prior.requested_by === requestedBy && prior.reason === reason;
      if (!same) throw new Error('Request idempotency key reused for different settlement details');
      db.exec('COMMIT');
      return { settlement: prior, duplicate: true };
    }
    const id = randomUUID();
    db.prepare(`INSERT INTO client_settlements
      (id,idempotency_key,client_ref,campaign_ref,currency,unused_funds_minor,
       member_obligations_minor,settlement_minor,choice,status,requested_by,reason)
      VALUES(?,?,?,?,?,?,?,?,?,'requested',?,?)`)
      .run(id,idempotencyKey,clientRef,campaignRef,currency,input.unusedFundsMinor,
        input.memberObligationsMinor,input.settlementMinor,input.choice,requestedBy,reason);
    event(db,id,`create:${idempotencyKey}`,'requested',requestedBy,reason);
    const settlement = db.prepare('SELECT * FROM client_settlements WHERE id=?').get(id);
    db.exec('COMMIT');
    return { settlement, duplicate: false };
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function approveClientSettlement(db, input) {
  const current = db.prepare('SELECT * FROM client_settlements WHERE id=?').get(input?.id);
  if (!current) throw new Error('Settlement not found');
  const actorId = textValue(input?.actorId, 'Approver');
  if (actorId === current.requested_by) throw new Error('Requester cannot approve their own settlement');
  return transition(db,{...input,id:current.id,type:'approved',from:['requested'],to:'approved',updates:{approved_by:actorId}});
}

export function startClientSettlementProcessing(db, input) {
  const current = db.prepare('SELECT * FROM client_settlements WHERE id=?').get(input?.id);
  if (!current) throw new Error('Settlement not found');
  const actorId = textValue(input?.actorId, 'Processor');
  if ([current.requested_by,current.approved_by].includes(actorId)) throw new Error('Processing must be performed by an independent operator');
  return transition(db,{...input,id:current.id,type:'processing',from:['approved'],to:'processing',updates:{processed_by:actorId}});
}

export function markClientSettlementOutcomeUnknown(db, input) {
  return transition(db,{...input,type:'outcome_unknown',from:['processing'],to:'outcome_unknown'});
}

export function reconcileClientSettlement(db, input) {
  const current = db.prepare('SELECT * FROM client_settlements WHERE id=?').get(input?.id);
  if (!current) throw new Error('Settlement not found');
  const actorId = textValue(input?.actorId, 'Reconciler');
  if ([current.requested_by,current.approved_by,current.processed_by].includes(actorId)) {
    throw new Error('Reconciliation must be independent of requester, approver and processor');
  }
  const evidenceRef = textValue(input?.evidenceRef, 'Settlement evidence reference');
  const externalRef = textValue(input?.externalRef, 'External settlement reference');
  return transition(db,{...input,id:current.id,type:'settled',from:['processing','outcome_unknown'],to:'settled',
    actorId,updates:{reconciled_by:actorId,external_ref:externalRef},evidenceRef});
}

export function rejectClientSettlement(db, input) {
  const current = db.prepare('SELECT * FROM client_settlements WHERE id=?').get(input?.id);
  if (!current) throw new Error('Settlement not found');
  const actorId = textValue(input?.actorId, 'Reviewer');
  if (actorId === current.requested_by) throw new Error('Requester cannot reject their own settlement');
  return transition(db,{...input,id:current.id,type:'rejected',from:['requested'],to:'rejected',updates:{approved_by:actorId}});
}

export function getClientSettlement(db, id) {
  return db.prepare('SELECT * FROM client_settlements WHERE id=?').get(id) ?? null;
}

export function getClientSettlementEvents(db, id) {
  return db.prepare('SELECT * FROM client_settlement_events WHERE settlement_id=? ORDER BY created_at,id').all(id);
}
