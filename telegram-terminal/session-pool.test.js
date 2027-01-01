// This File is under use
import test from 'node:test';
import assert from 'node:assert/strict';
import { TelegramTestSessionPool } from './session-pool.js';

test('terminal is disabled unless explicitly enabled for testing', () => {
  assert.throws(() => new TelegramTestSessionPool(), /disabled/);
  assert.doesNotThrow(() => new TelegramTestSessionPool({ enabled: true }));
});

test('allocates one account per task and prevents cross-worker access', () => {
  const pool = new TelegramTestSessionPool({ enabled: true });
  pool.addAccount({ accountId: 'test-account-1', label: 'Test account 1' });
  pool.addAccount({ accountId: 'test-account-2', label: 'Test account 2' });

  const first = pool.allocate({ taskId: 'test-task-1', workerId: 'worker-1', taskPhase: 'testing' });
  const second = pool.allocate({ taskId: 'test-task-2', workerId: 'worker-2', taskPhase: 'testing' });

  assert.equal(first.accountId, 'test-account-1');
  assert.equal(second.accountId, 'test-account-2');
  assert.equal(pool.getAssignment('test-task-1', 'worker-2'), null);
  assert.equal(pool.getAssignment('test-task-1', 'worker-1').accountId, first.accountId);
  assert.throws(
    () => pool.allocate({ taskId: 'test-task-1', workerId: 'worker-2', taskPhase: 'testing' }),
    /already has/
  );
  assert.throws(
    () => pool.allocate({ taskId: 'test-task-3', workerId: 'worker-3', taskPhase: 'testing' }),
    /No available/
  );
});

test('releases only the matching task and worker and handles disconnects', () => {
  const pool = new TelegramTestSessionPool({ enabled: true });
  pool.addAccount({ accountId: 'test-account-1', label: 'Test account 1' });
  pool.allocate({ taskId: 'test-task-1', workerId: 'worker-1', taskPhase: 'testing' });

  assert.throws(
    () => pool.release({ taskId: 'test-task-1', workerId: 'worker-2', taskPhase: 'testing' }),
    /Only the assigned worker/
  );
  pool.markDisconnected('test-account-1');
  assert.equal(pool.getAssignment('test-task-1', 'worker-1').status, 'disconnected');
  assert.throws(
    () => pool.allocate({ taskId: 'test-task-2', workerId: 'worker-2', taskPhase: 'testing' }),
    /No available/
  );
  pool.release({ taskId: 'test-task-1', workerId: 'worker-1', taskPhase: 'testing' });
  assert.equal(pool.listAccounts()[0].status, 'offline');
});

test('reconnect touch requires the exact task and worker assignment', () => {
  let now = 100;
  const pool = new TelegramTestSessionPool({ enabled: true, clock: () => now });
  pool.addAccount({ accountId: 'test-account-1', label: 'Test account 1' });
  pool.allocate({ taskId: 'test-task-1', workerId: 'worker-1', taskPhase: 'testing' });
  now = 200;
  assert.equal(pool.touch({ taskId: 'test-task-1', workerId: 'worker-1', taskPhase: 'testing' }).lastSeenAt, 200);
  assert.throws(
    () => pool.touch({ taskId: 'test-task-1', workerId: 'worker-2', taskPhase: 'testing' }),
    /not assigned/
  );
});


test('rejects non-testing tasks before consuming an account', () => {
  const pool = new TelegramTestSessionPool({ enabled: true });
  pool.addAccount({ accountId: 'test-account-1', label: 'Test account 1' });
  assert.throws(
    () => pool.allocate({ taskId: 'live-task', workerId: 'worker-1', taskPhase: 'live' }),
    /testing-phase tasks/
  );
  assert.equal(pool.listAccounts()[0].status, 'available');
});
