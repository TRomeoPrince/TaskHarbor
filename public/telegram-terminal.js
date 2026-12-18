(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const request = async (path, options = {}) => {
    const response = await fetch(path, {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Request failed (' + response.status + ')');
    return data;
  };
  const status = (id, message) => { const node = byId(id); if (node) node.textContent = message; };
  const buttonBusy = (form, busy) => {
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = busy;
  };
  const addAccountRow = account => {
    const row = document.createElement('div');
    row.className = 'account-row';
    const main = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = account.label;
    const meta = document.createElement('small');
    meta.textContent = 'ID: ' + account.id;
    main.append(name, meta);
    const state = document.createElement('span');
    state.textContent = account.status + (account.active_task_id ? ' · assigned to task ' + account.active_task_id : ' · not assigned');
    row.append(main, state);
    return row;
  };
  const loadAccounts = async () => {
    const target = byId('account-list');
    if (!target) return;
    try {
      const result = await request('/api/telegram-test/accounts', { method: 'GET', headers: {} });
      target.replaceChildren();
      if (!result.accounts.length) {
        const empty = document.createElement('p');
        empty.className = 'muted';
        empty.textContent = 'No account labels registered yet.';
        target.append(empty);
      } else {
        result.accounts.forEach(account => target.append(addAccountRow(account)));
      }
    } catch (error) {
      target.textContent = error.message;
    }
  };
  const showAssignment = assignment => {
    const target = byId('assignment');
    if (!target) return;
    target.hidden = !assignment;
    target.replaceChildren();
    if (!assignment) return;
    const title = document.createElement('strong');
    title.textContent = 'Reserved account: ' + assignment.label;
    const detail = document.createElement('p');
    detail.textContent = 'Task ' + assignment.taskId + ' · account ' + assignment.accountId;
    const note = document.createElement('small');
    note.textContent = 'This is a reservation only. It does not log in to Telegram or enable messaging.';
    const release = document.createElement('button');
    release.type = 'button';
    release.textContent = 'Release reservation';
    release.addEventListener('click', async () => {
      release.disabled = true;
      try {
        await request('/api/telegram-test/release', {
          method: 'POST',
          body: JSON.stringify({ taskId: assignment.taskId })
        });
        showAssignment(null);
        status('reserve-status', 'Reservation released.');
      } catch (error) {
        status('reserve-status', error.message);
        release.disabled = false;
      }
    });
    target.append(title, detail, note, release);
  };

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      const session = await request('/api/session', { method: 'GET', headers: {} });
      const user = session.user;
      if (!user) {
        status('auth-notice', 'Sign in to TaskHarbor to use the testing-lab reservation tools.');
        const link = document.createElement('a');
        link.href = '/login';
        link.textContent = 'Sign in';
        byId('auth-notice')?.append(' ', link);
        return;
      }
      status('auth-notice', 'Signed in as ' + user.email + ' · ' + user.role);
      if (user.role === 'admin') {
        byId('admin-panel').hidden = false;
        await loadAccounts();
        byId('account-form')?.addEventListener('submit', async event => {
          event.preventDefault();
          const form = event.currentTarget;
          buttonBusy(form, true);
          status('account-status', 'Registering label…');
          try {
            const label = byId('account-label').value.trim();
            await request('/api/telegram-test/accounts', { method: 'POST', body: JSON.stringify({ label }) });
            byId('account-label').value = '';
            status('account-status', 'Account label registered. No Telegram login was performed.');
            await loadAccounts();
          } catch (error) {
            status('account-status', error.message);
          } finally { buttonBusy(form, false); }
        });
        byId('enable-form')?.addEventListener('submit', async event => {
          event.preventDefault();
          const form = event.currentTarget;
          buttonBusy(form, true);
          status('enable-status', 'Checking task…');
          try {
            const taskId = byId('enable-task-id').value.trim();
            await request('/api/telegram-test/tasks/enable', { method: 'POST', body: JSON.stringify({ taskId }) });
            status('enable-status', 'Task enabled for testing-lab account reservations.');
          } catch (error) {
            status('enable-status', error.message);
          } finally { buttonBusy(form, false); }
        });
      } else if (user.role === 'worker') {
        byId('worker-panel').hidden = false;
        byId('reserve-form')?.addEventListener('submit', async event => {
          event.preventDefault();
          const form = event.currentTarget;
          buttonBusy(form, true);
          status('reserve-status', 'Verifying task ownership and account availability…');
          try {
            const taskId = byId('reserve-task-id').value.trim();
            const result = await request('/api/telegram-test/allocate', { method: 'POST', body: JSON.stringify({ taskId }) });
            showAssignment(result.assignment);
            status('reserve-status', 'Testing account reserved for this task.');
          } catch (error) {
            status('reserve-status', error.message);
          } finally { buttonBusy(form, false); }
        });
      } else {
        status('auth-notice', 'This account role cannot access the testing lab.');
      }
    } catch (error) {
      status('auth-notice', error.message);
    }
  });
})();
