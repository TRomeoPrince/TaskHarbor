> **SUPERSEDED EXECUTION ROADMAP:** This file is retained as historical planning context. The current authoritative phase queue and reusable chat workflow are in `PHASES/README.md` and `PHASES/UNIVERSAL_PHASE_EXECUTION_PROMPT.md`. Do not follow this document's earlier assumption that the existing Catalyst/Neon implementation or hosted deployment is the required baseline. Technical discovery is deferred to Phase Ten; work starts from the local development environment and may include a complete rebuild or rehosting. Follow `TODO.md` and the individual phase files instead.

# TaskHarbor Implementation Roadmap and Phase Chat Prompts
**Status:** Working delivery roadmap; implementation not yet authorized by this document  
**Baseline:** `catalyst-neon-staging` (not `main`)  
**Production deployment:** One consolidated release at the end, after all gates pass.

## 1. Verified technical baseline (11 December 2026)
- GitHub repository: `TRomeoPrince/TaskHarbor`; default branch `main` currently points to the legacy SQLite MVP.
- The active PostgreSQL/Catalyst source baseline is the `catalyst-neon-staging` branch (observed HEAD `30594356f22cb125ad15bf403fefef75ca12e372`). It contains `server-postgres.js`, `db-postgres.js`, `postgres.js`, `store-postgres.js`, `workflow-postgres.js`, `features-postgres.js`, `admin-finances-postgres.js`, `qualifications-postgres.js`, `neon-schema.sql`, PostgreSQL tests and CI workflows.
- The PostgreSQL server uses a shared `users` table with a simple `worker/admin` role in the inspected code. The current code does not yet provide the proposed multi-tier staff RBAC, staff department model, client organization accounts, client campaign portal, append-only privileged audit system, or scoped emergency pause framework.
- Existing product systems to reuse: members/sessions; tasks and per-task policies; claims/leases and expiry; submissions, evidence history, corrections and moderation holds; ledger/wallet; withdrawal requests and payment records; profiles/referrals; qualifications; client/member support threads/messages; notifications and outbox; task catalogue; admin finance snapshot.
- The inspected `taskharbor-live-final` Neon branch (`br-solitary-shadow-baezeass`) has 40 public tables and read-only counts of 24 users, 13 tasks, 4 submissions, 4 ledger rows, 1 withdrawal, 1 support thread, 0 task_catalog rows and 0 worker_qualifications rows. These are a point-in-time technical observation, not a statement about current production traffic or financial balances.
- The Neon branch named `production` (`br-cool-math-baz4tiye`) has 25 public tables and counts of 1 user, 1 task, 0 submissions, 0 ledger rows and 0 withdrawals. Do not infer that this is the live AppSail database from its name.
- The actual AppSail deployment's configured source commit, `DATABASE_URL` target, active service settings and custom-domain mapping were not available through the inspected GitHub/Neon read-only access. They must be verified in Catalyst before any release.
- One open PR was found: #13, marketplace search/newest-first sorting, targeting `catalyst-neon-staging`. Review its CI/diff and merge only under the repository's normal approval process.
- The default branch `main` has a separate legacy SQLite implementation. Do not deploy it to Catalyst or treat it as the implementation baseline without a deliberate migration decision.

## 2. Core architectural decisions
1. Preserve the current PostgreSQL domain services and tables. Extend them; do not create duplicate member, wallet, ledger, withdrawal, task or submission systems.
2. Separate member, client and staff experiences. They may share domain services and database, but use separate authorization scopes and data-transfer objects.
3. Keep governance centralized and execution delegated to departments. Use deny-by-default RBAC plus resource scope, limits, temporary grants and separation of duties.
4. All protected actions are server-authorized. UI hiding is not security.
5. Client portals expose only the client's own campaigns and client-facing financial aggregates. Never return member PII, personal payout details, private evidence, internal risk signals, or TaskHarbor treasury operations.
6. Member standing remains a baseline display of 100; do not implement a point deduction/recovery algorithm or automatic score-band restrictions. Operations configures claim rules. Monthly honors may recognize verified good work using transparent criteria.
7. Client task eligibility, claim concurrency and expiry are configured per campaign/task according to client needs, task design, funded capacity and member commitments.
8. Keep member earned rewards protected through client amendments, pauses, cancellations, funding disputes and provider failures.
9. Maintain an immutable-style audit trail through append-only events and compensating records; never silently rewrite money or privileged-action history.
10. Production deployment is a single controlled release after staging, legal, security, data reconciliation and acceptance gates pass.

## 3. Draft staff authority and permission matrix
### Authority levels
- **Owner / Super Admin:** appoint/remove Platform Admins and department heads; set permission ceilings; control secrets/gateway configuration; global governance; emergency controls; ultimate financial and audit oversight.
- **Platform Admin:** cross-department incident coordination, escalation, queue oversight and explicitly delegated approvals. No automatic access to Owner-only secrets or unrestricted treasury.
- **Department Head:** assign staff and queues, set departmental service levels, review escalations and approve exceptions within delegated scope/limits.
- **Specialist Staff:** perform daily work within assigned permissions, campaign/member scope and configured limits.
- **Client users:** separate client-organization roles; never staff/admin roles.
- **Members:** member-only access.

### Departments and draft permissions
| Department | Core responsibilities | Allowed capabilities (examples) | Explicit boundaries |
|---|---|---|---|
| Finance & Treasury | withdrawal review/processing, payout batches, reconciliation, client invoices/refunds and finance cases | `finance.withdrawals.view`, `finance.withdrawals.process`, `finance.payouts.reconcile`, `finance.client_billing.view` | no submission approval, no moderation, no unilateral ledger rewrite, no gateway secrets by default |
| Trust & Safety / Moderation | evidence review, corrections, appeals, conduct cases and fraud triage | `moderation.submissions.review`, `moderation.appeals.decide`, `risk.cases.view`, `risk.cases.manage` | no payout execution, no ledger editing, no access beyond case scope |
| Support | member/client tickets, status explanation, routing and read-only relevant records | `support.tickets.view`, `support.tickets.reply`, `support.context.read` | no payout approval, no evidence decision, no balance adjustment |
| Task Operations | campaign/task setup, eligibility, claim limits, expiry, capacity, publication and task quality | `tasks.campaign.create`, `tasks.campaign.configure`, `tasks.campaign.publish`, `tasks.claim_rules.configure` | cannot approve own test submissions, process payouts or grant staff permissions |
| Client Success / Account Management (proposed) | client onboarding, briefs, client dashboard, reporting preferences, client support | `clients.accounts.manage`, `clients.campaigns.view`, `clients.reports.manage` | no access to member personal payout details or internal risk notes; no member reward/ledger alteration |
| Engineering / Security (proposed) | deployment, infrastructure, incident response, access security and secrets | `system.deploy`, `system.security.configure`, `system.audit.read` as separately granted | no routine finance/moderation authority; no ability to erase audit history |
| Platform Admin | cross-department coordination | scoped read/triage/escalation and delegated approval permissions | authority is tier-based, not a department; sensitive powers require explicit grant |
### Permission enforcement
- Templates + individual grants/denials + campaign/member scopes + monetary/volume limits + expiry.
- Permission check on every protected API request and again inside sensitive transactions.
- Grantor cannot delegate beyond their own authority; temporary access expires automatically.
- Separation of duties: the same person must not initiate and approve the same sensitive payout/ledger adjustment; moderators do not execute payouts.
- Client and staff permissions are different namespaces and identity scopes.
- Every grant, revocation, approval, exception and sensitive read/export is audited.

## 4. Audit logs: required design
An audit event should contain: immutable event ID; UTC timestamp; actor ID and actor type; active role/department; action and target resource; reason code and human explanation; request/correlation ID; source/session metadata appropriate to security needs; before/after summary with secrets and personal data redacted; approval chain; outcome; and related campaign/task/payment/case IDs.

Log at least: login/security events; staff/client invitations and role changes; permission grants/revocations; campaign create/edit/publish/pause/resume/cancel; task eligibility/claim-limit/expiry changes; moderation decisions and appeals; ledger adjustments and reversals; withdrawal initiation/approval/dispatch/reconciliation; client funding/invoice/refund/credit actions; data exports and client report downloads; risk holds and investigation decisions; emergency pause/resume; deployment/configuration changes; staff offboarding.

Controls: append-only insert path; no normal UI update/delete; database role restrictions; separate audit read permission; tamper-evident hash chaining or protected external sink if justified; retention schedule; alert on audit gaps/failed writes; never log passwords, raw tokens, gateway secrets or full sensitive evidence. Audit logs are not a replacement for the accounting ledger.

## 5. Fraud prevention and investigation model
Use a staged human-led model:
1. **Prevention:** verified accounts where proportionate, client due diligence, task-specific qualification, claim limits, server-side concurrency controls, funding reservations, idempotency, rate limits and clear prohibited-task rules.
2. **Detection:** duplicate evidence/content, unusual claim/submission velocity, improbable completion times, referral abuse, repeated account/device/payment changes, suspicious withdrawal patterns, unusual staff approvals/exports, client chargeback/dispute patterns.
3. **Signal quality:** only use data actually collected lawfully and needed. Shared IP/device/location/payment destination is a signal, never proof by itself. Avoid invasive device fingerprinting unless necessity, transparency and legal basis are established.
4. **Case management:** risk case with severity, affected records, evidence references, confidence, assigned investigator, actions, deadlines, decision and appeal. Restrict access to need-to-know staff.
5. **Proportionate response:** step-up verification, temporary claim hold, task-specific restriction, payout review or campaign pause. Preserve valid member earnings and client contractual rights; no automated irreversible accusation or permanent ban based on one signal.
6. **Review and governance:** independent reviewer for serious cases, appeal route, false-positive/overturn monitoring, audit of staff access and periodic rule review.

## 6. Admin dashboard and security architecture
### Dashboard workspaces
- **Owner overview:** verified available funds/liabilities, campaign exposure, payout queue totals, review backlog, system health, security incidents, high-value approvals and audit alerts. Every KPI must come from authoritative records and show its as-of time/definition.
- **Platform Admin:** cross-department queue/SLA health, incidents and escalations.
- **Finance:** withdrawal desk, payout batches, reconciliation, client billing/refunds, campaign funding and liability summaries.
- **Trust & Safety:** submission queue, corrections, appeals, risk cases and QA.
- **Support:** member/client inbox, scoped member context and escalation.
- **Task Operations:** campaign inventory, task setup, budgets/capacity, eligibility, claim settings, expiry and task quality.
- **Client Success:** client organizations, campaign setup status, reporting, client support and renewals.
### Security foundation
- Distinct staff authentication/session context from member and client contexts; staff MFA and step-up authentication for sensitive actions.
- Host-only secure HttpOnly cookies where feasible; SameSite, CSRF/origin validation, short-lived sessions, server-side revocation and no authorization based on localStorage/client role claims.
- Deny-by-default RBAC; resource-level scope filters in queries and response DTOs; no private fields sent to unauthorized clients.
- Input validation, output encoding, CSP/security headers, request-size limits, rate limiting, upload scanning/limits and secure secret storage.
- Transactional authorization for financial and campaign operations; idempotency and concurrency locks; durable background jobs/outbox for external payment dispatch.
- Backups, tested restores, database migrations, structured monitoring, error reporting and incident response.
- Emergency controls are scoped, independently permissioned, confirmed, time-stamped and audited. They stop new activity but do not reverse provider-accepted payments or erase existing obligations.

## 7. Client dashboard: target capabilities
- Separate client identity/organization and member/staff login contexts.
- Campaign-scoped read-only dashboard, secure invitation/session, revocation, optional expiry and access logs.
- Status, published tasks, slots/claims, submitted, pending review, approved, rejected, completed; clearly defined metrics and last-updated timestamps.
- Client funding paid, invoices/receipts, TaskHarbor fees, refunds/credits, total budget, reserved/committed, aggregate approved participant rewards, aggregate actually paid to participants, remaining available campaign budget.
- No participant identity, private evidence, individual earnings, withdrawal destination, internal wallet/ledger records, risk flags or staff notes.
- PDF and spreadsheet-compatible exports, report schedule and optional email milestones; preferences are self-service and logged.
- Client support centre with reference number, attachments, response history and escalation.
- Optional individual client team logins with owner, campaign manager, finance viewer and general viewer roles.
- No campaign editing, evidence approval, refund initiation or TaskHarbor admin powers from the reporting portal.

## 8. Delivery phases and chat prompts
Use one separate chat per phase. Each phase chat must read this roadmap, `ADMIN_ARCHITECTURE_AND_IMPLEMENTATION_PLAN.md`, `TASKHARBOR_POLICIES.md`, `CATALYST_DEPLOYMENT.md`, `AGENTS.md` and `CODEX_CLOUD_HANDOFF.md` before work. Use `catalyst-neon-staging` as the implementation branch unless Phase 0 proves a different active source branch. Preserve user data and existing systems. Do not deploy production. Each implementation phase should produce a PR/commit, tests, evidence, changed-file list, migration/rollback plan and handoff note. Do not silently merge unrelated open PRs.

### Phase 0 — Live environment, repository and database truth (READ ONLY)
**Goal:** identify the exact production source revision, Catalyst AppSail app/service/domain, runtime/start command, configured environment variable names (never reveal values), actual Neon project/branch/database, and current release state. Compare the deployed source with `catalyst-neon-staging`; inspect the full source tree, schema, migrations, tests, CI, open PRs, and read-only database schema/counts. Map every existing capability to implemented/partial/missing. Check backups and restore evidence without creating/changing production data. Do not change code, schema, environment, branch, deployment or live records.
**Deliverables:** verified architecture diagram; source-to-database mapping; table/column and domain map; security/data-flow inventory; current feature matrix; test baseline; open PR analysis; deployment/backup risks; recommended phase order. Explicitly mark anything that cannot be verified and request the minimum necessary access.
**Prompt:**
> Act as TaskHarbor's Phase 0 technical auditor. Read all project handover and planning files, then independently inspect the GitHub repository, all relevant branches/PRs/CI, Catalyst AppSail deployment settings and Neon project/branches. Establish the exact source commit and database branch serving taskharbor.cc.cd. Treat names like production/live as labels, not proof. Inspect code and database read-only; do not query or export personal data, credentials, secrets or full evidence. Use aggregate counts and schema metadata only. Compare the deployed source with catalyst-neon-staging and main. Produce the complete Phase 0 deliverables listed in IMPLEMENTATION_ROADMAP_AND_CHAT_PROMPTS.md. No code edits, migrations, merges, environment changes, or deployments. Do not guess when a setting is inaccessible; state exactly what access is missing.

### Phase 1 — Policy/legal reconciliation and agreement pack
**Goal:** reconcile all historical policy drafts against `TASKHARBOR_POLICIES.md`; identify contradictions, unresolved values, client/member protection gaps, and legal issues. Verify applicable Ugandan law from current official/consolidated sources and have a Ugandan advocate review before public release. Draft separate client campaign agreement, member terms, privacy notice/data processing terms, partner agreement, refund/cancellation schedule, prohibited-campaign rules and dispute/complaint procedure. Do not present a draft as legally cleared.
**Prompt:**
> Act as TaskHarbor's policy and compliance lead. Review all existing policy and handover documents, including legacy wording, and reconcile them into a versioned client/member/partner policy pack. Verify current Ugandan legislation and relevant regulations using official or authoritative sources, identify which terms need an advocate's opinion, and produce a clause-by-clause legal issue register. Pay particular attention to client protection, member earned rewards, campaign scope/acceptance, fees, installment defaults, cancellation/refunds, personal data, cross-border processing, IP, worker classification, tax and payment custody. Do not change application code or publish terms. Flag every unresolved decision and never claim legal clearance.

### Phase 2 — Staff identity, permissions and authorization foundation
**Goal:** implement staff accounts/department assignments, MFA/step-up, permission templates and granular scopes, server-side middleware, session revocation, separation of duties, safe staff invitation/offboarding. Do not create a second user/wallet system; define safe mapping from existing admin identity.
**Prompt:**
> Implement TaskHarbor Phase 2 using the verified Phase 0 baseline. Build the staff-only identity and authorization foundation: staff records, authority tier, department, permission templates, individual grants/denials, resource scopes, limits, expiry, delegation ceilings, MFA/step-up and revocation. Keep member and client sessions isolated. Enforce authorization on every server endpoint and inside sensitive transactions. Add separation-of-duties tests. Reuse existing auth/session infrastructure where safe; do not convert the current admin role into unrestricted access. Create additive migrations, rollback plan, tests, PR and handoff. No production deployment.

### Phase 3 — Audit trail and emergency controls
**Goal:** append-only audit events, sensitive-action coverage, protected access, scoped pause/resume controls, break-glass, notifications and recovery.
**Prompt:**
> Implement TaskHarbor Phase 3. Design and build an append-only, access-controlled audit trail and scoped emergency controls according to the roadmap. Cover staff/security, permission changes, campaign/task changes, moderation/appeals, client funding/refunds, ledger/payout actions, data exports, risk decisions and emergency actions. Redact secrets and unnecessary personal data. Add database-level protection against ordinary update/delete, audit read permissions, correlation IDs, tamper-evidence where practical, and tests proving audit events cannot be silently rewritten. Implement independently scoped pauses (new claims, campaign publishing, withdrawal requests, queued-not-dispatched payouts, integrations) and safe resume checks. Never reverse provider-accepted payments or erase member obligations. PR, tests, migration and rollback plan; no production deploy.

### Phase 4 — Admin command center and department workspaces
**Goal:** build role-aware navigation, dashboard KPIs from real data, queues, filters, detail views, approvals, escalation and operational monitoring. No mock values in production.
**Prompt:**
> Implement TaskHarbor Phase 4. Build the admin dashboard and role-specific workspaces from the approved Admin_UI and roadmap. Use real PostgreSQL-backed data and clear as-of times/metric definitions. Build Owner, Platform Admin, Finance, Trust & Safety, Support, Task Operations and Client Success views with server-enforced permission/data scopes. Reuse existing tasks, moderation, support, finance and notification services. No fabricated KPI numbers, no UI-only security, no direct ledger edits. Add responsive/accessibility tests, API authorization tests, browser tests and PR. No production deployment.

### Phase 5 — Client organization portal, campaign transparency and reports
**Goal:** client accounts, organizations, invitation/session, campaign-scoped read-only data, exports, email preferences, milestones, support and team roles.
**Prompt:**
> Implement TaskHarbor Phase 5: the production client dashboard described in TASKHARBOR_POLICIES.md and the architecture roadmap. First map existing client-related records and avoid assuming a client portal exists because a synthetic preview was built. Add client organizations/users with isolated auth and least-privilege team roles; secure revocable campaign-scoped access; metrics with explicit definitions; client-facing invoices/fees/funding/refunds/credits and aggregate participant spend; PDF and spreadsheet exports; optional report schedules and milestone notifications; client support centre and audit events. Never expose member PII, personal earnings, payout destinations, internal ledger/wallet records, staff notes, risk signals or other clients' data. Enforce isolation in SQL/API, not just UI. Add cross-client negative tests, exports/privacy tests, browser tests, migration/rollback and PR. No production deployment.

### Phase 6 — Fraud prevention, risk case management and appeals
**Goal:** signal detection, case queues, human review, evidence handling, temporary measures, appeals, false-positive metrics and access controls.
**Prompt:**
> Implement TaskHarbor Phase 6. Build a proportionate, human-led risk and fraud workflow. Inventory only signals that TaskHarbor actually collects lawfully. Create risk cases with severity, reason, evidence references, confidence, assigned investigator, action history, decision and appeal. Add prevention/detection for duplicate evidence, unusual claim/submit velocity, referral abuse, suspicious payout changes and staff anomalies where data supports it. Shared IP/device/location/payment destination must never be treated as proof alone. Restrict risk data to authorized Trust & Safety staff. Provide notice and appeal where appropriate; preserve earned member rewards unless a lawful documented hold applies. Measure false positives and overturned decisions. Do not create invasive fingerprinting or automated permanent bans. Tests, PR, migrations and rollback; no production deployment.

### Phase 7 — Department-owned operational workflows
**Goal:** connect the existing task, moderation, appeals, support, finance and campaign modules to the new permissions, queues, approvals and audit framework. Department-specific rules remain configurable.
**Prompt:**
> Implement TaskHarbor Phase 7. Integrate existing task operations, per-task expiry/eligibility, submission review, corrections, member appeals, support, finance withdrawals and campaign workflows with the new staff permissions, audit trail and dashboard. Keep claim restrictions and expiry task/campaign-configurable under Operations. Moderation, appeal and payout handling belong to their responsible teams with permission boundaries. Do not hard-code universal eligibility or claim-score algorithms. Protect already-earned rewards and use existing ledger/payout services. Add full workflow/SoD/concurrency tests and PR. No production deployment.

### Phase 8 — Campaign funding, client billing and financial controls
**Goal:** implement the verified client funding model, invoices/receipts, installment schedule, campaign reservations/solvency, refunds/credits and reconciliation after legal approval.
**Prompt:**
> Implement TaskHarbor Phase 8 only after Phase 1 legal approval and Phase 0 funding-flow verification. Extend existing accounting rather than creating parallel wallets or ledgers. Implement client campaign funding, prepayment verification, approved installment schedules, available-capacity reservations, client fees/invoices/receipts, unused-fund refund or credit choice, cancellation/pause/amendment settlement and audit. Separate client-restricted campaign funds, TaskHarbor treasury, member liabilities and operating revenue in accounting. Do not call it escrow unless legally and operationally true. Do not use one client's funds for another campaign. Protect approved member obligations. Add reconciliation, idempotency, failure/retry, negative solvency and client-privacy tests. No production deployment.

### Phase 9 — Consolidated QA, security review, data migration and release readiness
**Goal:** full regression, penetration/security review, privacy review, backup/restore, performance, accessibility, end-to-end staging, rollback and cutover rehearsal.
**Prompt:**
> Run TaskHarbor Phase 9 as the independent release-readiness lead. Review every phase PR and acceptance criterion; run the full unit, PostgreSQL, API, browser, concurrency, security, privacy, accessibility and financial reconciliation suites against isolated staging only. Verify schema migration order, idempotency, background jobs, webhook/payment uncertainty, audit continuity, client/member data isolation, backup restoration and rollback. Reconcile aggregate counts and monetary totals against the verified source database without exposing personal data. Produce a go/no-go report and a precise release runbook. Do not deploy or switch DNS.

### Phase 10 — One consolidated production release
**Goal:** deploy once after explicit approval, with frozen writes, verified backup, migration, release, smoke tests and rollback readiness.
**Prompt:**
> Execute TaskHarbor Phase 10 only after the Owner explicitly approves this exact production release and all prior gates are green. Confirm the approved source commit, AppSail service, Neon database branch, secrets by presence only, backup/restore evidence, migration plan and rollback target. Freeze or safely gate writes, take and verify a fresh backup, apply reviewed migrations, deploy the matching build, run smoke tests and reconcile campaign/member/ledger/withdrawal counts and totals. Keep provider-accepted payments safe. Do not switch domains or alter payment behaviour unless included in the approved runbook. If any check fails, stop and execute the approved rollback. Report exact deployed commit and verified outcome.

## 9. Overall acceptance gates
- No duplicate user, authentication, task, submission, wallet, ledger or withdrawal system.
- Every privileged action server-authorized, scoped and audited.
- Client portal cannot read another client's records or member personal/financial details.
- Member reward obligations survive campaign changes and funding disputes.
- No new task work can exceed verified campaign funding/capacity.
- Staff separation of duties enforced in backend and tests.
- Risk flags are not proof; review and appeal exist.
- Audit history cannot be silently altered through application roles.
- Emergency pause preserves dispatched payments and existing liabilities.
- All production KPIs are sourced, defined and timestamped.
- Legal review, data protection and actual funding custody are cleared before relevant features go live.
- Full tests, backup restore and rollback rehearsal pass.
- One consolidated deployment only after explicit Owner release approval.

## 10. Current blockers before implementation
1. Verify actual AppSail deployed source SHA and configured Neon database target.
2. Determine which Neon branch is authoritative for the live service; branch names and row counts alone do not prove this.
3. Reconcile schema drift between `production` and `taskharbor-live-final` without copying or overwriting live data.
4. Confirm actual production backup/restore procedure and retention.
5. Review PR #13 and its CI status.
6. Resolve legal terms and payment-custody model before implementing client money workflows.
