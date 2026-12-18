-- Additive Telegram testing-lab registry. No MTProto credentials or sessions are stored here.
-- Apply deliberately to a non-production database after the matching application revision is reviewed.
CREATE TABLE IF NOT EXISTS telegram_test_accounts (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','disabled')),
  created_by TEXT NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Explicit opt-in marker: ordinary marketplace tasks are never eligible.
CREATE TABLE IF NOT EXISTS telegram_test_tasks (
  task_id TEXT PRIMARY KEY REFERENCES tasks(id) ON DELETE CASCADE,
  enabled_by TEXT NOT NULL REFERENCES users(id),
  enabled_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Retain assignment history; partial unique indexes enforce one live assignment
-- per task and one live task per Telegram account across all app instances.
CREATE TABLE IF NOT EXISTS telegram_test_assignments (
  id TEXT PRIMARY KEY,
  task_id TEXT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  account_id TEXT NOT NULL REFERENCES telegram_test_accounts(id),
  worker_id TEXT NOT NULL REFERENCES users(id),
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  released_at TIMESTAMPTZ
);
CREATE UNIQUE INDEX IF NOT EXISTS telegram_test_one_active_task
  ON telegram_test_assignments(task_id) WHERE released_at IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS telegram_test_one_active_account
  ON telegram_test_assignments(account_id) WHERE released_at IS NULL;
CREATE INDEX IF NOT EXISTS telegram_test_worker_history
  ON telegram_test_assignments(worker_id, assigned_at DESC);
