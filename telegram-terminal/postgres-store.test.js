import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const schema = await readFile(new URL('../telegram-test-schema.sql', import.meta.url), 'utf8');

test('Telegram test schema stores account metadata only, not credentials or sessions', () => {
  assert.match(schema, /CREATE TABLE IF NOT EXISTS telegram_test_accounts/);
  assert.doesNotMatch(schema, /session_string|phone_code|password|api_hash|api_id/i);
});

test('only explicitly marked test tasks can have assignments', () => {
  assert.match(schema, /CREATE TABLE IF NOT EXISTS telegram_test_tasks/);
  assert.match(schema, /telegram_test_one_active_task/);
  assert.match(schema, /telegram_test_one_active_account/);
});

test('active assignment uniqueness is enforced by PostgreSQL partial indexes', () => {
  assert.match(schema, /ON telegram_test_assignments\(task_id\) WHERE released_at IS NULL/);
  assert.match(schema, /ON telegram_test_assignments\(account_id\) WHERE released_at IS NULL/);
});

test('account and assignment records are linked to existing TaskHarbor identities', () => {
  assert.match(schema, /created_by TEXT NOT NULL REFERENCES users\(id\)/);
  assert.match(schema, /task_id TEXT NOT NULL REFERENCES tasks\(id\)/);
  assert.match(schema, /worker_id TEXT NOT NULL REFERENCES users\(id\)/);
});
