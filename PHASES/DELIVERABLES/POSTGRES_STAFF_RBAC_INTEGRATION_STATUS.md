# PostgreSQL staff RBAC integration status

**Review date:** 31 December 2026  
**Branch reviewed:** `catalyst-neon-staging` at `bf78c66402bad5b3d96e8eaaf9e72b4a573d279a`  
**Purpose:** Evidence-based staging readiness record. This is not production approval.

## Implemented in this change

- The PostgreSQL server imports and runs `initializeStaffAuthorizationPostgres(db)` during startup, after the security audit schema is initialized.
- The initializer creates the staff principal, permission grant and revocation tables, indexes, and immutability triggers.
- Startup does not create staff principals, promote existing admin accounts, or grant permissions. This avoids silently inventing an Owner/T0 identity or changing existing account authority.
- The initialization uses the same configured PostgreSQL connection as the application. It is not a migration approval and must be tested against a disposable PostgreSQL database before any deployment.

## Confirmed foundation already present

- Staff identity rows are distinct from ordinary account role values and require an active, trusted `staff_principals` record.
- Permission grants are scoped by permission key, resource type and resource ID; explicit denials override allows.
- Delegation ceilings, expiry, revocation, idempotency and immutable history are implemented in `staff-rbac-postgres.js`.
- Staff grant/revocation changes append security audit events.
- PRs #39 and #40 are merged into the staging branch.

## Remaining release blockers

1. **Route enforcement is incomplete.** The main PostgreSQL HTTP routes still use legacy `user.role === 'admin'` checks in important paths. The RBAC helper is not yet consistently called at each privileged route boundary. Initializing its tables does not make those routes RBAC-protected.
2. **No trusted staff provisioning workflow.** No owner principal or staff identity is automatically provisioned. A separately approved bootstrap process must establish the first authority without promoting accounts based on an email, request body, or legacy role.
3. **Permission catalogue and route map.** Define the canonical permission keys, resource scopes, maker-checker requirements and expected denial behavior for every privileged route.
4. **Client portal and tenant isolation.** Not demonstrated by the current staff RBAC foundation.
5. **Durable shared controls.** Process-local throttling, timers and SSE clients are not multi-instance coordination.
6. **Financial integration.** The double-entry ledger, campaign funding, reconciliation and settlement foundations remain separate from the live wallet/payment paths until explicit integration and end-to-end reconciliation tests prove otherwise.
7. **Operational assurance.** Backup/restore rehearsal, incident runbooks, recovery objectives and independent security testing remain required before release.

## Verification required for this change

- Node 24 syntax and full test suite.
- PostgreSQL integration suite against an ephemeral test database, including server startup and RBAC schema creation.
- Repeat startup against the same test database to prove initialization is idempotent.
- Assert startup creates no `staff_principals` rows and grants no permissions.
- No production database, user account, balance, withdrawal, payment or deployment is touched.

## Release decision

**Not release-ready.** This change makes the RBAC schema available to the PostgreSQL application but does not claim route-level authorization completion. Keep legacy staff access behavior unchanged until a separately tested route-by-route enforcement and authorized initial-principal process are ready. Do not run production DDL or deploy based on this document.
