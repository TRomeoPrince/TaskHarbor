This File is under use
Claimed by: ChatGPT GPT-6 (TaskHarbor parallel execution session) | Claimed at: 2026-12-11T08:33:55+03:00
# Phase Seven — Client Portal, Reporting, Billing Visibility and Support

## Purpose
Design a trustworthy client-facing product that lets each business monitor its campaigns, understand spend and delivery, obtain reports and resolve issues without accessing TaskHarbor internal systems.

## Goals
- Give clients meaningful transparency and control over reporting preferences.
- Provide clear campaign performance and client financial records.
- Protect member privacy and TaskHarbor internal operations.
- Support organizations with multiple individually authenticated users.

## Milestones

### 1 — Client identity and organization
Define client account, organization, verified owners, invited users, team membership, account recovery, MFA/verification where needed, organization ownership transfer and offboarding.

### 2 — Client roles and permissions
Define owner, campaign manager, finance viewer and general viewer. Scope all access by organization and campaign. Client roles cannot approve member submissions, edit internal ledger, process payouts, grant staff permissions or view another client.

### 3 — Campaign dashboard
Define status, tasks published/available, claims/in progress, submissions, pending review, approved, rejected, completed, aggregate approved rewards, aggregate actually paid to participants, funded budget, reserved/committed, remaining and last-updated timestamp. Define each metric precisely.

### 4 — Client financial records
Show only client payments, invoices, receipts, TaskHarbor fees, refunds, credits, outstanding client obligations and client transaction history. Aggregate participant spend; no names, individual earnings, payout destinations, internal member wallets or staff finance actions.

### 5 — Reporting and exports
Define PDF and spreadsheet-compatible exports, date ranges, timezone, report generation timestamp, metric definitions, scheduled email frequency and download audit. Dashboard access and email subscriptions are separate choices.

### 6 — Notifications and milestones
Define configurable campaign milestone notices, default in-app notifications, optional email, duplicate suppression, delivery tracking and user preferences.

### 7 — Client support centre
Define reference numbers, campaign association, issue categories, attachments, status, staff replies, response history, escalation and closure. Support staff receive only scoped context.

### 8 — Secure access and privacy
Design revocable invitations, expiry/session exchange, secure authentication, rate limits, access logs, export controls, organization isolation and negative tests proving no cross-client access.

## Deliverables
Client journey and sitemap; organization and role model; dashboard metric dictionary; financial reporting specification; export specification; notification preference model; support workflow; privacy/threat model; acceptance test scenarios.

## Acceptance criteria
Clients can reconcile their own campaign funding and delivery without seeing member PII or internal financial records. Every query/export is organization-scoped server-side. Email reporting is optional and separate from portal access. Support and team roles are auditable.

## Development instruction
Do not use mock metrics as real data. Prototypes must be labeled as prototypes. Coordinate financial definitions with Phase Six and client agreement clauses with Phase Two.


## Execution record — 11 December 2026

**Status: COMPLETE — client portal product specification committed.**

### Work completed
- Defined the client organization/identity model, invitations, memberships, recovery and ownership transfer.
- Defined the baseline organization owner, campaign manager, finance viewer and general viewer roles with campaign-scoped access and explicit prohibited capabilities.
- Specified client navigation, onboarding journey, campaign detail experience and client-visible state labels.
- Created a metric dictionary for published/available work, claims, submissions, review outcomes, completion, aggregate approved rewards, aggregate settled participant rewards, funded/reserved/committed amounts, remaining capacity and timestamps.
- Specified client billing records, invoice/receipt verification states, refunds/credits, transaction history, period/timezone rules, report types, export safety and reproducible snapshots.
- Defined optional email subscriptions, in-app notices, duplicate suppression, delivery states, client support case lifecycle/routing, privacy classifications, threat controls, audit events, accessibility requirements and implementation acceptance tests.
- Reconciled against Phase One product boundaries, Phase Two policy/legal review pack, Phase Three commercial lifecycle, Phase Four member lifecycle and the Phase Seven brief.
- Explicitly deferred unresolved financial formulas to Phase Six and legal/contract/privacy decisions to Phase Two and qualified Ugandan advocate review.

### Files changed
- `PHASES/Phase_Seven.md` — ownership marker retained; execution record added.
- `PHASES/DELIVERABLES/CLIENT_PORTAL_REPORTING_BILLING_AND_SUPPORT.md` — new marked Phase Seven specification.
- `TODO.md` — Phase Seven completion and handover log updated.
- `TaskHarborplan.md` — canonical Phase Seven specification link and precedence note added.

### Verification
- Confirmed the Phase Seven deliverable exists on `main`, begins with the required HTML comment marker and is retrievable from GitHub.
- Reviewed all eight Phase Seven milestones and deliverables against the new specification and acceptance test catalogue.
- Cross-checked the client/member privacy boundary, campaign lifecycle and financial vocabulary against the Phase One, Two, Three and Four specifications.
- Documentation review only. No client portal code, live client account/data, database, financial workflow, payment integration, provider, production environment or deployment was changed. No application test suite was run because this phase defines requirements rather than implementing product behavior.

### Remaining dependencies / Owner decisions
- Phase Six must finalize authoritative ledger, funding, reservation, commitment, reward-settlement and remaining-capacity definitions before financial metrics are implemented.
- Phase Two and a qualified Ugandan advocate must finalize contracting entity, signatory/acceptance, client agreement, privacy, retention, tax invoice, cancellation/refund and cross-border requirements before terms are published or client funds are handled in production.
- Owner decisions listed in the deliverable remain open, including role ceilings, invitation expiry, MFA/step-up, team limits, report retention, small-cohort suppression, support targets and client-visible status vocabulary.
- Phase Eight and Nine must complete privacy/re-identification and security/tenant-isolation controls before broad client access.

### Next phase dependencies
Phase Seven's specification is ready for integration into Phase Ten technical discovery after Phase Six financial definitions and Phase Nine security requirements are reconciled. It does not authorize implementation or deployment by itself.

**Claim commit:** `50ece6a773c69826f046c502f9a3b7f3348c6331`  
**Deliverable commit:** `02f06c67262f7ca4e5389860045c534039a29565`

## Owner decision incorporation — 17 December 2026

This supplement incorporates O-10–O-12 and O-20 into the client portal/support specification. The ownership marker and prior execution record remain.

- **Support (O-10):** intended seven days/week, with no guaranteed response time or SLA. Approved wording: “TaskHarbor aims to provide client support seven days a week. Response times are not currently guaranteed and may vary depending on support capacity and the nature of the enquiry. We will, however, make every reasonable effort to respond as promptly as possible.” Do not publish an SLA or 24/7 promise.
- **Seats/invites (O-11):** unlimited client organization seats, separate logins. Invitations expire after seven days and can be revoked immediately. Dashboard access continues during campaigns and historical access persists after completion, subject to lawful retention/deletion.
- **Permissions/authentication:** client admins customize team permissions and campaign visibility from safe role templates; server-enforced tenant/campaign boundaries are non-overridable. Optional client 2FA is a user choice, not mandatory.
- **Reports/rights:** permission-aware PDF/CSV export. Clients retain access to campaign history and own campaign reports/deliverables as agreed. No blanket ownership of TaskHarbor platform/internal tools or unrelated member data. Client-reviewed tasks may expose pseudonymous submissions/evidence needed for review, never worker direct identifiers or payout/contact details.
- **Hosting/retention (O-12):** current Neon PostgreSQL project in Frankfurt is provisional only. Do not call it permanent, approved production hosting or proof all application data is there. Verify actual app connection, object/file storage, logs, backups, subprocessors and onward-transfer locations. Retention periods by data class and deletion exceptions remain open; deletion must preserve lawful financial/audit records where required.
- **Contact channels (O-20):** proposed support@taskharbor.cc.cd, privacy@taskharbor.cc.cd and complaints@taskharbor.cc.cd are not publishable until created and end-to-end tested for delivery, access, routing and escalation.

**Acceptance evidence:** update client portal deliverable, permission matrix, invite/session/export tests, persistent-history/deletion model, support wording, provisional hosting/data map and mailbox checklist. No mailbox is claimed created and no hosting compliance approval is implied.
