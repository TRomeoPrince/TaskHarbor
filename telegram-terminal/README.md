# TaskHarbor Telegram Terminal — testing foundation

This module is a **test-only session allocation foundation**. It does not yet log into Telegram, send messages, render Telegram chats, or store Telegram credentials.

## Intended testing workflow

- A TaskHarbor test task is associated with an authenticated TaskHarbor worker.
- The server allocates one pre-registered test account to that task.
- An account can have only one active task assignment.
- Only the worker assigned to the task can retrieve, touch, or release its assignment.
- Disconnected accounts remain reserved until the assigned task is released, preventing accidental reuse.
- When released, a connected account returns to the available pool; a disconnected account remains offline.

## Safety and implementation boundary

The allocator must be explicitly enabled by constructing it with `{ enabled: true }`. Do not wire this into the normal marketplace or production routes. The module accepts opaque account IDs and labels only; it never accepts passwords, phone numbers, OTPs, API hashes, or MTProto session strings.

The actual Telegram client adapter is intentionally not included yet. Before adding it, the project must:
1. Review the current Telegram API Terms and obtain clarification on the proposed shared-account commercial use.
2. Use only accounts the operator owns and has authorized for the testing programme.
3. Use a documented Telegram client library (MTProto/TDLib), not browser automation or Bot API impersonation.
4. Encrypt session material at rest using a managed secret/key strategy; never expose it to the browser or logs.
5. Add durable PostgreSQL storage and transactional account leases so multiple app instances cannot allocate one account twice.
6. Enforce test-task eligibility server-side, with expiry, audit history, concurrency and cross-worker authorization tests.
7. Keep the feature disabled outside the testing environment until separately approved.

## Verification

From the repository root:

```sh
node --test telegram-terminal/*.test.js
```

No existing TaskHarbor routes, database schema, balances, withdrawals, or deployment settings are changed by this foundation.
