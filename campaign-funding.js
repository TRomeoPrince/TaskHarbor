import { randomUUID } from 'node:crypto';

/**
 * Isolated campaign solvency guard.
 * Only independently verified, cleared receipts increase campaign capacity.
 * This module is not wired to live claims, wallets, provider callbacks or payouts.
 */
export function initializeCampaignFunding(db) {
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS campaign_funding_accounts (
      campaign_id TEXT PRIMARY KEY,
      currency TEXT NOT NULL CHECK(length(currency)=3),
      status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','paused','closed')),
      created_by TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS campaign_funding_events (
      id TEXT PRIMARY KEY,
      campaign_id TEXT NOT NULL REFERENCES campaign_funding_accounts(campaign_id),
      idempotency_key TEXT NOT NULL UNIQUE,
      event_type TEXT NOT NULL CHECK(event_type IN ('cleared_funding','consumed_cost')),
      amount_minor INTEGER NOT NULL CHECK(amount_minor > 0),
      currency TEXT NOT NULL CHECK(length(currency)=3),
      external_ref TEXT,
      evidence_ref TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      description TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS campaign_funding_reservations (
      id TEXT PRIMARY KEY,
      campaign_id TEXT NOT NULL REFERENCES campaign_funding_accounts(campaign_id),
      idempotency_key TEXT NOT NULL UNIQUE,
      member_id TEXT NOT NULL,
      task_id TEXT NOT NULL,
      amount_minor INTEGER NOT NULL CHECK(amount_minor > 0),
      currency TEXT NOT NULL CHECK(length(currency)=3),
      reservation_kind TEXT NOT NULL CHECK(reservation_kind IN ('active_claim','pending_review','approved_unpaid')),
      status TEXT NOT NULL CHECK(status IN ('reserved','consumed','released')),
      actor_id TEXT NOT NULL,
      reason TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS campaign_funding_holds (
      id TEXT PRIMARY KEY,
      campaign_id TEXT NOT NULL REFERENCES campaign_funding_accounts(campaign_id),
      idempotency_key TEXT NOT NULL UNIQUE,
      hold_type TEXT NOT NULL CHECK(hold_type IN ('refund','risk','approved_cost')),
      amount_minor INTEGER NOT NULL CHECK(amount_minor > 0),
      currency TEXT NOT NULL CHECK(length(currency)=3),
      status TEXT NOT NULL CHECK(status IN ('active','released')),
      evidence_ref TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      reason TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      released_at TEXT
    );
    CREATE TABLE IF NOT EXISTS campaign_funding_audit_events (
      id TEXT PRIMARY KEY,
      campaign_id TEXT NOT NULL REFERENCES campaign_funding_accounts(campaign_id),
      action_key TEXT NOT NULL UNIQUE,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      reason TEXT NOT NULL,
      evidence_ref TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS campaign_funding_events_campaign_idx
      ON campaign_funding_events(campaign_id, created_at);
    CREATE INDEX IF NOT EXISTS campaign_reservations_campaign_idx
      ON campaign_funding_reservations(campaign_id, status);
    CREATE INDEX IF NOT EXISTS campaign_holds_campaign_idx
      ON campaign_funding_holds(campaign_id, status);
    CREATE TRIGGER IF NOT EXISTS campaign_funding_events_no_update
      BEFORE UPDATE ON campaign_funding_events BEGIN SELECT RAISE(ABORT, 'Campaign funding events are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS campaign_funding_events_no_delete
      BEFORE DELETE ON campaign_funding_events BEGIN SELECT RAISE(ABORT, 'Campaign funding events are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS campaign_funding_audit_no_update
      BEFORE UPDATE ON campaign_funding_audit_events BEGIN SELECT RAISE(ABORT, 'Campaign funding audit is immutable'); END;
    CREATE TRIGGER IF NOT EXISTS campaign_funding_audit_no_delete
      BEFORE DELETE ON campaign_funding_audit_events BEGIN SELECT RAISE(ABORT, 'Campaign funding audit is immutable'); END;
  `);
}

function textValue(value, label, max = 300) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new Error(`${label} is required`);
  return value.trim();
}
function validAmount(value) {
  if (!Number.isSafeInteger(value) || value <= 0) throw new Error('Amount must be a positive integer in minor units');
}
function validCurrency(value) {
  if (!/^[A-Z]{3}$/.test(value || '')) throw new Error('A valid ISO currency is required');
}
function audit(db, { campaignId, actionKey, entityType, entityId, eventType, actorId, reason, evidenceRef = null }) {
  db.prepare(`INSERT INTO campaign_funding_audit_events
    (id,campaign_id,action_key,entity_type,entity_id,event_type,actor_id,reason,evidence_ref)
    VALUES(?,?,?,?,?,?,?,?,?)`).run(randomUUID(),campaignId,actionKey,entityType,entityId,eventType,actorId,reason,evidenceRef);
}
function campaign(db, campaignId) {
  const row = db.prepare('SELECT * FROM campaign_funding_accounts WHERE campaign_id=?').get(campaignId);
  if (!row) throw new Error('Campaign funding account not found');
  return row;
}
function snapshotInsideTransaction(db, campaignId) {
  const c = campaign(db,campaignId);
  const funding = db.prepare(`SELECT COALESCE(SUM(amount_minor),0) AS total FROM campaign_funding_events
    WHERE campaign_id=? AND event_type='cleared_funding'`).get(campaignId).total;
  const consumed = db.prepare(`SELECT COALESCE(SUM(amount_minor),0) AS total FROM campaign_funding_events
    WHERE campaign_id=? AND event_type='consumed_cost'`).get(campaignId).total;
  const reserved = db.prepare(`SELECT COALESCE(SUM(amount_minor),0) AS total FROM campaign_funding_reservations
    WHERE campaign_id=? AND status='reserved'`).get(campaignId).total;
  const held = db.prepare(`SELECT COALESCE(SUM(amount_minor),0) AS total FROM campaign_funding_holds
    WHERE campaign_id=? AND status='active'`).get(campaignId).total;
  const free = funding-consumed-reserved-held;
  return { campaignId, currency:c.currency, status:c.status, clearedFundingMinor:funding,
    consumedMinor:consumed, reservedMinor:reserved, heldMinor:held, freeCapacityMinor:free };
}
function begin(db) { db.exec('BEGIN IMMEDIATE'); }
function rollback(db) { try { db.exec('ROLLBACK'); } catch {} }

export function createCampaignFundingAccount(db, input) {
  const campaignId=textValue(input?.campaignId,'Campaign ID');
  const actorId=textValue(input?.actorId,'Creator');
  const reason=textValue(input?.reason,'Creation reason',1000);
  const currency=input?.currency; validCurrency(currency);
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare('INSERT INTO campaign_funding_accounts(campaign_id,currency,created_by) VALUES(?,?,?)')
      .run(campaignId,currency,actorId);
    audit(db,{campaignId,actionKey:`campaign:create:${campaignId}`,entityType:'campaign',entityId:campaignId,
      eventType:'created',actorId,reason});
    db.exec('COMMIT');
    return getCampaignFundingSnapshot(db,campaignId);
  } catch(error) { rollback(db); throw error; }
}

export function recordClearedCampaignFunding(db, input) {
  const campaignId=textValue(input?.campaignId,'Campaign ID');
  const idempotencyKey=textValue(input?.idempotencyKey,'Funding idempotency key');
  const actorId=textValue(input?.actorId,'Verifier');
  const evidenceRef=textValue(input?.evidenceRef,'Settlement evidence reference');
  const description=textValue(input?.description,'Funding description',1000);
  const externalRef=input?.externalRef == null ? null : textValue(input.externalRef,'External receipt reference');
  validAmount(input?.amountMinor);
  begin(db);
  try {
    const c=campaign(db,campaignId);
    if(c.status==='closed') throw new Error('Closed campaign cannot receive new funding');
    const prior=db.prepare('SELECT * FROM campaign_funding_events WHERE idempotency_key=?').get(idempotencyKey);
    if(prior) {
      const same=prior.campaign_id===campaignId && prior.event_type==='cleared_funding' &&
        prior.amount_minor===input.amountMinor && prior.currency===c.currency &&
        prior.evidence_ref===evidenceRef && prior.external_ref===(externalRef ?? null);
      if(!same) throw new Error('Funding idempotency key was used for different receipt details');
      db.exec('COMMIT');
      return {event:prior,duplicate:true,snapshot:getCampaignFundingSnapshot(db,campaignId)};
    }
    const id=randomUUID();
    db.prepare(`INSERT INTO campaign_funding_events
      (id,campaign_id,idempotency_key,event_type,amount_minor,currency,external_ref,evidence_ref,actor_id,description)
      VALUES(?,?,?,'cleared_funding',?,?,?,?,?,?)`)
      .run(id,campaignId,idempotencyKey,input.amountMinor,c.currency,externalRef,evidenceRef,actorId,description);
    audit(db,{campaignId,actionKey:`funding:${idempotencyKey}`,entityType:'funding',entityId:id,
      eventType:'cleared_funding_recorded',actorId,reason:description,evidenceRef});
    db.exec('COMMIT');
    return {event:db.prepare('SELECT * FROM campaign_funding_events WHERE id=?').get(id),
      duplicate:false,snapshot:getCampaignFundingSnapshot(db,campaignId)};
  } catch(error) { rollback(db); throw error; }
}

export function reserveCampaignCapacity(db, input) {
  const campaignId=textValue(input?.campaignId,'Campaign ID');
  const idempotencyKey=textValue(input?.idempotencyKey,'Reservation idempotency key');
  const memberId=textValue(input?.memberId,'Member ID');
  const taskId=textValue(input?.taskId,'Task ID');
  const actorId=textValue(input?.actorId,'Reservation actor');
  const reason=textValue(input?.reason,'Reservation reason',1000);
  validAmount(input?.amountMinor);
  const kind=input?.reservationKind ?? 'active_claim';
  if(!['active_claim','pending_review','approved_unpaid'].includes(kind)) throw new Error('Invalid reservation kind');
  begin(db);
  try {
    const c=campaign(db,campaignId);
    if(c.status!=='active') throw new Error('Campaign is not accepting new reservations');
    const prior=db.prepare('SELECT * FROM campaign_funding_reservations WHERE idempotency_key=?').get(idempotencyKey);
    if(prior) {
      const same=prior.campaign_id===campaignId && prior.member_id===memberId && prior.task_id===taskId &&
        prior.amount_minor===input.amountMinor && prior.currency===c.currency && prior.reservation_kind===kind;
      if(!same) throw new Error('Reservation idempotency key was used for different work');
      db.exec('COMMIT');
      return {reservation:prior,duplicate:true,snapshot:getCampaignFundingSnapshot(db,campaignId)};
    }
    const snapshot=snapshotInsideTransaction(db,campaignId);
    if(snapshot.freeCapacityMinor<input.amountMinor) throw new Error('Insufficient cleared campaign capacity');
    const id=randomUUID();
    db.prepare(`INSERT INTO campaign_funding_reservations
      (id,campaign_id,idempotency_key,member_id,task_id,amount_minor,currency,reservation_kind,status,actor_id,reason)
      VALUES(?,?,?,?,?,?,?,?,'reserved',?,?)`)
      .run(id,campaignId,idempotencyKey,memberId,taskId,input.amountMinor,c.currency,kind,actorId,reason);
    audit(db,{campaignId,actionKey:`reserve:${idempotencyKey}`,entityType:'reservation',entityId:id,
      eventType:'capacity_reserved',actorId,reason});
    db.exec('COMMIT');
    return {reservation:db.prepare('SELECT * FROM campaign_funding_reservations WHERE id=?').get(id),
      duplicate:false,snapshot:getCampaignFundingSnapshot(db,campaignId)};
  } catch(error) { rollback(db); throw error; }
}

export function updateCampaignReservationKind(db, input) {
  const reservationId=textValue(input?.reservationId,'Reservation ID');
  const actorId=textValue(input?.actorId,'Actor');
  const actionKey=textValue(input?.actionKey,'Action idempotency key');
  const reason=textValue(input?.reason,'Reason',1000);
  const nextKind=input?.reservationKind;
  if(!['active_claim','pending_review','approved_unpaid'].includes(nextKind)) throw new Error('Invalid reservation kind');
  begin(db);
  try {
    const r=db.prepare('SELECT * FROM campaign_funding_reservations WHERE id=?').get(reservationId);
    if(!r) throw new Error('Reservation not found');
    if(r.status!=='reserved') throw new Error('Only active reservations can change lifecycle stage');
    const prior=db.prepare('SELECT * FROM campaign_funding_audit_events WHERE action_key=?').get(actionKey);
    if(prior) {
      if(prior.entity_id!==reservationId || prior.event_type!==`reservation_moved_to_${nextKind}`) {
        throw new Error('Action idempotency key already used for a different action');
      }
      db.exec('COMMIT');
      return {reservation:r,duplicate:true};
    }
    const stages=['active_claim','pending_review','approved_unpaid'];
    if(stages.indexOf(nextKind)!==stages.indexOf(r.reservation_kind)+1) {
      throw new Error('Reservation lifecycle can only advance one stage at a time');
    }
    db.prepare(`UPDATE campaign_funding_reservations SET reservation_kind=?,updated_at=CURRENT_TIMESTAMP
      WHERE id=? AND status='reserved'`).run(nextKind,reservationId);
    audit(db,{campaignId:r.campaign_id,actionKey,entityType:'reservation',entityId:reservationId,
      eventType:`reservation_moved_to_${nextKind}`,actorId,reason});
    db.exec('COMMIT');
    return {reservation:db.prepare('SELECT * FROM campaign_funding_reservations WHERE id=?').get(reservationId),duplicate:false};
  } catch(error) { rollback(db); throw error; }
}

export function releaseCampaignReservation(db, input) {
  return finishReservation(db,input,'released');
}
export function consumeCampaignReservation(db, input) {
  return finishReservation(db,input,'consumed');
}
function finishReservation(db,input,status) {
  const reservationId=textValue(input?.reservationId,'Reservation ID');
  const actorId=textValue(input?.actorId,'Actor');
  const actionKey=textValue(input?.actionKey,'Action idempotency key');
  const reason=textValue(input?.reason,'Reason',1000);
  const evidenceRef=textValue(input?.evidenceRef,'Terminal decision evidence reference');
  begin(db);
  try {
    const r=db.prepare('SELECT * FROM campaign_funding_reservations WHERE id=?').get(reservationId);
    if(!r) throw new Error('Reservation not found');
    const prior=db.prepare('SELECT * FROM campaign_funding_audit_events WHERE action_key=?').get(actionKey);
    if(prior) {
      if(prior.entity_id!==reservationId || prior.event_type!==`reservation_${status}`) throw new Error('Action idempotency key already used for a different action');
      db.exec('COMMIT');
      return {reservation:db.prepare('SELECT * FROM campaign_funding_reservations WHERE id=?').get(reservationId),duplicate:true};
    }
    if(r.status!=='reserved') throw new Error('Reservation is already terminal');
    if(status==='consumed') {
      const idempotencyKey=`reservation-consumed:${reservationId}`;
      db.prepare(`INSERT INTO campaign_funding_events
        (id,campaign_id,idempotency_key,event_type,amount_minor,currency,external_ref,evidence_ref,actor_id,description)
        VALUES(?,?,?,'consumed_cost',?,?,?,?,?,?)`)
        .run(randomUUID(),r.campaign_id,idempotencyKey,r.amount_minor,r.currency,null,evidenceRef,actorId,reason);
    }
    db.prepare('UPDATE campaign_funding_reservations SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND status=\'reserved\'')
      .run(status,reservationId);
    audit(db,{campaignId:r.campaign_id,actionKey,entityType:'reservation',entityId:reservationId,
      eventType:`reservation_${status}`,actorId,reason,evidenceRef});
    db.exec('COMMIT');
    return {reservation:db.prepare('SELECT * FROM campaign_funding_reservations WHERE id=?').get(reservationId),
      duplicate:false,snapshot:getCampaignFundingSnapshot(db,r.campaign_id)};
  } catch(error) { rollback(db); throw error; }
}

export function createCampaignFundingHold(db,input) {
  const campaignId=textValue(input?.campaignId,'Campaign ID');
  const idempotencyKey=textValue(input?.idempotencyKey,'Hold idempotency key');
  const actorId=textValue(input?.actorId,'Actor');
  const reason=textValue(input?.reason,'Hold reason',1000);
  const evidenceRef=textValue(input?.evidenceRef,'Hold evidence reference');
  const holdType=input?.holdType;
  if(!['refund','risk','approved_cost'].includes(holdType)) throw new Error('Invalid hold type');
  validAmount(input?.amountMinor);
  begin(db);
  try {
    const c=campaign(db,campaignId);
    if(c.status==='closed') throw new Error('Closed campaign cannot receive new holds');
    const prior=db.prepare('SELECT * FROM campaign_funding_holds WHERE idempotency_key=?').get(idempotencyKey);
    if(prior) {
      const same=prior.campaign_id===campaignId && prior.amount_minor===input.amountMinor &&
        prior.hold_type===holdType && prior.evidence_ref===evidenceRef;
      if(!same) throw new Error('Hold idempotency key was used for different details');
      db.exec('COMMIT'); return {hold:prior,duplicate:true};
    }
    const snapshot=snapshotInsideTransaction(db,campaignId);
    if(snapshot.freeCapacityMinor<input.amountMinor) throw new Error('Insufficient cleared capacity for hold');
    const id=randomUUID();
    db.prepare(`INSERT INTO campaign_funding_holds
      (id,campaign_id,idempotency_key,hold_type,amount_minor,currency,status,evidence_ref,actor_id,reason)
      VALUES(?,?,?,?,?,?,'active',?,?,?)`)
      .run(id,campaignId,idempotencyKey,holdType,input.amountMinor,c.currency,evidenceRef,actorId,reason);
    audit(db,{campaignId,actionKey:`hold:${idempotencyKey}`,entityType:'hold',entityId:id,
      eventType:'capacity_held',actorId,reason,evidenceRef});
    db.exec('COMMIT');
    return {hold:db.prepare('SELECT * FROM campaign_funding_holds WHERE id=?').get(id),
      duplicate:false,snapshot:getCampaignFundingSnapshot(db,campaignId)};
  } catch(error) { rollback(db); throw error; }
}

export function releaseCampaignFundingHold(db,input) {
  const holdId=textValue(input?.holdId,'Hold ID');
  const actorId=textValue(input?.actorId,'Actor');
  const actionKey=textValue(input?.actionKey,'Action idempotency key');
  const reason=textValue(input?.reason,'Reason',1000);
  const evidenceRef=textValue(input?.evidenceRef,'Release evidence reference');
  begin(db);
  try {
    const hold=db.prepare('SELECT * FROM campaign_funding_holds WHERE id=?').get(holdId);
    if(!hold) throw new Error('Funding hold not found');
    const prior=db.prepare('SELECT * FROM campaign_funding_audit_events WHERE action_key=?').get(actionKey);
    if(prior) {
      if(prior.entity_id!==holdId || prior.event_type!=='hold_released') throw new Error('Action idempotency key already used');
      db.exec('COMMIT'); return {hold:db.prepare('SELECT * FROM campaign_funding_holds WHERE id=?').get(holdId),duplicate:true};
    }
    if(hold.status!=='active') throw new Error('Funding hold is already released');
    db.prepare(`UPDATE campaign_funding_holds SET status='released',released_at=CURRENT_TIMESTAMP WHERE id=? AND status='active'`).run(holdId);
    audit(db,{campaignId:hold.campaign_id,actionKey,entityType:'hold',entityId:holdId,
      eventType:'hold_released',actorId,reason,evidenceRef});
    db.exec('COMMIT');
    return {hold:db.prepare('SELECT * FROM campaign_funding_holds WHERE id=?').get(holdId),
      duplicate:false,snapshot:getCampaignFundingSnapshot(db,hold.campaign_id)};
  } catch(error) { rollback(db); throw error; }
}

export function setCampaignFundingStatus(db,input) {
  const campaignId=textValue(input?.campaignId,'Campaign ID');
  const actorId=textValue(input?.actorId,'Actor');
  const actionKey=textValue(input?.actionKey,'Action idempotency key');
  const reason=textValue(input?.reason,'Reason',1000);
  const status=input?.status;
  if(!['active','paused','closed'].includes(status)) throw new Error('Invalid campaign funding status');
  begin(db);
  try {
    const c=campaign(db,campaignId);
    const prior=db.prepare('SELECT * FROM campaign_funding_audit_events WHERE action_key=?').get(actionKey);
    if(prior) {
      if(prior.entity_id!==campaignId || prior.event_type!==`campaign_status_${status}`) throw new Error('Action idempotency key already used');
      db.exec('COMMIT'); return getCampaignFundingSnapshot(db,campaignId);
    }
    if(c.status==='closed' && status!=='closed') throw new Error('Closed campaign cannot be reopened by this operation');
    if(status==='closed') {
      const obligations=db.prepare(`SELECT COUNT(*) AS count FROM campaign_funding_reservations
        WHERE campaign_id=? AND status='reserved'`).get(campaignId).count;
      if(obligations>0) throw new Error('Campaign cannot close while work reservations remain unresolved');
      const holds=db.prepare(`SELECT COUNT(*) AS count FROM campaign_funding_holds
        WHERE campaign_id=? AND status='active'`).get(campaignId).count;
      if(holds>0) throw new Error('Campaign cannot close while funding holds remain active');
    }
    db.prepare('UPDATE campaign_funding_accounts SET status=? WHERE campaign_id=?').run(status,campaignId);
    audit(db,{campaignId,actionKey,entityType:'campaign',entityId:campaignId,
      eventType:`campaign_status_${status}`,actorId,reason});
    db.exec('COMMIT');
    return getCampaignFundingSnapshot(db,campaignId);
  } catch(error) { rollback(db); throw error; }
}

export function getCampaignFundingSnapshot(db,campaignId) {
  return snapshotInsideTransaction(db,campaignId);
}
export function getCampaignFundingAudit(db,campaignId) {
  return db.prepare('SELECT * FROM campaign_funding_audit_events WHERE campaign_id=? ORDER BY created_at,id').all(campaignId);
}
