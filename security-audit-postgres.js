import { createHash, randomUUID } from 'node:crypto';

const FORBIDDEN_KEY = /(password|passphrase|secret|token|cookie|authorization|email|phone|address|destination|payout.?account|bank.?account|evidence.?content|message.?body)/i;
const AUDIT_CHAIN_LOCK = 74129520261218;

function required(value, name, max = 200) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) {
    throw new Error(`Audit ${name} is required`);
  }
  return value.trim();
}

function safeSummary(value, depth = 0) {
  if (depth > 5) throw new Error('Audit summary is too deeply nested');
  if (value === null || ['string', 'number', 'boolean'].includes(typeof value)) {
    if (typeof value === 'string' && value.length > 500) throw new Error('Audit summary string too long');
    if (typeof value === 'number' && !Number.isFinite(value)) throw new Error('Audit summary number must be finite');
    return value;
  }
  if (Array.isArray(value)) {
    if (value.length > 50) throw new Error('Audit summary array too large');
    return value.map(item => safeSummary(item, depth + 1));
  }
  if (typeof value !== 'object' || Object.getPrototypeOf(value) !== Object.prototype) {
    throw new Error('Audit summary must contain only plain JSON data');
  }
  const out = {};
  for (const [key, item] of Object.entries(value)) {
    if (FORBIDDEN_KEY.test(key)) throw new Error(`Sensitive field is not allowed in audit summary: ${key}`);
    out[key] = safeSummary(item, depth + 1);
  }
  return out;
}

function canonical(value) {
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (value && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + canonical(value[key])).join(',') + '}';
  }
  return JSON.stringify(value);
}
function digest(value) {
  return createHash('sha256').update(canonical(value)).digest('hex');
}

export async function initializeSecurityAuditPostgres(db) {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS security_audit_events (
      sequence BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      id UUID NOT NULL UNIQUE,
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
    CREATE OR REPLACE FUNCTION taskharbor_block_security_audit_mutation()
    RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN
      RAISE EXCEPTION 'Security audit events are immutable';
    END;
    $$;
    DROP TRIGGER IF EXISTS security_audit_no_update ON security_audit_events;
    CREATE TRIGGER security_audit_no_update
      BEFORE UPDATE ON security_audit_events
      FOR EACH ROW EXECUTE FUNCTION taskharbor_block_security_audit_mutation();
    DROP TRIGGER IF EXISTS security_audit_no_delete ON security_audit_events;
    CREATE TRIGGER security_audit_no_delete
      BEFORE DELETE ON security_audit_events
      FOR EACH ROW EXECUTE FUNCTION taskharbor_block_security_audit_mutation();
  `);
}

/**
 * Append inside the same postgresAtomic transaction as the sensitive operation.
 * The transaction-scoped advisory lock serializes chain-head selection across
 * app instances. Callers must abort the transaction if this function throws.
 */
export async function appendSecurityAuditEventPostgres(db, input) {
  const event = {
    id: randomUUID(),
    occurred_at: input.occurredAt || new Date().toISOString(),
    actor_id: required(input.actorId, 'actor id'),
    actor_role: required(input.actorRole, 'actor role', 80),
    action: required(input.action, 'action', 120),
    resource_type: required(input.resourceType, 'resource type', 100),
    resource_id: required(input.resourceId, 'resource id', 200),
    request_id: required(input.requestId, 'request id', 200),
    reason: required(input.reason, 'reason', 1000),
    outcome: required(input.outcome, 'outcome', 20),
    before_summary: JSON.stringify(safeSummary(input.beforeSummary ?? {})),
    after_summary: JSON.stringify(safeSummary(input.afterSummary ?? {}))
  };
  if (!['allowed', 'denied', 'completed', 'failed'].includes(event.outcome)) throw new Error('Invalid audit outcome');
  if (!Number.isFinite(Date.parse(event.occurred_at))) throw new Error('Invalid audit timestamp');

  await db.get('SELECT pg_advisory_xact_lock(?)', AUDIT_CHAIN_LOCK);
  const prior = await db.get('SELECT event_hash FROM security_audit_events ORDER BY sequence DESC LIMIT 1');
  event.previous_hash = prior?.event_hash ?? null;
  event.event_hash = digest(event);
  const inserted = await db.get(`
    INSERT INTO security_audit_events
      (id,occurred_at,actor_id,actor_role,action,resource_type,resource_id,request_id,reason,outcome,
       before_summary,after_summary,previous_hash,event_hash)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    RETURNING sequence
  `, event.id, event.occurred_at, event.actor_id, event.actor_role, event.action,
      event.resource_type, event.resource_id, event.request_id, event.reason, event.outcome,
      event.before_summary, event.after_summary, event.previous_hash, event.event_hash);
  return { id: event.id, eventHash: event.event_hash, sequence: Number(inserted.sequence) };
}

export async function verifySecurityAuditChainPostgres(db) {
  const rows = await db.all('SELECT * FROM security_audit_events ORDER BY sequence');
  let previous = null;
  for (const row of rows) {
    const event = {
      id: row.id, occurred_at: row.occurred_at, actor_id: row.actor_id, actor_role: row.actor_role,
      action: row.action, resource_type: row.resource_type, resource_id: row.resource_id,
      request_id: row.request_id, reason: row.reason, outcome: row.outcome,
      before_summary: row.before_summary, after_summary: row.after_summary, previous_hash: row.previous_hash
    };
    if (row.previous_hash !== previous || digest(event) !== row.event_hash) {
      return { valid: false, sequence: Number(row.sequence), eventsChecked: rows.length };
    }
    previous = row.event_hash;
  }
  return { valid: true, eventsChecked: rows.length, headHash: previous };
}
