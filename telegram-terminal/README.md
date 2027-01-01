# TaskHarbor Telegram Terminal — testing foundation

This branch contains a disconnected terminal preview, a test-only in-memory transport for unit tests, and a PostgreSQL-backed testing-account reservation layer. It is **not a live Telegram client**.

## Preview

The static interface is served by the PostgreSQL app at:
- /telegram-terminal
- /telegram-terminal/

The page is deliberately disabled. It does not authenticate to Telegram, access Telegram account sessions, send messages, or call Telegram.

## PostgreSQL testing-account registry

The active PostgreSQL server exposes an authenticated API for test-lab administration and assignment:

- GET/POST /api/telegram-test/accounts — admins list and register account labels. This does not log in to or verify a Telegram account.
- POST /api/telegram-test/tasks/enable — admins explicitly designate an available TaskHarbor task for the testing lab.
- POST /api/telegram-test/allocate — only the authenticated worker who has claimed an enabled testing task may reserve an account.
- GET /api/telegram-test/assignment?taskId=... — a worker can retrieve only their own active assignment; admins can inspect assignments.
- POST /api/telegram-test/release — a worker can release their own assignment; admins can release any assignment.

The task's testing status is stored in telegram_test_tasks. It is not inferred from client input or a user-supplied phase string. The server verifies the task is claimed by the authenticated worker before allocation. PostgreSQL row locking with SKIP LOCKED and partial unique indexes enforce one active assignment per task and one active task per account across app instances. Assignment history is retained after release.

The registry stores only an account label and reservation metadata. It does not store Telegram phone numbers, login codes, passwords, API credentials, or MTProto session strings.

### Additive database schema

Review telegram-test-schema.sql and deliberately apply it to a non-production/staging database using:

    npm run db:telegram-test

This migration is not run during server startup. It does not rewrite existing TaskHarbor task, worker, balance, ledger, referral, or withdrawal records. The migration has not been applied to any database by this branch work. Missing schema produces a clear service-unavailable response rather than silently falling back to in-memory assignment.

## In-memory test foundations

session-pool.js remains a small isolated unit-test allocator. Its taskPhase input is only a test harness contract; the PostgreSQL API does not trust a client-supplied phase. transport.js defines a fail-closed transport contract. MockTerminalTransport is deterministic and in-memory for tests; it is not connected to Telegram.

## Before enabling real accounts

A live MTProto client is a separate gated stage. Before implementation or deployment:
1. Confirm Telegram's current API terms and seek written clarification on the proposed shared-account service used by multiple TaskHarbor visitors.
2. Use only accounts the operator owns and has authorized for this testing programme, with clear disclosure to every visitor.
3. Select and review a maintained MTProto client library (or TDLib integration) and verify its compatibility with the Node 24 AppSail runtime.
4. Store session material encrypted at rest using a managed key strategy; never expose it to the browser, logs, or Git.
5. Add expiry, audit history, reconnect handling, per-account rate limits, message correlation, media handling, and concurrency/cross-session leak tests.
6. Keep the feature disabled outside the testing environment until the Owner separately approves the live connector.

## Verification

Run the focused suite with:

    npm run test:telegram

Run the existing application tests separately with:

    npm test

The focused tests cover the in-memory allocator, mock transport, schema invariants, and authorization/assignment behavior. A live PostgreSQL integration test and full repository test suite have not yet been run in this environment.

No production database schema, balances, withdrawals, or deployment configuration have been changed. The migration remains a deliberate staging action; no live Telegram connection is enabled.
