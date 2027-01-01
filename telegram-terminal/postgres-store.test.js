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


import { telegramTestRoute } from './postgres-store.js';

function fakeAtomic({ task = { id: 'task-1', status: 'claimed', worker_id: 'worker-1' }, enabled = { task_id: 'task-1' }, current = null, account = { id: 'account-1', label: 'Lab account A' } } = {}) {
  const writes = [];
  const atomic = fn => fn({
    get: async sql => {
      if (sql.includes('FROM tasks')) return task;
      if (sql.includes('telegram_test_tasks')) return enabled;
      if (sql.includes('FROM telegram_test_accounts')) return account;
      if (sql.includes('JOIN telegram_test_accounts a')) return current;
      return null;
    },
    run: async (sql, ...params) => { writes.push({ sql, params }); return { changes: 1 }; }
  });
  return { atomic, writes };
}

test('worker allocation requires the authenticated worker to own a claimed task', async () => {
  const { atomic } = fakeAtomic({ task: { id: 'task-1', status: 'claimed', worker_id: 'someone-else' } });
  await assert.rejects(
    telegramTestRoute({}, atomic, { id: 'worker-1', role: 'worker' }, '/api/telegram-test/allocate', { taskId: 'task-1' }, 'POST'),
    /claimed by your account/
  );
});

test('worker allocation rejects ordinary tasks without the explicit testing marker', async () => {
  const { atomic } = fakeAtomic({ enabled: null });
  await assert.rejects(
    telegramTestRoute({}, atomic, { id: 'worker-1', role: 'worker' }, '/api/telegram-test/allocate', { taskId: 'task-1' }, 'POST'),
    /explicitly enabled testing tasks/
  );
});

test('eligible testing task receives a sanitized exclusive account assignment', async () => {
  const { atomic, writes } = fakeAtomic();
  const result = await telegramTestRoute({}, atomic, { id: 'worker-1', role: 'worker' }, '/api/telegram-test/allocate', { taskId: 'task-1' }, 'POST');
  assert.deepEqual(result.assignment, { taskId: 'task-1', accountId: 'account-1', label: 'Lab account A' });
  assert.equal(writes.length, 1);
  assert.match(writes[0].sql, /INSERT INTO telegram_test_assignments/);
  assert.doesNotMatch(JSON.stringify(result), /session|password|phone/i);
});

test('worker cannot read another worker\'s active assignment', async () => {
  const db = {
    get: async () => ({ task_id: 'task-1', account_id: 'account-1', label: 'Lab account A', worker_id: 'worker-2' })
  };
  const result = await telegramTestRoute(db, async fn => fn(db), { id: 'worker-1', role: 'worker' }, '/api/telegram-test/assignment', {}, 'GET', new URLSearchParams('taskId=task-1'));
  assert.deepEqual(result, { assignment: null });
});
