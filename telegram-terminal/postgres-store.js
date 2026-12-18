import { randomUUID } from 'node:crypto';

const fail = (message, status = 400) => {
  throw Object.assign(new Error(message), { status });
};
const id = value => typeof value === 'string' && value.trim() && value.length <= 90;

export async function telegramTestRoute(db, atomic, user, path, body, method, searchParams = new URLSearchParams()) {
  const admin = user?.role === 'admin';
  const worker = user?.role === 'worker';

  if (path === '/api/telegram-test/accounts') {
    if (!admin) fail('Admin access required', 403);
    if (method === 'GET') {
      const accounts = await db.all(
        'SELECT a.id,a.label,a.status,a.created_at, x.task_id AS active_task_id, x.worker_id AS active_worker_id ' +
        'FROM telegram_test_accounts a LEFT JOIN telegram_test_assignments x ' +
        'ON x.account_id=a.id AND x.released_at IS NULL ORDER BY a.created_at DESC'
      );
      return { accounts };
    }
    if (method !== 'POST') fail('Method not allowed', 405);
    const label = typeof body?.label === 'string' ? body.label.trim() : '';
    if (!label || label.length > 80) fail('Account label must be 1–80 characters');
    const accountId = randomUUID();
    await db.run(
      'INSERT INTO telegram_test_accounts(id,label,created_by) VALUES(?,?,?)',
      accountId, label, user.id
    );
    return { ok: true, account: { id: accountId, label, status: 'active' } };
  }

  if (path === '/api/telegram-test/tasks/enable') {
    if (!admin) fail('Admin access required', 403);
    if (method !== 'POST') fail('Method not allowed', 405);
    if (!id(body?.taskId)) fail('Invalid task reference');
    const task = await db.get('SELECT id,status FROM tasks WHERE id=?', body.taskId);
    if (!task) fail('Task not found', 404);
    if (task.status !== 'available') fail('Only an available task can be designated as a testing task', 409);
    await db.run(
      'INSERT INTO telegram_test_tasks(task_id,enabled_by) VALUES(?,?) ON CONFLICT(task_id) DO NOTHING',
      body.taskId, user.id
    );
    return { ok: true, taskId: body.taskId, testingOnly: true };
  }

  if (path === '/api/telegram-test/allocate') {
    if (!worker) fail('Worker access required', 403);
    if (method !== 'POST') fail('Method not allowed', 405);
    if (!id(body?.taskId)) fail('Invalid task reference');
    return atomic(async tx => {
      const task = await tx.get(
        'SELECT id,status,worker_id FROM tasks WHERE id=? FOR UPDATE',
        body.taskId
      );
      if (!task) fail('Task not found', 404);
      if (task.status !== 'claimed' || task.worker_id !== user.id) {
        fail('The task must be claimed by your account before a test session can be assigned', 403);
      }
      const enabled = await tx.get(
        'SELECT task_id FROM telegram_test_tasks WHERE task_id=?',
        body.taskId
      );
      if (!enabled) fail('Telegram accounts are restricted to explicitly enabled testing tasks', 403);

      const current = await tx.get(
        'SELECT a.id,a.label FROM telegram_test_assignments x ' +
        'JOIN telegram_test_accounts a ON a.id=x.account_id ' +
        'WHERE x.task_id=? AND x.worker_id=? AND x.released_at IS NULL',
        body.taskId, user.id
      );
      if (current) return { assignment: { taskId: body.taskId, accountId: current.id, label: current.label } };

      const account = await tx.get(
        'SELECT a.id,a.label FROM telegram_test_accounts a ' +
        'WHERE a.status=\'active\' AND NOT EXISTS (' +
        'SELECT 1 FROM telegram_test_assignments x WHERE x.account_id=a.id AND x.released_at IS NULL) ' +
        'ORDER BY a.created_at FOR UPDATE SKIP LOCKED LIMIT 1'
      );
      if (!account) fail('No available Telegram test accounts', 409);
      await tx.run(
        'INSERT INTO telegram_test_assignments(id,task_id,account_id,worker_id) VALUES(?,?,?,?)',
        randomUUID(), body.taskId, account.id, user.id
      );
      return { assignment: { taskId: body.taskId, accountId: account.id, label: account.label } };
    });
  }

  if (path === '/api/telegram-test/assignment') {
    if (!worker && !admin) fail('Please log in', 401);
    if (method !== 'GET') fail('Method not allowed', 405);
    const taskId = searchParams.get('taskId');
    if (!id(taskId)) fail('Invalid task reference');
    const assignment = await db.get(
      'SELECT x.task_id,a.id AS account_id,a.label,x.worker_id,x.assigned_at ' +
      'FROM telegram_test_assignments x JOIN telegram_test_accounts a ON a.id=x.account_id ' +
      'WHERE x.task_id=? AND x.released_at IS NULL',
      taskId
    );
    if (!assignment || (!admin && assignment.worker_id !== user.id)) return { assignment: null };
    return { assignment: { taskId: assignment.task_id, accountId: assignment.account_id, label: assignment.label, assignedAt: assignment.assigned_at } };
  }

  if (path === '/api/telegram-test/release') {
    if (!worker && !admin) fail('Please log in', 401);
    if (method !== 'POST') fail('Method not allowed', 405);
    if (!id(body?.taskId)) fail('Invalid task reference');
    const released = await db.run(
      'UPDATE telegram_test_assignments SET released_at=NOW() ' +
      'WHERE task_id=? AND released_at IS NULL AND (?=TRUE OR worker_id=?)',
      body.taskId, admin, user.id
    );
    if (!released.changes) fail('No releasable test assignment belongs to this account', 404);
    return { ok: true };
  }

  return null;
}
