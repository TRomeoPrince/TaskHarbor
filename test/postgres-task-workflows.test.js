import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('PostgreSQL: credential collection is disabled and task access remains scoped', { skip: !process.env.TEST_DATABASE_URL }, async () => {
  const { Pool } = await import('pg');
  const schema = 'taskharbor_workflows_' + crypto.randomUUID().replaceAll('-', '');
  const adminPool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });
  await adminPool.query('CREATE SCHEMA ' + schema);
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
  process.env.PGOPTIONS = '-c search_path=' + schema;
  process.env.NO_LISTEN = '1';
  process.env.ADMIN_PASSWORD = 'TestingOnlyAdminPassword123';
  const { pool } = await import('../postgres.js');
  let server;
  try {
    assert.equal((await pool.query('SELECT current_schema() name')).rows[0].name, schema);
    await pool.query(await readFile(new URL('../neon-schema.sql', import.meta.url), 'utf8'));
    const service = await import('../server-postgres.js');
    server = service.server;
    const db = service.db;
    await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
    const base = 'http://127.0.0.1:' + server.address().port;
    process.env.PUBLIC_ORIGIN = base;
    process.env.PUBLIC_ORIGIN_ALIASES = 'https://taskharbor.cc.cd,https://www.taskharbor.cc.cd';
    async function post(path, data, cookie = '') {
      const response = await fetch(base + '/api/' + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie, Origin: base },
        body: JSON.stringify(data)
      });
      return { status: response.status, data: await response.json(), cookie: response.headers.get('set-cookie')?.split(';')[0] };
    }
    async function state(cookie) {
      const response = await fetch(base + '/api/state', { headers: { Cookie: cookie } });
      const data = await response.json();
      assert.equal(response.status, 200, JSON.stringify(data));
      return data;
    }
    const admin = await post('login', { email: 'admin@local.test', password: 'TestingOnlyAdminPassword123' });
    assert.equal(admin.status, 200, JSON.stringify(admin.data));
    const worker = await post('register', { email: 'worker@test.local', password: 'WorkerPassword123' });
    assert.equal(worker.status, 200, JSON.stringify(worker.data));

    const quick = await post('quick-task', { onDemand: '1', workMinutes: '60' }, admin.cookie);
    assert.equal(quick.status, 400);
    assert.match(quick.data.error, /credential-collection tasks are disabled/i);
    const supplied = await post('supply-gmail-details', {
      taskId: 'nonexistent', firstName: 'Example', email: 'example@gmail.com', password: 'SyntheticOnlyPassword'
    }, admin.cookie);
    assert.equal(supplied.status, 400);
    assert.match(supplied.data.error, /credential-collection tasks are disabled/i);

    const created = await post('tasks', {
      title: 'Legacy redaction test', description: 'Existing data redaction check', rewardAmount: '0.12'
    }, admin.cookie);
    assert.equal(created.status, 200, JSON.stringify(created.data));
    const task = await db.get("SELECT id FROM tasks WHERE title='Legacy redaction test'");
    await db.run('UPDATE task_details SET fields=? WHERE task_id=?', JSON.stringify([
      { label: 'Reference', value: 'ordinary-reference', copy: true },
      { label: 'Supplied password', value: 'synthetic-legacy-secret', copy: true },
      { label: 'Recovery code', value: 'synthetic-recovery-code', copy: true }
    ]), task.id);
    assert.equal((await post('claim', { taskId: task.id }, worker.cookie)).status, 200);

    for (const cookie of [admin.cookie, worker.cookie]) {
      const view = (await state(cookie)).tasks.find(item => item.id === task.id);
      assert.equal(view.fields[0].value, 'ordinary-reference');
      assert.match(view.fields[1].value, /REDACTED/);
      assert.match(view.fields[2].value, /REDACTED/);
      assert.equal(view.fields[1].copy, false);
      assert.equal(view.fields[2].copy, false);
    }

    const rejected = await post('tasks', {
      title: 'Rejected secret field', description: 'Must not persist', rewardAmount: '0.12',
      fields: [{ label: 'Password', value: 'synthetic-new-secret', copy: true }]
    }, admin.cookie);
    assert.equal(rejected.status, 400);
    assert.equal(await db.get("SELECT id FROM tasks WHERE title='Rejected secret field'"), undefined);

    const next = await post('tasks', {
      title: 'Another task', description: 'Other work', reward: 200, policy: { claimMinutes: 2 }
    }, admin.cookie);
    assert.equal(next.status, 200, JSON.stringify(next.data));
    const another = (await state(worker.cookie)).tasks.find(item => item.title === 'Another task');
    assert.ok(another);
    assert.equal((await post('claim', { taskId: another.id }, worker.cookie)).status, 200);

    const longProject = await post('tasks', {
      title: 'Long project', description: 'Project deadline controls', reward: 700,
      policy: { claimMinutes: null, deadlineAt: new Date(Date.now() + 12 * 86400000).toISOString(), publicDescription: true }
    }, admin.cookie);
    assert.equal(longProject.status, 200, JSON.stringify(longProject.data));
    const long = (await state(worker.cookie)).tasks.find(item => item.title === 'Long project');
    assert.match(long.description, /Project deadline controls/);
    assert.equal((await post('claim', { taskId: long.id }, worker.cookie)).status, 200);
    assert.equal(await db.get('SELECT expires FROM leases WHERE task_id=?', long.id), undefined);
  } finally {
    if (server?.listening) { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
    await pool.end();
    await adminPool.query('DROP SCHEMA ' + schema + ' CASCADE');
    await adminPool.end();
  }
});
