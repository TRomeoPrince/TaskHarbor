import { createHash, randomUUID } from 'node:crypto';

const FORBIDDEN_KEY = /(password|passphrase|secret|token|cookie|authorization|email|phone|address|destination|payout.?account|bank.?account|evidence.?content|message.?body)/i;

function required(value, name, max=200) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) {
    throw new Error(`Audit ${name} is required`);
  }
  return value.trim();
}

function safeSummary(value, depth=0) {
  if (depth > 5) throw new Error('Audit summary is too deeply nested');
  if (value === null || ['string','number','boolean'].includes(typeof value)) {
    if (typeof value === 'string' && value.length > 500) throw new Error('Audit summary string too long');
    if (typeof value === 'number' && !Number.isFinite(value)) throw new Error('Audit summary number must be finite');
    return value;
  }
  if (Array.isArray(value)) {
    if (value.length > 50) throw new Error('Audit summary array too large');
    return value.map(item=>safeSummary(item,depth+1));
  }
  if (typeof value !== 'object' || Object.getPrototypeOf(value) !== Object.prototype) {
    throw new Error('Audit summary must contain only plain JSON data');
  }
  const out={};
  for (const [key,item] of Object.entries(value)) {
    if (FORBIDDEN_KEY.test(key)) throw new Error(`Sensitive field is not allowed in audit summary: ${key}`);
    out[key]=safeSummary(item,depth+1);
  }
  return out;
}

function canonical(value) {
  if (Array.isArray(value)) return '['+value.map(canonical).join(',')+']';
  if (value && typeof value==='object') {
    return '{'+Object.keys(value).sort().map(key=>JSON.stringify(key)+':'+canonical(value[key])).join(',')+'}';
  }
  return JSON.stringify(value);
}
function digest(value) { return createHash('sha256').update(canonical(value)).digest('hex'); }

export function initializeSecurityAudit(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS security_audit_events (
      sequence INTEGER PRIMARY KEY AUTOINCREMENT,
      id TEXT NOT NULL UNIQUE,
      occurred_at TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      actor_role TEXT NOT NULL,
      action TEXT NOT NULL,
      resource_type TEXT NOT NULL,
      resource_id TEXT NOT NULL,
      request_id TEXT NOT NULL,
      reason TEXT NOT NULL,
      outcome TEXT NOT NULL CHECK(outcome IN ('allowed','denied','completed','failed')),
      before_summary TEXT NOT NULL,
      after_summary TEXT NOT NULL,
      previous_hash TEXT,
      event_hash TEXT NOT NULL UNIQUE
    );
    CREATE INDEX IF NOT EXISTS security_audit_actor_idx ON security_audit_events(actor_id,sequence);
    CREATE INDEX IF NOT EXISTS security_audit_resource_idx ON security_audit_events(resource_type,resource_id,sequence);
    CREATE TRIGGER IF NOT EXISTS security_audit_no_update
      BEFORE UPDATE ON security_audit_events BEGIN SELECT RAISE(ABORT,'Security audit events are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS security_audit_no_delete
      BEFORE DELETE ON security_audit_events BEGIN SELECT RAISE(ABORT,'Security audit events are immutable'); END;
  `);
}

/**
 * Append inside the same transaction as the sensitive operation.
 * Callers must abort that transaction if this function throws.
 */
export function appendSecurityAuditEvent(db, input) {
  const event = {
    id: randomUUID(),
    occurred_at: input.occurredAt || new Date().toISOString(),
    actor_id: required(input.actorId,'actor id'),
    actor_role: required(input.actorRole,'actor role',80),
    action: required(input.action,'action',120),
    resource_type: required(input.resourceType,'resource type',100),
    resource_id: required(input.resourceId,'resource id',200),
    request_id: required(input.requestId,'request id',200),
    reason: required(input.reason,'reason',1000),
    outcome: required(input.outcome,'outcome',20),
    before_summary: JSON.stringify(safeSummary(input.beforeSummary ?? {})),
    after_summary: JSON.stringify(safeSummary(input.afterSummary ?? {}))
  };
  if (!['allowed','denied','completed','failed'].includes(event.outcome)) throw new Error('Invalid audit outcome');
  if (!Number.isFinite(Date.parse(event.occurred_at))) throw new Error('Invalid audit timestamp');
  const prior=db.prepare('SELECT event_hash FROM security_audit_events ORDER BY sequence DESC LIMIT 1').get();
  event.previous_hash=prior?.event_hash ?? null;
  event.event_hash=digest(event);
  db.prepare(`INSERT INTO security_audit_events
    (id,occurred_at,actor_id,actor_role,action,resource_type,resource_id,request_id,reason,outcome,
     before_summary,after_summary,previous_hash,event_hash)
    VALUES(@id,@occurred_at,@actor_id,@actor_role,@action,@resource_type,@resource_id,@request_id,@reason,@outcome,
     @before_summary,@after_summary,@previous_hash,@event_hash)`).run(event);
  return {id:event.id,eventHash:event.event_hash,sequence:db.prepare('SELECT last_insert_rowid() AS id').get().id};
}

export function verifySecurityAuditChain(db) {
  const rows=db.prepare('SELECT * FROM security_audit_events ORDER BY sequence').all();
  let previous=null;
  for (const row of rows) {
    const event={
      id:row.id,occurred_at:row.occurred_at,actor_id:row.actor_id,actor_role:row.actor_role,
      action:row.action,resource_type:row.resource_type,resource_id:row.resource_id,
      request_id:row.request_id,reason:row.reason,outcome:row.outcome,
      before_summary:row.before_summary,after_summary:row.after_summary,previous_hash:row.previous_hash
    };
    if (row.previous_hash !== previous || digest(event)!==row.event_hash) {
      return {valid:false,sequence:row.sequence,eventsChecked:rows.length};
    }
    previous=row.event_hash;
  }
  return {valid:true,eventsChecked:rows.length,headHash:previous};
}
