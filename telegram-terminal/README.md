# TaskHarbor Telegram Terminal — testing foundation

This branch contains the first test-only terminal UI and isolated session/transport foundations. It is **not yet a live Telegram client**.

## Preview

The static interface is served by the PostgreSQL app at:
- `/telegram-terminal`
- `/telegram-terminal/`

The page is a deliberately disabled UI preview. It does not authenticate users, access account sessions, send messages, or call Telegram.

## Session allocation

- A TaskHarbor test task is associated with an authenticated TaskHarbor worker.
- The allocator accepts only `taskPhase: 'testing'`; all other task phases are rejected.
- A server allocates one pre-registered test account to that task.
- An account can have only one active task assignment.
- Only the assigned worker can retrieve, touch, or release the assignment.
- Disconnected accounts remain reserved until the assigned task is released.
- The current allocator is in-memory and is only a unit-test foundation, not safe for multi-instance or production use.

## Transport

`transport.js` defines a fail-closed transport contract. `MockTerminalTransport` is deterministic and in-memory for tests; it is not connected to Telegram. No Telegram SDK, API credentials, login code, password, OTP, phone number, or MTProto session material is accepted or stored by this module.

## Before enabling real accounts

A live MTProto client is a separate gated stage. Before implementation or deployment:
1. Confirm Telegram's current API terms and seek written clarification on the proposed shared-account service used by multiple TaskHarbor visitors.
2. Use only accounts the operator owns and has authorized for this testing programme, with clear disclosure to every visitor.
3. Select and review a maintained MTProto client library (or TDLib integration) and verify its compatibility with the Node 24 AppSail runtime.
4. Store session material encrypted at rest using a managed key strategy; never expose it to the browser, logs, or Git.
5. Add durable PostgreSQL storage and transactional leases so multiple app instances cannot allocate one account twice.
6. Bind each account lease to a server-verified TaskHarbor testing task and authenticated worker; never trust a client-supplied worker ID or task phase.
7. Add expiry, audit history, reconnect handling, per-account rate limits, message correlation, media handling, and concurrency/cross-session leak tests.
8. Keep the feature disabled outside the testing environment until the Owner separately approves the live connector.

## Verification

Run the focused test suite with:

```sh
npm run test:telegram
```

Run the existing application tests separately with:

```sh
npm test
```

No production database schema, balances, withdrawals, or deployment configuration are changed by this work. The only server change serves the static, disabled preview page.
