import { createHash, randomUUID } from 'node:crypto';

/**
 * Additive accounting foundation. This deliberately does not read or mutate the
 * legacy member-wallet ledger and is not connected to live funding or payouts.
 */
export function initializeFinanceLedger(db) {
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS finance_accounts (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      account_type TEXT NOT NULL CHECK(account_type IN ('asset','liability','equity','income','expense')),
      currency TEXT NOT NULL CHECK(length(currency)=3),
      active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS finance_journals (
      id TEXT PRIMARY KEY,
      idempotency_key TEXT NOT NULL UNIQUE,
      payload_hash TEXT NOT NULL,
      source_type TEXT NOT NULL,
      source_id TEXT,
      currency TEXT NOT NULL CHECK(length(currency)=3),
      description TEXT NOT NULL,
      actor_id TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS finance_journal_lines (
      id TEXT PRIMARY KEY,
      journal_id TEXT NOT NULL REFERENCES finance_journals(id),
      account_id TEXT NOT NULL REFERENCES finance_accounts(id),
      debit_minor INTEGER NOT NULL DEFAULT 0 CHECK(debit_minor >= 0),
      credit_minor INTEGER NOT NULL DEFAULT 0 CHECK(credit_minor >= 0),
      campaign_id TEXT,
      member_id TEXT,
      CHECK ((debit_minor > 0 AND credit_minor = 0) OR (credit_minor > 0 AND debit_minor = 0))
    );
    CREATE INDEX IF NOT EXISTS finance_journal_lines_account_idx
      ON finance_journal_lines(account_id);
    CREATE INDEX IF NOT EXISTS finance_journal_lines_campaign_idx
      ON finance_journal_lines(campaign_id);
    CREATE TRIGGER IF NOT EXISTS finance_journals_no_update
      BEFORE UPDATE ON finance_journals BEGIN SELECT RAISE(ABORT, 'Financial journals are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS finance_journals_no_delete
      BEFORE DELETE ON finance_journals BEGIN SELECT RAISE(ABORT, 'Financial journals are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS finance_lines_no_update
      BEFORE UPDATE ON finance_journal_lines BEGIN SELECT RAISE(ABORT, 'Financial journal lines are immutable'); END;
    CREATE TRIGGER IF NOT EXISTS finance_lines_no_delete
      BEFORE DELETE ON finance_journal_lines BEGIN SELECT RAISE(ABORT, 'Financial journal lines are immutable'); END;
  `);
}

export function createFinanceAccount(db, { id = randomUUID(), code, name, accountType, currency }) {
  if (!code || !name || !['asset','liability','equity','income','expense'].includes(accountType) || !/^[A-Z]{3}$/.test(currency || '')) {
    throw new Error('Valid account code, name, account type and ISO currency are required');
  }
  db.prepare('INSERT INTO finance_accounts(id,code,name,account_type,currency) VALUES(?,?,?,?,?)')
    .run(id, code, name, accountType, currency);
  return id;
}

function canonicalPayload(input) {
  return JSON.stringify({
    sourceType: input.sourceType, sourceId: input.sourceId ?? null,
    currency: input.currency, description: input.description,
    actorId: input.actorId ?? null,
    lines: input.lines.map(line => ({
      accountId: line.accountId, debitMinor: line.debitMinor ?? 0,
      creditMinor: line.creditMinor ?? 0, campaignId: line.campaignId ?? null,
      memberId: line.memberId ?? null
    })).sort((a,b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
  });
}

export function postFinanceJournal(db, input) {
  const { idempotencyKey, sourceType, currency, description, lines } = input ?? {};
  if (!idempotencyKey || typeof idempotencyKey !== 'string' || idempotencyKey.length > 200) throw new Error('A valid idempotency key is required');
  if (!sourceType || !description || !/^[A-Z]{3}$/.test(currency || '') || !Array.isArray(lines) || lines.length < 2) throw new Error('Journal source, description, currency and at least two lines are required');

  let debits = 0, credits = 0;
  for (const line of lines) {
    const debit = line.debitMinor ?? 0, credit = line.creditMinor ?? 0;
    if (!Number.isSafeInteger(debit) || !Number.isSafeInteger(credit) || debit < 0 || credit < 0 || (debit > 0) === (credit > 0)) throw new Error('Each journal line must contain one positive integer debit or credit in minor units');
    debits += debit; credits += credit;
    if (!Number.isSafeInteger(debits) || !Number.isSafeInteger(credits)) throw new Error('Journal total exceeds safe integer range');
  }
  if (debits !== credits || debits === 0) throw new Error('Journal is not balanced');

  const payload = canonicalPayload(input);
  const payloadHash = createHash('sha256').update(payload).digest('hex');
  db.exec('BEGIN IMMEDIATE');
  try {
    const prior = db.prepare('SELECT id,payload_hash FROM finance_journals WHERE idempotency_key=?').get(idempotencyKey);
    if (prior) {
      if (prior.payload_hash !== payloadHash) throw new Error('Idempotency key was already used for a different journal');
      db.exec('COMMIT');
      return { id: prior.id, duplicate: true };
    }
    for (const line of lines) {
      const account = db.prepare('SELECT currency,active FROM finance_accounts WHERE id=?').get(line.accountId);
      if (!account || !account.active) throw new Error('Journal references a missing or inactive account');
      if (account.currency !== currency) throw new Error('Journal line currency does not match account currency');
    }
    const id = randomUUID();
    db.prepare(`INSERT INTO finance_journals
      (id,idempotency_key,payload_hash,source_type,source_id,currency,description,actor_id)
      VALUES(?,?,?,?,?,?,?,?)`).run(id,idempotencyKey,payloadHash,sourceType,input.sourceId ?? null,currency,description,input.actorId ?? null);
    const insert = db.prepare(`INSERT INTO finance_journal_lines
      (id,journal_id,account_id,debit_minor,credit_minor,campaign_id,member_id)
      VALUES(?,?,?,?,?,?,?)`);
    for (const line of lines) insert.run(randomUUID(),id,line.accountId,line.debitMinor ?? 0,line.creditMinor ?? 0,line.campaignId ?? null,line.memberId ?? null);
    db.exec('COMMIT');
    return { id, duplicate: false };
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function financeTrialBalance(db, currency) {
  if (!/^[A-Z]{3}$/.test(currency || '')) throw new Error('A valid ISO currency is required');
  return db.prepare(`
    SELECT a.code,a.name,a.account_type,a.currency,
      COALESCE(SUM(l.debit_minor),0) AS debits_minor,
      COALESCE(SUM(l.credit_minor),0) AS credits_minor,
      COALESCE(SUM(l.debit_minor-l.credit_minor),0) AS net_debit_minor
    FROM finance_accounts a
    LEFT JOIN finance_journal_lines l ON l.account_id=a.id
    WHERE a.currency=? GROUP BY a.id ORDER BY a.code
  `).all(currency);
}
