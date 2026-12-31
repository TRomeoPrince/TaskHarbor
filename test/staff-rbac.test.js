import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import {
  initializeStaffAuthorization, grantStaffPermission, authorizeStaffPermission,
  revokeStaffPermission, listEffectiveStaffPermissions
} from '../staff-rbac.js';

const root = { id: 'owner-1', principalType: 'staff', status: 'active', authorityTier: 'T0' };
const staff = id => ({ id, principalType: 'staff', status: 'active', authorityTier: 'T3' });
const setup = () => { const db = new DatabaseSync(':memory:'); initializeStaffAuthorization(db); return db; };
const grant = (db, staffUserId, permissionKey, extra = {}) => grantStaffPermission(db, {
  grantor: root, staffUserId, permissionKey, resourceType: 'campaign', resourceId: 'camp-1',
  reason: 'Assigned for scoped work', idempotencyKey: crypto.randomUUID(), ...extra
});

test('authorization denies by default and rejects non-staff/inactive identities', () => {
  const db = setup();
  assert.throws(() => authorizeStaffPermission(db, { principal: staff('s1'), permissionKey: 'finance.withdrawals.view', resourceType: 'campaign', resourceId: 'camp-1' }), /not granted/);
  assert.throws(() => authorizeStaffPermission(db, { principal: { ...staff('s1'), principalType: 'worker' }, permissionKey: 'finance.withdrawals.view', resourceType: 'campaign', resourceId: 'camp-1' }), /Active staff identity/);
  assert.throws(() => authorizeStaffPermission(db, { principal: { ...staff('s1'), status: 'suspended' }, permissionKey: 'finance.withdrawals.view', resourceType: 'campaign', resourceId: 'camp-1' }), /Active staff identity/);
});

test('exact resource grants authorize only their own resource', () => {
  const db = setup(); grant(db, 's1', 'tasks.campaign.view');
  assert.equal(authorizeStaffPermission(db, { principal: staff('s1'), permissionKey: 'tasks.campaign.view', resourceType: 'campaign', resourceId: 'camp-1' }), true);
  assert.throws(() => authorizeStaffPermission(db, { principal: staff('s1'), permissionKey: 'tasks.campaign.view', resourceType: 'campaign', resourceId: 'camp-2' }), /not granted/);
});

test('explicit deny overrides an allow grant', () => {
  const db = setup(); grant(db, 's1', 'finance.withdrawals.view');
  grant(db, 's1', 'finance.withdrawals.view', { effect: 'deny' });
  assert.throws(() => authorizeStaffPermission(db, { principal: staff('s1'), permissionKey: 'finance.withdrawals.view', resourceType: 'campaign', resourceId: 'camp-1' }), /explicitly denied/);
});

test('expired and revoked grants no longer authorize', () => {
  const db = setup();
  const row = grant(db, 's1', 'support.tickets.view', { expiresAt: 2000, now: 1000 });
  assert.equal(authorizeStaffPermission(db, { principal: staff('s1'), permissionKey: 'support.tickets.view', resourceType: 'campaign', resourceId: 'camp-1', now: 1500 }), true);
  assert.throws(() => authorizeStaffPermission(db, { principal: staff('s1'), permissionKey: 'support.tickets.view', resourceType: 'campaign', resourceId: 'camp-1', now: 2000 }), /not granted/);
  revokeStaffPermission(db, { principal: root, grantId: row.id, reason: 'Role change', idempotencyKey: 'revoke-1', now: 1600 });
  assert.throws(() => authorizeStaffPermission(db, { principal: staff('s1'), permissionKey: 'support.tickets.view', resourceType: 'campaign', resourceId: 'camp-1', now: 1700 }), /not granted/);
});

test('delegated grant cannot exceed its explicit permission ceiling or expiry', () => {
  const db = setup();
  grant(db, 'head-1', 'staff.permissions.grant', { delegationCeiling: ['support.tickets.view'], expiresAt: 5000, now: 1000 });
  const head = staff('head-1');
  assert.throws(() => grantStaffPermission(db, { grantor: head, staffUserId: 's2', permissionKey: 'finance.payouts.execute', resourceType: 'campaign', resourceId: 'camp-1', reason: 'Attempted escalation', idempotencyKey: 'bad-1', expiresAt: 4000, now: 1100 }), /outside the grantor delegation ceiling/);
  assert.throws(() => grantStaffPermission(db, { grantor: head, staffUserId: 's2', permissionKey: 'support.tickets.view', resourceType: 'campaign', resourceId: 'camp-1', reason: 'Too long', idempotencyKey: 'bad-2', expiresAt: 6000, now: 1100 }), /within grantor authority/);
  const delegated = grantStaffPermission(db, { grantor: head, staffUserId: 's2', permissionKey: 'support.tickets.view', resourceType: 'campaign', resourceId: 'camp-1', reason: 'Scoped delegation', idempotencyKey: 'ok-1', expiresAt: 4000, now: 1100 });
  assert.equal(delegated.granted_by, 'head-1');
});

test('self-grants and maker-checker self-approval are rejected', () => {
  const db = setup();
  assert.throws(() => grant(db, 'owner-1', 'finance.refunds.approve'), /Self-grant/);
  grant(db, 's1', 'finance.refunds.approve');
  assert.throws(() => authorizeStaffPermission(db, { principal: staff('s1'), permissionKey: 'finance.refunds.approve', resourceType: 'campaign', resourceId: 'camp-1', makerId: 's1', requiresIndependentApproval: true }), /Independent approval/);
});

test('grant and revocation records are immutable and revocation is idempotent', () => {
  const db = setup(); const row = grant(db, 's1', 'audit.events.view');
  assert.throws(() => db.prepare('UPDATE staff_permission_grants SET reason=? WHERE id=?').run('tamper', row.id), /immutable/);
  const revoked = revokeStaffPermission(db, { principal: root, grantId: row.id, reason: 'Access ended', idempotencyKey: 'rev-2' });
  assert.equal(revokeStaffPermission(db, { principal: root, grantId: row.id, reason: 'Access ended', idempotencyKey: 'rev-2' }).id, revoked.id);
  assert.throws(() => db.prepare('DELETE FROM staff_permission_revocations WHERE id=?').run(revoked.id), /immutable/);
});

test('idempotency key cannot be reused for a different grant', () => {
  const db = setup();
  grantStaffPermission(db, { grantor: root, staffUserId: 's1', permissionKey: 'audit.events.view', resourceType: 'case', resourceId: 'case-1', reason: 'Audit', idempotencyKey: 'same' });
  assert.throws(() => grantStaffPermission(db, { grantor: root, staffUserId: 's1', permissionKey: 'audit.events.view', resourceType: 'case', resourceId: 'case-2', reason: 'Audit', idempotencyKey: 'same' }), /different grant/);
});

test('effective permission listing omits explicitly denied permissions', () => {
  const db = setup(); grant(db, 's1', 'support.tickets.view');
  grant(db, 's1', 'support.tickets.reply');
  grant(db, 's1', 'support.tickets.reply', { effect: 'deny' });
  assert.deepEqual(listEffectiveStaffPermissions(db, { principal: staff('s1'), resourceType: 'campaign', resourceId: 'camp-1' }), ['support.tickets.view']);
});
