# TaskHarbor

## Development setup

Use Node.js 24 or newer and run commands from the repository root:

```powershell
npm ci
npm test
npm start
```

The default `npm start` command runs the local SQLite application at http://127.0.0.1:3000. For the separate PostgreSQL/Catalyst staging runtime, configure `DATABASE_URL`, `PUBLIC_ORIGIN`, `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` of at least 16 characters through the local environment or host secret manager, then run `npm run start:postgres`. Do not point tests or local development at a production database.

The application never generates or prints an administrator password. If no administrator exists, startup fails closed until a valid bootstrap secret is configured. Existing accounts are not changed by this bootstrap check.

For a safe SQLite-to-PostgreSQL migration preflight and cutover checklist, see [POSTGRES_MIGRATION_PREFLIGHT.md](PHASES/DELIVERABLES/POSTGRES_MIGRATION_PREFLIGHT.md). The preflight command is read-only; actual import requires explicit write-mode flags and separate Owner authorization.

## Stack and structure

This application uses a Node.js 24 HTTP server and a plain HTML/CSS/JavaScript interface. The local runtime uses built-in SQLite; the separate Catalyst/Neon staging runtime uses PostgreSQL through `pg`. Run `npm ci` to install the locked runtime dependencies. `server.js` contains the local authentication and API handlers; `server-postgres.js` is the PostgreSQL entrypoint; `store.js` and `store-postgres.js` contain persistence/accounting helpers; `schema.sql` and `neon-schema.sql` define the respective schemas; `public/` holds the UI; `test/` holds invariant and integration tests. The PostgreSQL branch is a staging implementation, not proof of production readiness or completed data cutover. React/Next.js is an optional UI evolution rather than a requirement for the local workflow.

## Database and workflow

Users have worker or admin roles. Sessions expire after 24 hours. Tasks use UUIDs and move through available → claimed → submitted → approved/rejected. Claiming is a conditional database update: only one worker can change an available task. Assignments remain attached to their worker; this MVP does not expire or reassign claims. Each task allows one submission, and rejected submissions are terminal in this version.

Approval creates exactly one positive earning ledger entry. Available balance is the sum of signed ledger entries. Pending is the total reward for submitted tasks awaiting review; earned is all approved earnings; withdrawn is all paid withdrawal amounts. Requested withdrawals reserve available funds immediately with a negative ledger entry. Rejecting a withdrawal adds one refund entry. Recording a payment changes its status without deducting money twice. Transactions wrap review, reserves, refunds, and imports. All money uses integer USD cents; no floating-point arithmetic is used.

Tables: users (identity/role), sessions (opaque session token/expiry), tasks (assignment/provider identity/reward/status), submissions (one per task/review), ledger (signed financial events), withdrawals (destination/status/payment reference). Foreign keys connect each event to its owner and originating task or withdrawal. Partial unique indexes prevent repeated task earnings and withdrawal refunds. Unique provider/external_id pairs reject duplicate imports, and imports roll back entirely on a duplicate or invalid row.

## Provider boundary

Admins can create tasks manually or import an array of task objects using the UI. Each imported object has title, description, reward (integer cents), and optional provider/externalId. For integrations, implement TaskProvider.fetchTasks and reportResult, normalize provider data into this format, and keep credentials server-side. A future durable outbox should deliver approved results with idempotency keys and retries. No external integration, Telegram session, account-creation automation, verification bypass, or automatic payment is implemented.

## Local scope

The app binds to loopback only. Passwords use salted scrypt; sessions use HttpOnly SameSite cookies; the server checks mutation origins, enforces roles, and escapes rendered task content. Auth attempts have a basic per-address rate limit. Payout tracking records manual payments; it does not send funds. Administrators must verify payment externally before marking a request paid.

Before public deployment: add TLS and Secure cookies, durable rate limiting, email verification/password recovery, audit logs for admin actions, encryption/access controls for payout details, database backups, operational monitoring, pagination, policy checks for imported work, and integration tests for deployment. The local MVP does not provide those operational features.

## Telegram testing terminal (PostgreSQL branch)

The optional /telegram-terminal preview is a disconnected UI. The PostgreSQL branch also includes an admin-controlled testing-lab registry and authenticated assignment API. An admin first registers an account label and explicitly marks an available task as a testing task; only the worker who has claimed that task can request its account assignment.

The additive schema is in telegram-test-schema.sql. Review it and apply it deliberately to a **non-production/staging database** with:

    npm run db:telegram-test

This command is explicit and is never run automatically by server startup. The tables store account labels and assignment history only—no Telegram login codes, passwords, MTProto session strings, or API credentials. PostgreSQL partial unique indexes and row locking prevent concurrent reuse of an active account. Routes are role-checked under the existing authenticated API:

- GET/POST /api/telegram-test/accounts — admin list/register account labels.
- POST /api/telegram-test/tasks/enable — admin explicitly opts an available task into the testing lab.
- POST /api/telegram-test/allocate — the authenticated claimant reserves one account for their testing task.
- GET /api/telegram-test/assignment?taskId=... — retrieve only an assignment visible to that worker (or an admin).
- POST /api/telegram-test/release — release the worker's own assignment (or an admin may release it).

This is reservation infrastructure, not a Telegram client. No live Telegram login or messaging is enabled. Do not apply the migration to production or connect real accounts until the shared-account arrangement has been reviewed, session encryption and operational controls are designed, and the user explicitly approves that stage.
