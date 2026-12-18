import { randomUUID } from 'node:crypto';

const fail = (message, status = 403) => { throw Object.assign(new Error(message), { status }); };
const keyPattern = /^[a-z][a-z0-9]*(?:[._][a-z0-9]+)+$/;
const validPrincipal = p => p && typeof p.id === 'string' && p.id.trim() &&
  p.principalType === 'staff' && p.status === 'active';
const validScope = (type, id) => typeof type === 'string' && type.trim() &&
  (id === '*' || typeof id === 'string' && id.trim());

export function initializeStaffAuthorization(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS staff_permission_grants (
      id TEXT PRIMARY KEY,
      staff_user_id TEXT NOT NULL,
      permission_key TEXT NOT NULL,
      resource_type TEXT NOT NULL,
      resource_id TEXT NOT NULL,
      effect TEXT NOT NULL CHECK(effect IN ('allow','deny')),
      delegation_ceiling TEXT NOT NULL DEFAULT '[]',
      granted_by TEXT NOT NULL,
      reason TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      expires_at INTEGER,
      idempotency_key TEXT NOT NULL UNIQUE
    );
    CREATE INDEX IF NOT EXISTS staff_permission_lookup
      ON staff_permission_grants(staff_user_id, permission_key, resource_type, resource_id, effect, expires_at);
    CREATE TABLE IF NOT EXISTS staff_permission_revocations (
      id TEXT PRIMARY KEY,
      grant_id TEXT NOT NULL REFERENCES staff_permission_grants(id),
      revoked_by TEXT NOT NULL,
      reason TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      idempotency_key TEXT NOT NULL UNIQUE
    );
    CREATE INDEX IF NOT EXISTS staff_permission_revocation_lookup
      ON staff_permission_revocations(grant_id);
    CREATE TRIGGER IF NOT EXISTS staff_grants_no_update
      BEFORE UPDATE ON staff_permission_grants BEGIN SELECT RAISE(ABORT, 'permission grants are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS staff_grants_no_delete
      BEFORE DELETE ON staff_permission_grants BEGIN SELECT RAISE(ABORT, 'permission grants are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS staff_revocations_no_update
      BEFORE UPDATE ON staff_permission_revocations BEGIN SELECT RAISE(ABORT, 'permission revocations are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS staff_revocations_no_delete
      BEFORE DELETE ON staff_permission_revocations BEGIN SELECT RAISE(ABORT, 'permission revocations are immutable'); END;
  `);
}

function activeGrant(db, staffId, permissionKey, resourceType, resourceId, now) {
  return db.prepare(`
    SELECT g.* FROM staff_permission_grants g
    WHERE g.staff_user_id=? AND g.permission_key=? AND g.resource_type=?
      AND g.resource_id IN (?, '*') AND g.effect='allow'
      AND g.created_at<=? AND (g.expires_at IS NULL OR g.expires_at>?)
      AND NOT EXISTS (SELECT 1 FROM staff_permission_revocations r WHERE r.grant_id=g.id)
    ORDER BY CASE WHEN g.resource_id=? THEN 0 ELSE 1 END, g.created_at DESC
    LIMIT 1
  `).get(staffId, permissionKey, resourceType, resourceId, now, now, resourceId);
}

export function authorizeStaffPermission(db, { principal, permissionKey, resourceType, resourceId, now = Date.now(), makerId = null, requiresIndependentApproval = false }) {
  if (!validPrincipal(principal)) fail('Active staff identity required');
  if (!keyPattern.test(permissionKey || '') || !validScope(resourceType, resourceId)) fail('Invalid authorization request');
  if (requiresIndependentApproval && makerId && makerId === principal.id) fail('Independent approval required');
  const rows = db.prepare(`
    SELECT g.effect FROM staff_permission_grants g
    WHERE g.staff_user_id=? AND g.permission_key=? AND g.resource_type=?
      AND g.resource_id IN (?, '*') AND g.created_at<=?
      AND (g.expires_at IS NULL OR g.expires_at>?)
      AND NOT EXISTS (SELECT 1 FROM staff_permission_revocations r WHERE r.grant_id=g.id)
  `).all(principal.id, permissionKey, resourceType, resourceId, now, now);
  if (rows.some(row => row.effect === 'deny')) fail('Permission explicitly denied');
  if (!activeGrant(db, principal.id, permissionKey, resourceType, resourceId, now)) fail('Permission not granted');
  return true;
}

export function grantStaffPermission(db, {
  grantor, staffUserId, permissionKey, resourceType, resourceId,
  reason, expiresAt = null, effect = 'allow', delegationCeiling = [],
  idempotencyKey, now = Date.now()
}) {
  if (!validPrincipal(grantor)) fail('Active staff grantor required');
  if (!staffUserId || staffUserId === grantor.id) fail('Self-grant is prohibited');
  if (!keyPattern.test(permissionKey || '') || !validScope(resourceType, resourceId)) fail('Invalid permission grant');
  if (!['allow','deny'].includes(effect)) fail('Invalid grant effect');
  if (typeof reason !== 'string' || !reason.trim() || reason.length > 1000) fail('A grant reason is required');
  if (typeof idempotencyKey !== 'string' || !idempotencyKey.trim()) fail('Idempotency key required');
  if (expiresAt !== null && (!Number.isSafeInteger(expiresAt) || expiresAt <= now)) fail('Grant expiry must be in the future');
  if (!Array.isArray(delegationCeiling) || delegationCeiling.some(k => !keyPattern.test(k))) fail('Invalid delegation ceiling');

  if (grantor.authorityTier !== 'T0') {
    authorizeStaffPermission(db, {
      principal: grantor, permissionKey: 'staff.permissions.grant',
      resourceType, resourceId, now
    });
    const authority = activeGrant(db, grantor.id, 'staff.permissions.grant', resourceType, resourceId, now);
    let ceiling;
    try { ceiling = JSON.parse(authority.delegation_ceiling); } catch { fail('Invalid delegation authority'); }
    if (!ceiling.includes(permissionKey)) fail('Permission is outside the grantor delegation ceiling');
    if (resourceId === '*' && authority.resource_id !== '*') fail('Cannot broaden resource scope');
    if (expiresAt === null || authority.expires_at !== null && expiresAt > authority.expires_at) fail('Delegated grant must expire within grantor authority');
    if (delegationCeiling.length) fail('Delegated grants cannot redelegate');
  } else if (delegationCeiling.length && effect !== 'allow') {
    fail('Denials cannot delegate authority');
  }

  const prior = db.prepare('SELECT * FROM staff_permission_grants WHERE idempotency_key=?').get(idempotencyKey);
  if (prior) {
    const same = prior.staff_user_id === staffUserId && prior.permission_key === permissionKey &&
      prior.resource_type === resourceType && prior.resource_id === resourceId &&
      prior.effect === effect && prior.reason === reason.trim();
    if (!same) fail('Idempotency key reused for a different grant', 409);
    return prior;
  }
  const row = {
    id: randomUUID(), staff_user_id: staffUserId, permission_key: permissionKey,
    resource_type: resourceType, resource_id: resourceId, effect,
    delegation_ceiling: JSON.stringify(delegationCeiling), granted_by: grantor.id,
    reason: reason.trim(), created_at: now, expires_at: expiresAt, idempotency_key: idempotencyKey
  };
  db.prepare(`
    INSERT INTO staff_permission_grants
    (id,staff_user_id,permission_key,resource_type,resource_id,effect,delegation_ceiling,granted_by,reason,created_at,expires_at,idempotency_key)
    VALUES (@id,@staff_user_id,@permission_key,@resource_type,@resource_id,@effect,@delegation_ceiling,@granted_by,@reason,@created_at,@expires_at,@idempotency_key)
  `).run(row);
  return row;
}

export function revokeStaffPermission(db, { principal, grantId, reason, idempotencyKey, now = Date.now() }) {
  if (!validPrincipal(principal)) fail('Active staff identity required');
  if (!grantId || typeof reason !== 'string' || !reason.trim() || reason.length > 1000 ||
      typeof idempotencyKey !== 'string' || !idempotencyKey.trim()) fail('Revocation reason and idempotency key required');
  const grant = db.prepare('SELECT * FROM staff_permission_grants WHERE id=?').get(grantId);
  if (!grant) fail('Permission grant not found', 404);
  if (principal.authorityTier !== 'T0' && grant.granted_by !== principal.id) {
    authorizeStaffPermission(db, { principal, permissionKey: 'staff.permissions.revoke', resourceType: grant.resource_type, resourceId: grant.resource_id, now });
  }
  const existing = db.prepare('SELECT * FROM staff_permission_revocations WHERE idempotency_key=?').get(idempotencyKey);
  if (existing) {
    if (existing.grant_id !== grantId || existing.reason !== reason.trim()) fail('Idempotency key reused for a different revocation', 409);
    return existing;
  }
  if (db.prepare('SELECT id FROM staff_permission_revocations WHERE grant_id=?').get(grantId)) fail('Permission grant already revoked');
  const row = { id: randomUUID(), grant_id: grantId, revoked_by: principal.id, reason: reason.trim(), created_at: now, idempotency_key: idempotencyKey };
  db.prepare('INSERT INTO staff_permission_revocations(id,grant_id,revoked_by,reason,created_at,idempotency_key) VALUES(@id,@grant_id,@revoked_by,@reason,@created_at,@idempotency_key)').run(row);
  return row;
}

export function listEffectiveStaffPermissions(db, { principal, resourceType, resourceId, now = Date.now() }) {
  if (!validPrincipal(principal)) fail('Active staff identity required');
  if (!validScope(resourceType, resourceId)) fail('Invalid resource scope');
  const keys = db.prepare(`
    SELECT DISTINCT permission_key FROM staff_permission_grants g
    WHERE staff_user_id=? AND resource_type=? AND resource_id IN (?, '*')
      AND effect='allow' AND created_at<=? AND (expires_at IS NULL OR expires_at>?)
      AND NOT EXISTS (SELECT 1 FROM staff_permission_revocations r WHERE r.grant_id=g.id)
      AND NOT EXISTS (
        SELECT 1 FROM staff_permission_grants d
        WHERE d.staff_user_id=g.staff_user_id AND d.permission_key=g.permission_key
          AND d.resource_type=g.resource_type AND d.resource_id IN (?, '*') AND d.effect='deny'
          AND d.created_at<=? AND (d.expires_at IS NULL OR d.expires_at>?)
          AND NOT EXISTS (SELECT 1 FROM staff_permission_revocations dr WHERE dr.grant_id=d.id)
      )
  `).all(principal.id, resourceType, resourceId, now, now, resourceId, now, now);
  return keys.map(row => row.permission_key).sort();
}
