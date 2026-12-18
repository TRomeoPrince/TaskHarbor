// This File is under use
/**
 * Test-only account/session allocator for the TaskHarbor Telegram terminal.
 *
 * This module deliberately contains no Telegram transport and never accepts
 * Telegram credentials. A production MTProto adapter must be added separately
 * after Telegram policy review, encrypted durable session storage, and
 * multi-instance locking are approved.
 */
export class TelegramTestSessionPool {
  constructor({ enabled = false, clock = () => Date.now() } = {}) {
    if (enabled !== true) {
      throw new Error('Telegram test terminal is disabled');
    }
    this.clock = clock;
    this.accounts = new Map();
    this.assignments = new Map();
  }

  addAccount({ accountId, label }) {
    if (typeof accountId !== 'string' || !accountId.trim() ||
        typeof label !== 'string' || !label.trim()) {
      throw new Error('A test account ID and label are required');
    }
    if (this.accounts.has(accountId)) throw new Error('Account already exists');
    const account = {
      accountId,
      label,
      status: 'available',
      connected: true,
      assignedTaskId: null,
      assignedWorkerId: null,
      assignedAt: null,
      lastSeenAt: this.clock()
    };
    this.accounts.set(accountId, account);
    return this.#copy(account);
  }

  listAccounts() {
    return [...this.accounts.values()].map(account => this.#copy(account));
  }

  allocate({ taskId, workerId, taskPhase }) {
    if (taskPhase !== 'testing') {
      throw new Error('Telegram test accounts are available only to testing-phase tasks');
    }
    if (typeof taskId !== 'string' || !taskId.trim() ||
        typeof workerId !== 'string' || !workerId.trim()) {
      throw new Error('A test task and authenticated worker are required');
    }
    if (this.assignments.has(taskId)) {
      const current = this.assignments.get(taskId);
      if (current.workerId === workerId) return this.#copy(this.accounts.get(current.accountId));
      throw new Error('Task already has an assigned Telegram session');
    }
    const account = [...this.accounts.values()].find(item =>
      item.status === 'available' && item.connected
    );
    if (!account) throw new Error('No available Telegram test accounts');
    account.status = 'assigned';
    account.assignedTaskId = taskId;
    account.assignedWorkerId = workerId;
    account.assignedAt = this.clock();
    account.lastSeenAt = this.clock();
    this.assignments.set(taskId, { accountId: account.accountId, workerId, taskPhase });
    return this.#copy(account);
  }

  getAssignment(taskId, workerId) {
    const assignment = this.assignments.get(taskId);
    if (!assignment || assignment.workerId !== workerId) return null;
    const account = this.accounts.get(assignment.accountId);
    return account ? this.#copy(account) : null;
  }

  touch({ taskId, workerId }) {
    const account = this.getAssignment(taskId, workerId);
    if (!account) throw new Error('Telegram session not assigned to this worker and task');
    const stored = this.accounts.get(account.accountId);
    stored.lastSeenAt = this.clock();
    stored.connected = true;
    stored.status = 'assigned';
    return this.#copy(stored);
  }

  markDisconnected(accountId) {
    const account = this.accounts.get(accountId);
    if (!account) throw new Error('Unknown Telegram test account');
    account.connected = false;
    account.status = account.assignedTaskId ? 'disconnected' : 'offline';
    return this.#copy(account);
  }

  release({ taskId, workerId }) {
    const assignment = this.assignments.get(taskId);
    if (!assignment || assignment.workerId !== workerId) {
      throw new Error('Only the assigned worker can release this task session');
    }
    const account = this.accounts.get(assignment.accountId);
    this.assignments.delete(taskId);
    account.status = account.connected ? 'available' : 'offline';
    account.assignedTaskId = null;
    account.assignedWorkerId = null;
    account.assignedAt = null;
    return this.#copy(account);
  }

  #copy(account) {
    return Object.freeze({ ...account });
  }
}
