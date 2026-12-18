# SQLite → PostgreSQL migration preflight and cutover guard

**Status:** Phase Ten tooling; not a production migration approval.

## 1. Inspect a frozen SQLite backup

Create the backup through the approved local backup procedure first. Do not point this tool at a live SQLite file that is actively receiving writes.

Run from the repository root:

```powershell
npm run db:inspect-sqlite -- --source="C:\path\to\frozen-backup.sqlite"
```

This command opens the source in read-only mode and reports:
- SQLite integrity result and foreign-key violation count;
- source table names, row counts and column counts;
- source-only tables and source columns without a target mapping;
- target-only tables/columns that need review.

It prints no member, client, evidence, password, payment destination or other row values. It does not connect to PostgreSQL.

Stop if integrity is not `ok`, foreign-key violations are nonzero, source-only tables exist, or source columns have no target mapping. Review target-only columns and type/semantic differences manually; a clean report is not proof that data meaning is compatible.

## 2. Inspect the empty PostgreSQL destination

After a separately approved schema setup on a disposable/staging destination, configure its connection string in the environment and run the importer in default dry-run mode:

```powershell
npm run db:import -- --source="C:\path\to\frozen-backup.sqlite"
```

Dry-run mode:
- opens the SQLite source read-only;
- opens a read-only PostgreSQL transaction;
- checks that every target table is empty;
- prints aggregate row counts;
- takes **no table locks** and performs no inserts;
- rolls back the read-only transaction.

It still connects to PostgreSQL and queries table metadata/counts. Do not run it against production without separate authorization.

## 3. Write-mode cutover gate

The importer refuses write mode unless both flags are present:

```powershell
npm run db:import -- --source="C:\path\to\frozen-backup.sqlite" --apply --confirm-empty-destination
```

Write mode takes exclusive locks on the target tables, rechecks that every destination table is empty, imports in one PostgreSQL transaction, verifies per-table row counts and commits only if every check passes. On any error it rolls back. It never deletes or updates source rows and refuses to merge into a non-empty destination.

**The flags are a technical guard, not Owner authorization.** Before any real cutover, separately require: verified backup and restore rehearsal; legal/retention review; source-to-target schema/type mapping; account/balance/withdrawal/task/evidence reconciliation; approved target identity and region; rollback plan; maintenance window; and explicit Owner approval naming the exact environment and record scope.

No production database was inspected or modified while this tooling was developed.
