# Phase Eleven — Integration, Full QA, Hosting/Rehosting, Migration and Consolidated Release

## Purpose
Complete the approved rebuild, integrate all domains, prove the system works end-to-end, and perform one consolidated deployment/rehosting only after explicit Owner approval.

## Milestones

### 1 — Implementation integration
Integrate member, client, staff, campaign, task, moderation, appeals, finance, support, risk, audit, notifications and reporting domains. Preserve approved boundaries and avoid duplicate ledgers or identity stores.

### 2 — Automated verification
Run unit, integration, API, browser, accessibility, performance, concurrency, authorization, privacy, financial reconciliation, webhook, retry and migration tests. Include negative tests for cross-tenant access and privilege escalation.

### 3 — End-to-end business simulations
Use synthetic accounts to test:
- Client onboarding, campaign brief, approval, invoice and funding verification.
- Task publication, funded allocation, member claim, work, evidence, review, correction and appeal.
- Reward liability, withdrawal request, approval, dispatch simulation, provider result and reconciliation.
- Client reporting, exports, team roles and support.
- Fraud alert, human investigation, appeal and closure.
- Emergency pause, safe resumption and post-incident audit.
- Campaign pause, amendment, cancellation, refunds and member obligation settlement.

### 4 — Legal and operational release gate
Confirm Ugandan advocate review, PDPO/privacy position, payment-provider permissions, tax/accounting advice, business terms, client/member agreements, support process, staff readiness and partner approvals. If any required legal item is pending, do not release the affected functionality publicly.

### 5 — Hosting and deployment rehearsal
Choose approved hosting, configure secrets, domain/TLS, monitoring, backups, restore test, database migrations, deployment artifact, rollback and incident contacts. Run a full staging rehearsal on the exact release artifact.

### 6 — Data migration and cutover
Execute only the Owner-approved preservation/migration/deletion plan. Reconcile counts and financial totals; protect member balances, accepted work, pending submissions, client funds and contractual records. If a clean-slate launch is approved, retain whatever records must legally or contractually survive and provide an appropriate member/client transition.

### 7 — Consolidated production release
One planned release, not piecemeal public deployment. Require explicit Owner approval of exact commit, host, domain, database, migration and cutover runbook. Verify smoke tests and reconciliation before announcing anything.

### 8 — Post-release stabilization
Monitor errors, security alerts, payment/provider status, campaign solvency, member support, client reports and system health. Publish only verified features. Maintain rollback/incident readiness.

## Deliverables
Integrated release candidate; test evidence; accessibility/security reports; legal sign-offs; migration/reconciliation report; backup/restore proof; deployment runbook; rollback plan; release approval record; post-release monitoring report.

## Acceptance criteria
All critical user journeys pass; financial and data isolation invariants pass; legal gate is satisfied; backup and rollback are verified; deployed artifact matches tested commit; balances and obligations reconcile; no critical unresolved defect remains; Owner has explicitly approved the exact release.

## Development instruction
This is the only phase that may perform production deployment, and only after explicit Owner approval. Do not destroy or reset any database without separate explicit approval that names the environment, records affected and recovery plan.
