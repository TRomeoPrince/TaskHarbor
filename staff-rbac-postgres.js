import { randomUUID } from 'node:crypto';
import { appendSecurityAuditEventPostgres } from './security-audit-postgres.js';

const fail = (message, status = 403) => {
  throw Object.assign(new Error(message), { status });
};
const permissionPattern = /^[a-z][a-z0-9]*(?:[._][a-z0-9]+)+$/;
const tiers = new Set(['T0', 'T1', 'T2', 'T3']);
const statuses = new Set(['active', 'suspended', 'offboarded']);

function required(value, label, max = 200) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) {
    fail('Invalid ' + label, 400);
  }
  return value.trim();
}
function validateScope(resourceType, resourceId) {
  required(resourceType, 'resource type', 100);
  if (resourceId !== '*' ) required(resourceId, 'resource id', 200);
}
function validatePermission(permissionKey) {
  if (!permissionPattern.test(permissionKey || '')) fail('Invalid permission key', 400);
}
function parseCeiling(value) {
  let ceiling;
  try { ceiling = JSON.parse(value || '[]'); } catch { fail('Invalid delegation authority'); }
  if (!Array.isArray(ceiling) || ceiling.some(key => !permissionPattern.test(key))) fail('Invalid delegation authority');
  return ceiling;
}

export async function initializeStaffAuthorizationPostgres(db) {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS staff_principals (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE RESTRICT,
      authority_tier TEXT NOT NULL CHECK(authority_tier IN ('T0','T1','T2','T3')),
      department TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('active','suspended','offboarded')),
      created_at BIGINT NOT NULL,
      updated_at BIGINT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS staff_permission_grants (
      id UUID PRIMARY KEY,
      staff_user_id TEXT NOT NULL REFERENCES staff_principals(user_id) ON DELETE RESTRICT,
      permission_key TEXT NOT NULL,
      resource_type TEXT NOT NULL,
      resource_id TEXT NOT NULL,
      effect TEXT NOT NULL CHECK(effect IN ('allow','deny')),
      delegation_ceiling TEXT NOT NULL DEFAULT '[]',
      granted_by TEXT NOT NULL REFERENCES staff_principals(user_id) ON DELETE RESTRICT,
      reason TEXT NOT NULL,
      created_at BIGINT NOT NULL,
      expires_at BIGINT,
      idempotency_key TEXT NOT NULL UNIQUE
    );
    CREATE INDEX IF NOT EXISTS staff_permission_lookup
      ON staff_permission_grants(staff_user_id,permission_key,resource_type,resource_id,effect,expires_at);
    CREATE TABLE IF NOT EXISTS staff_permission_revocations (
      id UUID PRIMARY KEY,
      grant_id UUID NOT NULL REFERENCES staff_permission_grants(id) ON DELETE RESTRICT,
      revoked_by TEXT NOT NULL REFERENCES staff_principals(user_id) ON DELETE RESTRICT,
      reason TEXT NOT NULL,
      created_at BIGINT NOT NULL,
      idempotency_key TEXT NOT NULL UNIQUE
    );
    CREATE INDEX IF NOT EXISTS staff_permission_revocation_lookup
      ON staff_permission_revocations(grant_id);
    CREATE OR REPLACE FUNCTION taskharbor_block_staff_permission_mutation()
    RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN
      RAISE EXCEPTION 'Staff permission records are immutable';
    END;
    $$;
    DROP TRIGGER IF EXISTS staff_grants_no_update ON staff_permission_grants;
    CREATE TRIGGER staff_grants_no_update BEFORE UPDATE ON staff_permission_grants
      FOR EACH ROW EXECUTE FUNCTION taskharbor_block_staff_permission_mutation();
    DROP TRIGGER IF EXISTS staff_grants_no_delete ON staff_permission_grants;
    CREATE TRIGGER staff_grants_no_delete BEFORE DELETE ON staff_permission_grants
      FOR EACH ROW EXECUTE FUNCTION taskharbor_block_staff_permission_mutation();
    DROP TRIGGER IF EXISTS staff_revocations_no_update ON staff_permission_revocations;
    CREATE TRIGGER staff_revocations_no_update BEFORE UPDATE ON staff_permission_revocations
      FOR EACH ROW EXECUTE FUNCTION taskharbor_block_staff_permission_mutation();
    DROP TRIGGER IF EXISTS staff_revocations_no_delete ON staff_permission_revocations;
    CREATE TRIGGER staff_revocations_no_delete BEFORE DELETE ON staff_permission_revocations
      FOR EACH ROW EXECUTE FUNCTION taskharbor_block_staff_permission_mutation();
    CREATE OR REPLACE FUNCTION taskharbor_block_staff_principal_delete()
    RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN
      RAISE EXCEPTION 'Staff principal history cannot be deleted';
    END;
    $$;
    DROP TRIGGER IF EXISTS staff_principals_no_delete ON staff_principals;
    CREATE TRIGGER staff_principals_no_delete BEFORE DELETE ON staff_principals
      FOR EACH ROW EXECUTE FUNCTION taskharbor_block_staff_principal_delete();
  `);
}

/** Resolve staff authority from trusted server-side rows; never accept role/tier from a request body. */
export async function resolveStaffPrincipalPostgres(db, userId) {
  const id = required(userId, 'staff user id');
  const row = await db.get(
    'SELECT user_id,authority_tier,department,status,created_at,updated_at FROM staff_principals WHERE user_id=?',
    id
  );
  if (!row || row.status !== 'active' || !tiers.has(row.authority_tier)) fail('Active staff identity required');
  return {
    id: row.user_id,
    principalType: 'staff',
    status: row.status,
    authorityTier: row.authority_tier,
    department: row.department
  };
}

async function activeGrant(db, staffId, permissionKey, resourceType, resourceId, now) {
  return db.get(`
    SELECT g.* FROM staff_permission_grants g
    WHERE g.staff_user_id=? AND g.permission_key=? AND g.resource_type=?
      AND g.resource_id IN (?, '*') AND g.effect='allow'
      AND g.created_at<=? AND (g.expires_at IS NULL OR g.expires_at>?)
      AND NOT EXISTS (SELECT 1 FROM staff_permission_revocations r WHERE r.grant_id=g.id)
    ORDER BY CASE WHEN g.resource_id=? THEN 0 ELSE 1 END,g.created_at DESC
    LIMIT 1
  `, staffId, permissionKey, resourceType, resourceId, now, now, resourceId);
}

export async function authorizeStaffPermissionPostgres(db, {
  userId, permissionKey, resourceType, resourceId, now = Date.now(),
  makerUserId = null, requiresIndependentApproval = false
}) {
  const principal = await resolveStaffPrincipalPostgres(db, userId);
  validatePermission(permissionKey);
  validateScope(resourceType, resourceId);
  if (requiresIndependentApproval && makerUserId && makerUserId === principal.id) fail('Independent approval required');
  const rows = await db.all(`
    SELECT g.effect FROM staff_permission_grants g
    WHERE g.staff_user_id=? AND g.permission_key=? AND g.resource_type=?
      AND g.resource_id IN (?, '*') AND g.created_at<=?
      AND (g.expires_at IS NULL OR g.expires_at>?)
      AND NOT EXISTS (SELECT 1 FROM staff_permission_revocations r WHERE r.grant_id=g.id)
  `, principal.id, permissionKey, resourceType, resourceId, now, now);
  if (rows.some(row => row.effect === 'deny')) fail('Permission explicitly denied');
  if (!await activeGrant(db, principal.id, permissionKey, resourceType, resourceId, now)) fail('Permission not granted');
  return true;
}

export async function grantStaffPermissionPostgres(db, {
  grantorUserId, staffUserId, permissionKey, resourceType, resourceId,
  reason, expiresAt = null, effect = 'allow', delegationCeiling = [],
  idempotencyKey, now = Date.now()
}) {
  const grantor = await resolveStaffPrincipalPostgres(db, grantorUserId);
  const targetId = required(staffUserId, 'target staff user id');
  if (targetId === grantor.id) fail('Self-grant is prohibited');
  validatePermission(permissionKey);
  validateScope(resourceType, resourceId);
  if (!['allow', 'deny'].includes(effect)) fail('Invalid grant effect', 400);
  const cleanReason = required(reason, 'grant reason', 1000);
  const key = required(idempotencyKey, 'idempotency key', 200);
  if (expiresAt !== null && (!Number.isSafeInteger(expiresAt) || expiresAt <= now)) fail('Grant expiry must be in the future', 400);
  if (!Array.isArray(delegationCeiling) || delegationCeiling.some(item => !permissionPattern.test(item))) fail('Invalid delegation ceiling', 400);
  await resolveStaffPrincipalPostgres(db, targetId);

  let authority = null;
  if (grantor.authorityTier !== 'T0') {
    await authorizeStaffPermissionPostgres(db, { userId: grantor.id, permissionKey: 'staff.permissions.grant', resourceType, resourceId, now });
    authority = await activeGrant(db, grantor.id, 'staff.permissions.grant', resourceType, resourceId, now);
    const ceiling = parseCeiling(authority.delegation_ceiling);
    if (!ceiling.includes(permissionKey)) fail('Permission is outside the grantor delegation ceiling');
    if (resourceId === '*' && authority.resource_id !== '*') fail('Cannot broaden resource scope');
    if (expiresAt === null || authority.expires_at !== null && expiresAt > Number(authority.expires_at)) fail('Delegated grant must expire within grantor authority');
    if (delegationCeiling.length) fail('Delegated grants cannot redelegate');
  } else if (delegationCeiling.length && effect !== 'allow') {
    fail('Denials cannot delegate authority');
  }

  const prior = await db.get('SELECT * FROM staff_permission_grants WHERE idempotency_key=?', key);
  if (prior) {
    const same = prior.staff_user_id === targetId && prior.permission_key === permissionKey &&
      prior.resource_type === resourceType && prior.resource_id === resourceId &&
      prior.effect === effect && prior.reason === cleanReason &&
      JSON.stringify(parseCeiling(prior.delegation_ceiling)) === JSON.stringify(delegationCeiling) &&
      (prior.expires_at === null ? null : Number(prior.expires_at)) === expiresAt &&
      prior.granted_by === grantor.id;
    if (!same) fail('Idempotency key reused for a different grant', 409);
    return prior;
  }
  const id = randomUUID();
  await db.run(`
    INSERT INTO staff_permission_grants
      (id,staff_user_id,permission_key,resource_type,resource_id,effect,delegation_ceiling,granted_by,reason,created_at,expires_at,idempotency_key)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
  `, id, targetId, permissionKey, resourceType, resourceId, effect,
     JSON.stringify(delegationCeiling), grantor.id, cleanReason, now, expiresAt, key);
  const created = await db.get('SELECT * FROM staff_permission_grants WHERE id=?', id);
  await appendSecurityAuditEventPostgres(db, {
    actorId: grantor.id, actorRole: grantor.authorityTier,
    action: 'staff.permission.granted', resourceType: 'staff_permission_grant', resourceId: id,
    requestId: randomUUID(), reason: 'Authorized staff permission grant recorded', outcome: 'completed',
    beforeSummary: {},
    afterSummary: { staff_user_id: targetId, permission_key: permissionKey, resource_type: resourceType, resource_id: resourceId, effect, expires_at: expiresAt, delegation_ceiling: delegationCeiling }
  });
  return created;
}

export async function revokeStaffPermissionPostgres(db, {
  principalUserId, grantId, reason, idempotencyKey, now = Date.now()
}) {
  const principal = await resolveStaffPrincipalPostgres(db, principalUserId);
  const id = required(grantId, 'grant id', 200);
  const cleanReason = required(reason, 'revocation reason', 1000);
  const key = required(idempotencyKey, 'idempotency key', 200);
  const grant = await db.get('SELECT * FROM staff_permission_grants WHERE id=?', id);
  if (!grant) fail('Permission grant not found', 404);
  if (principal.authorityTier !== 'T0' && grant.granted_by !== principal.id) {
    await authorizeStaffPermissionPostgres(db, {
      userId: principal.id, permissionKey: 'staff.permissions.revoke',
      resourceType: grant.resource_type, resourceId: grant.resource_id, now
    });
  }
  const prior = await db.get('SELECT * FROM staff_permission_revocations WHERE idempotency_key=?', key);
  if (prior) {
    if (prior.grant_id !== id || prior.reason !== cleanReason || prior.revoked_by !== principal.id) fail('Idempotency key reused for a different revocation', 409);
    return prior;
  }
  if (await db.get('SELECT id FROM staff_permission_revocations WHERE grant_id=?', id)) fail('Permission grant already revoked');
  const revocationId = randomUUID();
  await db.run(`
    INSERT INTO staff_permission_revocations(id,grant_id,revoked_by,reason,created_at,idempotency_key)
    VALUES(?,?,?,?,?,?)
  `, revocationId, id, principal.id, cleanReason, now, key);
  const created = await db.get('SELECT * FROM staff_permission_revocations WHERE id=?', revocationId);
  await appendSecurityAuditEventPostgres(db, {
    actorId: principal.id, actorRole: principal.authorityTier,
    action: 'staff.permission.revoked', resourceType: 'staff_permission_grant', resourceId: id,
    requestId: randomUUID(), reason: 'Authorized staff permission revocation recorded', outcome: 'completed',
    beforeSummary: { permission_key: grant.permission_key, resource_type: grant.resource_type, resource_id: grant.resource_id, effect: grant.effect },
    afterSummary: { revoked: true, revocation_id: revocationId }
  });
  return created;
}

export async function listEffectiveStaffPermissionsPostgres(db, {
  userId, resourceType, resourceId, now = Date.now()
}) {
  const principal = await resolveStaffPrincipalPostgres(db, userId);
  validateScope(resourceType, resourceId);
  const rows = await db.all(`
    SELECT DISTINCT g.permission_key FROM staff_permission_grants g
    WHERE g.staff_user_id=? AND g.resource_type=? AND g.resource_id IN (?, '*')
      AND g.effect='allow' AND g.created_at<=? AND (g.expires_at IS NULL OR g.expires_at>?)
      AND NOT EXISTS (SELECT 1 FROM staff_permission_revocations r WHERE r.grant_id=g.id)
      AND NOT EXISTS (
        SELECT 1 FROM staff_permission_grants d
        WHERE d.staff_user_id=g.staff_user_id AND d.permission_key=g.permission_key
          AND d.resource_type=g.resource_type AND d.resource_id IN (?, '*') AND d.effect='deny'
          AND d.created_at<=? AND (d.expires_at IS NULL OR d.expires_at>?)
          AND NOT EXISTS (SELECT 1 FROM staff_permission_revocations dr WHERE dr.grant_id=d.id)
      )
  `, principal.id, resourceType, resourceId, now, now, resourceId, now, now);
  return rows.map(row => row.permission_key).sort();
}
