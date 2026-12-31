import { randomUUID } from 'node:crypto';

/**
 * Isolated payout control state machine.
 * It records authorization and reconciliation steps only: it does not reserve
 * wallet funds, call a provider, transmit destination details, or move money.
 */
export function initializePayoutApprovals(db) {
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS payout_control_requests (
      id TEXT PRIMARY KEY,
      idempotency_key TEXT NOT NULL UNIQUE,
      member_id TEXT NOT NULL,
      amount_minor INTEGER NOT NULL CHECK(amount_minor > 0),
      currency TEXT NOT NULL CHECK(length(currency)=3),
      destination_ref TEXT NOT NULL,
      requested_by TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('pending_approval','approved','rejected','dispatched','outcome_unknown','paid','failed')),
      approved_by TEXT,
      dispatched_by TEXT,
      reconciled_by TEXT,
      reason TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS payout_control_events (
      id TEXT PRIMARY KEY,
      request_id TEXT NOT NULL REFERENCES payout_control_requests(id),
      action_key TEXT NOT NULL UNIQUE,
      event_type TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      reason TEXT NOT NULL,
      evidence_ref TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS payout_control_member_idx
      ON payout_control_requests(member_id, created_at);
    CREATE INDEX IF NOT EXISTS payout_control_status_idx
      ON payout_control_requests(status, created_at);
    CREATE TRIGGER IF NOT EXISTS payout_control_events_no_update
      BEFORE UPDATE ON payout_control_events BEGIN SELECT RAISE(ABORT, 'Payout control events are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS payout_control_events_no_delete
      BEFORE DELETE ON payout_control_events BEGIN SELECT RAISE(ABORT, 'Payout control events are immutable'); END;
  `);
}

function requiredText(value, label, max = 200) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) {
    throw new Error(`${label} is required`);
  }
  return value.trim();
}

function recordEvent(db, { requestId, actionKey, eventType, actorId, reason, evidenceRef = null }) {
  db.prepare(`INSERT INTO payout_control_events
    (id,request_id,action_key,event_type,actor_id,reason,evidence_ref)
    VALUES(?,?,?,?,?,?,?)`).run(randomUUID(), requestId, actionKey, eventType, actorId, reason, evidenceRef);
}

function transition(db, { requestId, actionKey, eventType, actorId, reason, from, to, update = {}, evidenceRef = null }) {
  requiredText(actionKey, 'Action idempotency key');
  requiredText(actorId, 'Actor');
  requiredText(reason, 'Reason', 1000);
  db.exec('BEGIN IMMEDIATE');
  try {
    const prior = db.prepare('SELECT request_id,event_type FROM payout_control_events WHERE action_key=?').get(actionKey);
    if (prior) {
      if (prior.request_id !== requestId || prior.event_type !== eventType) {
        throw new Error('Action idempotency key was already used for a different action');
      }
      const existing = db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(requestId);
      db.exec('COMMIT');
      return { request: existing, duplicate: true };
    }
    const current = db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(requestId);
    if (!current) throw new Error('Payout request not found');
    if (!from.includes(current.status)) throw new Error(`Payout request cannot ${eventType} from ${current.status}`);
    const setParts = ['status=?', 'updated_at=CURRENT_TIMESTAMP'];
    const values = [to];
    for (const [column, value] of Object.entries(update)) {
      setParts.push(`${column}=?`);
      values.push(value);
    }
    values.push(requestId, current.status);
    const result = db.prepare(`UPDATE payout_control_requests SET ${setParts.join(',')} WHERE id=? AND status=?`).run(...values);
    if (result.changes !== 1) throw new Error('Payout request changed concurrently; reload before retrying');
    recordEvent(db, { requestId, actionKey, eventType, actorId, reason, evidenceRef });
    const request = db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(requestId);
    db.exec('COMMIT');
    return { request, duplicate: false };
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function createPayoutControlRequest(db, input) {
  const memberId = requiredText(input?.memberId, 'Member');
  const requestedBy = requiredText(input?.requestedBy, 'Requester');
  const idempotencyKey = requiredText(input?.idempotencyKey, 'Request idempotency key');
  const reason = requiredText(input?.reason, 'Request reason', 1000);
  const destinationRef = requiredText(input?.destinationRef, 'Opaque destination reference', 200);
  const { amountMinor, currency } = input ?? {};
  if (!Number.isSafeInteger(amountMinor) || amountMinor <= 0) throw new Error('Amount must be a positive integer in minor units');
  if (!/^[A-Z]{3}$/.test(currency || '')) throw new Error('A valid ISO currency is required');
  db.exec('BEGIN IMMEDIATE');
  try {
    const prior = db.prepare('SELECT * FROM payout_control_requests WHERE idempotency_key=?').get(idempotencyKey);
    if (prior) {
      const same = prior.member_id === memberId && prior.amount_minor === amountMinor &&
        prior.currency === currency && prior.destination_ref === destinationRef &&
        prior.requested_by === requestedBy && prior.reason === reason;
      if (!same) throw new Error('Request idempotency key was already used for different details');
      db.exec('COMMIT');
      return { request: prior, duplicate: true };
    }
    const id = randomUUID();
    db.prepare(`INSERT INTO payout_control_requests
      (id,idempotency_key,member_id,amount_minor,currency,destination_ref,requested_by,status,reason)
      VALUES(?,?,?,?,?,?,?,'pending_approval',?)`)
      .run(id,idempotencyKey,memberId,amountMinor,currency,destinationRef,requestedBy,reason);
    recordEvent(db, { requestId:id, actionKey:`create:${idempotencyKey}`, eventType:'requested', actorId:requestedBy, reason });
    const request = db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(id);
    db.exec('COMMIT');
    return { request, duplicate: false };
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function approvePayoutControlRequest(db, input) {
  const request = db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(input?.requestId);
  if (!request) throw new Error('Payout request not found');
  const actorId = requiredText(input?.actorId, 'Approver');
  if (actorId === request.requested_by) throw new Error('Requester cannot approve their own payout');
  return transition(db, { requestId:request.id, actionKey:input.actionKey, eventType:'approved',
    actorId, reason:input.reason, from:['pending_approval'], to:'approved', update:{approved_by:actorId} });
}

export function rejectPayoutControlRequest(db, input) {
  const request = db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(input?.requestId);
  if (!request) throw new Error('Payout request not found');
  const actorId = requiredText(input?.actorId, 'Reviewer');
  if (actorId === request.requested_by) throw new Error('Requester cannot reject their own payout');
  return transition(db, { requestId:request.id, actionKey:input.actionKey, eventType:'rejected',
    actorId, reason:input.reason, from:['pending_approval'], to:'rejected', update:{approved_by:actorId} });
}

export function markPayoutControlDispatched(db, input) {
  const request = db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(input?.requestId);
  if (!request) throw new Error('Payout request not found');
  const actorId = requiredText(input?.actorId, 'Dispatcher');
  if ([request.requested_by, request.approved_by].includes(actorId)) {
    throw new Error('Dispatch must be performed by a person independent of requester and approver');
  }
  return transition(db, { requestId:request.id, actionKey:input.actionKey, eventType:'dispatched',
    actorId, reason:input.reason, from:['approved'], to:'dispatched', update:{dispatched_by:actorId},
    evidenceRef:input.evidenceRef ?? null });
}

export function markPayoutControlOutcomeUnknown(db, input) {
  const request = db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(input?.requestId);
  if (!request) throw new Error('Payout request not found');
  return transition(db, { requestId:request.id, actionKey:input.actionKey, eventType:'outcome_unknown',
    actorId:input.actorId, reason:input.reason, from:['dispatched'], to:'outcome_unknown',
    evidenceRef:input.evidenceRef ?? null });
}

export function reconcilePayoutControlRequest(db, input) {
  const request = db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(input?.requestId);
  if (!request) throw new Error('Payout request not found');
  const actorId = requiredText(input?.actorId, 'Reconciler');
  if ([request.requested_by, request.approved_by, request.dispatched_by].includes(actorId)) {
    throw new Error('Reconciliation must be performed independently of requester, approver and dispatcher');
  }
  if (!['paid','failed'].includes(input.outcome)) throw new Error('Reconciliation outcome must be paid or failed');
  return transition(db, { requestId:request.id, actionKey:input.actionKey, eventType:`reconciled_${input.outcome}`,
    actorId, reason:input.reason, from:['dispatched','outcome_unknown'], to:input.outcome,
    update:{reconciled_by:actorId}, evidenceRef:requiredText(input.evidenceRef, 'Settlement evidence reference') });
}

export function getPayoutControlRequest(db, requestId) {
  return db.prepare('SELECT * FROM payout_control_requests WHERE id=?').get(requestId) ?? null;
}

export function getPayoutControlEvents(db, requestId) {
  return db.prepare('SELECT * FROM payout_control_events WHERE request_id=? ORDER BY created_at,id').all(requestId);
}
