import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import pg from 'pg';

const { Client } = pg;
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is required for the PostgreSQL integration test');

const schemaName = `telegram_ci_${randomUUID().replaceAll('-', '')}`;
const client = new Client({ connectionString });

try {
  await client.connect();
  await client.query(`CREATE SCHEMA "${schemaName}"`);
  await client.query(`SET search_path TO "${schemaName}"`);

  // Minimal parent tables matching the production foreign-key contract.
  await client.query(`
    CREATE TABLE users (id TEXT PRIMARY KEY);
    CREATE TABLE tasks (id TEXT PRIMARY KEY);
  `);

  const migration = await readFile(new URL('../telegram-test-schema.sql', import.meta.url), 'utf8');
  await client.query(migration);

  await client.query("INSERT INTO users(id) VALUES ('admin-1'), ('worker-1'), ('worker-2')");
  await client.query("INSERT INTO tasks(id) VALUES ('task-1'), ('task-2')");
  await client.query("INSERT INTO telegram_test_accounts(id,label,created_by) VALUES ('account-1','CI account','admin-1')");
  await client.query("INSERT INTO telegram_test_tasks(task_id,enabled_by) VALUES ('task-1','admin-1'), ('task-2','admin-1')");
  await client.query("INSERT INTO telegram_test_assignments(id,task_id,account_id,worker_id) VALUES ('assignment-1','task-1','account-1','worker-1')");

  // A task cannot hold two active accounts.
  await assert.rejects(
    client.query("INSERT INTO telegram_test_accounts(id,label,created_by) VALUES ('account-2','Second CI account','admin-1'); INSERT INTO telegram_test_assignments(id,task_id,account_id,worker_id) VALUES ('assignment-2','task-1','account-2','worker-2')"),
    error => error.code === '23505'
  );

  // An account cannot be active on two tasks at once.
  await assert.rejects(
    client.query("INSERT INTO telegram_test_assignments(id,task_id,account_id,worker_id) VALUES ('assignment-3','task-2','account-1','worker-2')"),
    error => error.code === '23505'
  );

  // Releasing an assignment makes the account reusable and preserves history.
  await client.query("UPDATE telegram_test_assignments SET released_at=NOW() WHERE id='assignment-1'");
  await client.query("INSERT INTO telegram_test_assignments(id,task_id,account_id,worker_id) VALUES ('assignment-4','task-2','account-1','worker-2')");
  const rows = await client.query('SELECT count(*)::int AS total FROM telegram_test_assignments');
  assert.equal(rows.rows[0].total, 2);

  const indexes = await client.query(
    "SELECT indexname FROM pg_indexes WHERE schemaname=$1 AND tablename='telegram_test_assignments'",
    [schemaName]
  );
  assert.ok(indexes.rows.some(row => row.indexname === 'telegram_test_one_active_task'));
  assert.ok(indexes.rows.some(row => row.indexname === 'telegram_test_one_active_account'));

  console.log('PostgreSQL Telegram integration passed: migration, foreign keys, active-task uniqueness, active-account uniqueness, release and reassignment.');
} finally {
  if (client) {
    try {
      await client.query('RESET search_path');
      await client.query(`DROP SCHEMA IF EXISTS "${schemaName}" CASCADE`);
    } catch {}
    await client.end();
  }
}
