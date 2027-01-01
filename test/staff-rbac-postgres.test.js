import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

test('PostgreSQL staff RBAC: trusted identities, scoped grants, denial, expiry, delegation and immutable history', { skip: !process.env.TEST_DATABASE_URL }, async () => {
  const { Pool } = await import('pg');
  const schema = 'taskharbor_staff_rbac_' + randomUUID().replaceAll('-', '');
  const adminPool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });
  await adminPool.query('CREATE SCHEMA ' + schema);
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
  process.env.PGOPTIONS = '-c search_path=' + schema;
  const { pool } = await import('../postgres.js');
  const { postgresDb, postgresAtomic } = await import('../db-postgres.js');
  const { initializeSecurityAuditPostgres, verifySecurityAuditChainPostgres } = await import('../security-audit-postgres.js');
  const { initializeStaffAuthorizationPostgres, resolveStaffPrincipalPostgres,
    authorizeStaffPermissionPostgres, grantStaffPermissionPostgres,
    revokeStaffPermissionPostgres, listEffectiveStaffPermissionsPostgres
  } = await import('../staff-rbac-postgres.js');
  try {
    await pool.query(await (await import('node:fs/promises')).readFile(new URL('../neon-schema.sql', import.meta.url), 'utf8'));
    await initializeSecurityAuditPostgres(postgresDb);
    await initializeStaffAuthorizationPostgres(postgresDb);
    for (const [id,email] of [['owner','owner@test.local'],['head','head@test.local'],['specialist','specialist@test.local']]) {
      await postgresDb.run('INSERT INTO users(id,email,password_hash,role) VALUES(?,?,?,?)',id,email,'synthetic-test-hash','admin');
    }
    const now = 10000;
    for (const [id,tier,department] of [['owner','T0','governance'],['head','T2','support'],['specialist','T3','support']]) {
      await postgresDb.run('INSERT INTO staff_principals(user_id,authority_tier,department,status,created_at,updated_at) VALUES(?,?,?,\'active\',?,?)',id,tier,department,now,now);
    }
    await assert.rejects(resolveStaffPrincipalPostgres(postgresDb,'not-staff'),/Active staff identity/);
    await assert.rejects(authorizeStaffPermissionPostgres(postgresDb,{userId:'specialist',permissionKey:'support.tickets.view',resourceType:'ticket',resourceId:'t-1',now}),/Permission not granted/);

    const view = await postgresAtomic(tx => grantStaffPermissionPostgres(tx,{
      grantorUserId:'owner',staffUserId:'specialist',permissionKey:'support.tickets.view',
      resourceType:'ticket',resourceId:'t-1',reason:'Assigned ticket access',
      idempotencyKey:'grant-view-1',now
    }));
    assert.equal(await authorizeStaffPermissionPostgres(postgresDb,{userId:'specialist',permissionKey:'support.tickets.view',resourceType:'ticket',resourceId:'t-1',now:now+1}),true);
    const grantAudit=await postgresDb.get("SELECT reason,after_summary FROM security_audit_events WHERE action='staff.permission.granted' AND resource_id=?",view.id);
    assert.ok(grantAudit,'permission grant must be audited in the grant transaction');
    assert.equal(grantAudit.reason,'Authorized staff permission grant recorded');
    assert.equal(JSON.parse(grantAudit.after_summary).permission_key,'support.tickets.view');
    assert.equal(grantAudit.after_summary.includes('Assigned ticket access'),false,'free-text grant reason must not enter audit summary');
    await assert.rejects(authorizeStaffPermissionPostgres(postgresDb,{userId:'specialist',permissionKey:'support.tickets.view',resourceType:'ticket',resourceId:'t-2',now:now+1}),/Permission not granted/);

    await postgresAtomic(tx => grantStaffPermissionPostgres(tx,{
      grantorUserId:'owner',staffUserId:'specialist',permissionKey:'support.tickets.view',
      resourceType:'ticket',resourceId:'t-1',effect:'deny',reason:'Explicit restriction',
      idempotencyKey:'grant-deny-1',now:now+2
    }));
    await assert.rejects(authorizeStaffPermissionPostgres(postgresDb,{userId:'specialist',permissionKey:'support.tickets.view',resourceType:'ticket',resourceId:'t-1',now:now+3}),/explicitly denied/);
    assert.deepEqual(await listEffectiveStaffPermissionsPostgres(postgresDb,{userId:'specialist',resourceType:'ticket',resourceId:'t-1',now:now+3}),[]);

    await postgresAtomic(tx => grantStaffPermissionPostgres(tx,{
      grantorUserId:'owner',staffUserId:'head',permissionKey:'staff.permissions.grant',
      resourceType:'ticket',resourceId:'t-1',delegationCeiling:['support.tickets.reply'],
      reason:'Limited support delegation',idempotencyKey:'grant-delegate-1',expiresAt:now+1000,now
    }));
    const delegated = await postgresAtomic(tx => grantStaffPermissionPostgres(tx,{
      grantorUserId:'head',staffUserId:'specialist',permissionKey:'support.tickets.reply',
      resourceType:'ticket',resourceId:'t-1',reason:'Reply on assigned ticket',
      idempotencyKey:'grant-reply-1',expiresAt:now+500,now:now+10
    }));
    assert.equal(delegated.granted_by,'head');
    await assert.rejects(postgresAtomic(tx => grantStaffPermissionPostgres(tx,{
      grantorUserId:'head',staffUserId:'specialist',permissionKey:'finance.payouts.execute',
      resourceType:'ticket',resourceId:'t-1',reason:'Attempted escalation',
      idempotencyKey:'grant-escalation-1',expiresAt:now+500,now:now+10
    })),/outside the grantor delegation ceiling/);
    await assert.rejects(authorizeStaffPermissionPostgres(postgresDb,{
      userId:'specialist',permissionKey:'support.tickets.reply',resourceType:'ticket',resourceId:'t-1',now:now+600
    }),/Permission not granted/);
    await assert.rejects(authorizeStaffPermissionPostgres(postgresDb,{
      userId:'specialist',permissionKey:'support.tickets.reply',resourceType:'ticket',resourceId:'t-1',
      makerUserId:'specialist',requiresIndependentApproval:true,now:now+20
    }),/Independent approval required/);

    await assert.rejects(postgresAtomic(tx => grantStaffPermissionPostgres(tx,{
      grantorUserId:'owner',staffUserId:'owner',permissionKey:'finance.refunds.approve',
      resourceType:'campaign',resourceId:'c-1',reason:'Self grant',idempotencyKey:'self-grant',now
    })),/Self-grant/);

    const revoked = await postgresAtomic(tx => revokeStaffPermissionPostgres(tx,{
      principalUserId:'owner',grantId:view.id,reason:'Ticket reassigned',
      idempotencyKey:'revoke-view-1',now:now+30
    }));
    const repeated = await postgresAtomic(tx => revokeStaffPermissionPostgres(tx,{
      principalUserId:'owner',grantId:view.id,reason:'Ticket reassigned',
      idempotencyKey:'revoke-view-1',now:now+31
    }));
    assert.equal(repeated.id,revoked.id);
    const revokeAudit=await postgresDb.get("SELECT action,reason,after_summary FROM security_audit_events WHERE action='staff.permission.revoked' AND resource_id=?",view.id);
    assert.ok(revokeAudit,'permission revocation must be audited');
    assert.equal(revokeAudit.reason,'Authorized staff permission revocation recorded');
    assert.equal(JSON.parse(revokeAudit.after_summary).revoked,true);
    assert.equal((await verifySecurityAuditChainPostgres(postgresDb)).valid,true,'staff grant and revocation events must preserve the audit hash chain');
    await assert.rejects(authorizeStaffPermissionPostgres(postgresDb,{
      userId:'specialist',permissionKey:'support.tickets.view',resourceType:'ticket',resourceId:'t-1',now:now+40
    }),/explicitly denied/);
    await assert.rejects(pool.query("UPDATE staff_permission_grants SET reason='tamper' WHERE id=$1",[view.id]),/immutable/);
    await assert.rejects(pool.query('DELETE FROM staff_permission_revocations WHERE id=$1',[revoked.id]),/immutable/);
    assert.ok(await postgresDb.get('SELECT user_id FROM staff_principals WHERE user_id=?','owner'));
  } finally {
    await pool.end();
    await adminPool.query('DROP SCHEMA ' + schema + ' CASCADE');
    await adminPool.end();
  }
});
