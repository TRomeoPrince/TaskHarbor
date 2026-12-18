import test from 'node:test';
import assert from 'node:assert/strict';

test('PostgreSQL security audit: append-only hash chain, safe summaries and concurrent appends', { skip: !process.env.TEST_DATABASE_URL }, async () => {
  const { Pool } = await import('pg');
  const schema = 'taskharbor_audit_' + crypto.randomUUID().replaceAll('-', '');
  const adminPool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });
  await adminPool.query('CREATE SCHEMA ' + schema);
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
  process.env.PGOPTIONS = '-c search_path=' + schema;
  const { pool } = await import('../postgres.js');
  const { postgresDb, postgresAtomic } = await import('../db-postgres.js');
  const {
    initializeSecurityAuditPostgres, appendSecurityAuditEventPostgres, verifySecurityAuditChainPostgres
  } = await import('../security-audit-postgres.js');
  try {
    assert.equal((await pool.query('SELECT current_schema() AS name')).rows[0].name, schema);
    await initializeSecurityAuditPostgres(postgresDb);
    const make = (index, tx) => appendSecurityAuditEventPostgres(tx, {
      actorId: 'staff-1', actorRole: 'T2', action: 'campaign.review',
      resourceType: 'campaign', resourceId: 'campaign-' + index,
      requestId: 'request-' + index, reason: 'Reviewed with supporting evidence',
      outcome: 'completed', beforeSummary: { status: 'pending' },
      afterSummary: { status: 'reviewed', version: index }
    });
    const first = await postgresAtomic(tx => make(1, tx));
    assert.equal(first.sequence, 1);
    await assert.rejects(postgresAtomic(tx => appendSecurityAuditEventPostgres(tx, {
      actorId: 'staff-1', actorRole: 'T2', action: 'support.case.read',
      resourceType: 'case', resourceId: 'case-1', requestId: 'req-secret',
      reason: 'Sensitive summary must be rejected', outcome: 'allowed',
      afterSummary: { access_token: 'must-not-be-stored' }
    })), /Sensitive field/);
    const concurrent = await Promise.all([2, 3, 4].map(index => postgresAtomic(tx => make(index, tx))));
    assert.equal(new Set(concurrent.map(event => event.sequence)).size, 3);
    const verified = await verifySecurityAuditChainPostgres(postgresDb);
    assert.equal(verified.valid, true);
    assert.equal(verified.eventsChecked, 4);
    assert.ok(verified.headHash);
    await assert.rejects(pool.query("UPDATE security_audit_events SET reason='tampered' WHERE sequence=1"), /immutable/);
    await assert.rejects(pool.query('DELETE FROM security_audit_events WHERE sequence=1'), /immutable/);
    assert.equal((await verifySecurityAuditChainPostgres(postgresDb)).valid, true);
  } finally {
    await pool.end();
    await adminPool.query('DROP SCHEMA ' + schema + ' CASCADE');
    await adminPool.end();
  }
});
