# TaskHarbor Admin Architecture & Implementation Plan

**Status:** Planning specification  
**Audience:** TaskHarbor owner, backend/security implementation agent, and UI/UX collaborator  
**Repository:** `TRomeoPrince/TaskHarbor`  
**Related document:** [Admin_UI.md](./Admin_UI.md)

> This document explains what TaskHarbor should change, why those changes are needed, and the order in which they should be investigated and implemented. It is a target design, not a claim that these features already exist.

---

## 1. Objective

Build a secure administration platform for a real-money microtask marketplace. The system must allow staff to perform daily work independently while keeping governance, sensitive financial authority, and platform-wide controls under the Super Admin.

The guiding principle is:

**Centralized governance, decentralized execution, least privilege, and independently verifiable financial records.**

The administration experience must remain separate from the member experience. The two may use the same backend, but every protected operation must be authorized by the server. Hiding a button or changing a URL must never grant access.

## 2. Scope and non-goals

This plan covers:

- Admin authority tiers and departments.
- Granular permissions, delegation, and staff lifecycle.
- Financial approval controls and ledger integrity.
- Task operations, moderation, risk review, support, and escalations.
- Auditability, session revocation, continuity, and operational monitoring.
- A phased implementation and acceptance criteria.

This document does **not** authorize an immediate rewrite, production deployment, payment-provider integration, or changes to existing member payment behaviour. First inspect the current code and database, then propose changes that fit the existing architecture.

## 3. Target authority hierarchy

Tiers define the maximum authority ceiling. Individual permissions determine the actions a person can actually perform. A job title must not automatically confer every permission associated with that title.

### Tier 0 — Super Admin / Platform Owner

The Owner has ultimate governance authority:

- Appoint and remove platform administrators and department heads.
- Create and modify permission templates and maximum authority ceilings.
- Grant or revoke individual permissions, subject to strong authentication and audit.
- Control payment gateway credentials, core security settings, and platform-wide controls.
- View platform-wide financial position, liabilities, risk, and staff audit information.
- Approve exceptional high-value actions and manage emergency continuity arrangements.

The Owner must not be able to silently rewrite or erase historical audit and financial records. Corrections must be represented by new, linked records.

### Tier 1 — Platform Admins

Cross-department operational leadership, not a separate department:

- Coordinate department heads and resolve cross-department incidents.
- Monitor operational queues and service-level performance.
- Reassign priorities and coordinate incident response.
- Perform explicitly delegated second approvals within configured ceilings.
- Pause or suspend task campaigns when authorized.

They do not automatically receive Owner governance, gateway-secret, or unrestricted treasury permissions.

### Tier 2 — Department Heads

Department heads lead a defined function:

- Manage their department's queues, staffing assignments, and service levels.
- Review escalations and perform approvals within their delegated ceilings.
- Grant limited permissions to their own team only when explicitly given delegation authority.
- Report incidents and trends to Tier 1.

A department head cannot grant permissions beyond their own authority or change global permission templates.

### Tier 3 — Specialist Staff

Specialists execute assigned work:

- Process ordinary queue items.
- Review evidence, handle support tickets, or prepare payout requests.
- Escalate exceptions to the appropriate supervisor.
- Access only the member and operational information needed for their work.

### Members

Members remain outside the admin hierarchy and use the member-facing product. Admin access must never be inferred from ordinary membership.

## 4. Departments and responsibility boundaries

Management is an authority tier, not a department.

### Finance & Treasury

**Responsibilities**
- Review eligible withdrawal requests.
- Verify payout destination and payment status.
- Process authorized payouts and batches.
- Reconcile provider responses against internal transaction records.
- Monitor payout queues, failed webhooks, and treasury-related exceptions.

**Restrictions**
- Cannot approve task evidence.
- Cannot alter task reward rules.
- Cannot change gateway credentials unless the Owner explicitly grants a narrowly scoped exceptional permission.
- Cannot unilaterally create or alter member earnings.

### Trust & Safety / Moderation

Initially, Risk & Anti-Fraud can be a specialized function within Trust & Safety, with distinct permissions and queues. It can become a separate department as volume justifies it.

**Moderation responsibilities**
- Review task submissions against published instructions.
- Approve, reject, hold, or escalate submissions using structured reason codes.
- Handle first-level submission appeals.
- Apply authorized warnings and temporary restrictions.

**Risk responsibilities**
- Investigate suspicious patterns across accounts, submissions, and payout destinations.
- Identify possible coordinated task farming and abuse.
- Place cases into a risk-review workflow and recommend holds or further verification.

Device, IP, network, or location signals may only be used if TaskHarbor actually collects them lawfully, securely, and for a defined purpose. Do not invent or assume that such data exists.

**Restrictions**
- Moderators do not process withdrawals or directly edit financial balances.
- Risk flags do not automatically prove misconduct; provide review, evidence, reason codes, and appeal paths.

### Support

**Responsibilities**
- Respond to member enquiries and explain task or withdrawal statuses.
- View relevant member context and read-only transaction history.
- Route disputed submissions to Trust & Safety, payment issues to Finance, and technical issues to Operations.
- Trigger approved account-recovery communications without viewing or setting member passwords.

**Restrictions**
- Cannot change ledger balances, approve payouts, or directly overturn moderation decisions.
- Any “view as member” facility must be read-only, explicitly authorized, visibly indicated, and fully audited.

### Task Operations

**Responsibilities**
- Draft, configure, schedule, publish, update, and pause task campaigns.
- Manage task descriptions, instructions, eligibility, reward configuration, verification requirements, budgets, and capacity limits.
- Monitor task completion, rejection, error, and budget-burn patterns.
- Coordinate with Moderation when instructions create repeated disputes.

**Restrictions**
- Cannot approve their own test submissions.
- Cannot approve withdrawals or alter member ledger entries.
- Cannot grant staff permissions.

## 5. Permission architecture

Use a hybrid model:

1. **Permission templates** provide reusable starting points for roles such as Finance Officer, Moderator, Support Agent, Task Coordinator, and Department Head.
2. **Individual grants and denials** customize a person's access.
3. **Scopes and limits** restrict access by department, action, amount, campaign, or time period.
4. **Delegation rules** define whether a person may grant a permission to another person.
5. **Tier ceilings** prevent anyone from receiving authority above their governance tier.

Illustrative permission keys:

- `finance.withdrawals.view`
- `finance.withdrawals.initiate`
- `finance.withdrawals.approve`
- `finance.payouts.execute`
- `finance.ledger.view`
- `finance.ledger.adjust.request`
- `moderation.submissions.review`
- `moderation.submissions.appeal`
- `risk.cases.view`
- `risk.cases.manage`
- `support.tickets.reply`
- `members.profile.read`
- `tasks.campaign.create`
- `tasks.campaign.publish`
- `tasks.campaign.pause`
- `staff.permissions.grant`
- `staff.permissions.revoke`
- `system.gateway.configure`
- `system.audit.read`

These are examples to validate against existing code, not a final list to hardcode immediately.

### Mandatory permission rules

- Deny by default.
- Check permissions on every protected server request.
- Do not trust role names, browser state, local storage, or client-supplied permission claims.
- Apply individual denials as well as grants; define precedence explicitly.
- A grantor cannot delegate more authority than they possess or exceed their own scope and limits.
- Permission changes must take effect promptly, including for active sessions.
- Temporary grants must have expiry times and be automatically revoked.
- Sensitive permission changes require step-up authentication and audit records.
- A staff member should not simultaneously hold conflicting permissions that create an unsafe financial control loop. In particular, enforce separation between submission approval and payout execution/approval where appropriate to the workflow.

## 6. Financial integrity and approval rules

### Keep financial concepts distinct

TaskHarbor must separately represent:

- **Task budget:** Funds allocated or reserved for a campaign.
- **Member liability:** Amounts the platform owes members.
- **Platform revenue and costs:** Income and expenses used to calculate operating performance.
- **Withdrawable balance:** The amount a member is currently eligible to request under platform rules.
- **Payout status:** The state of a request and its external payment execution.

These values must not be treated as interchangeable.

### Earnings and payout lifecycle

The intended high-level flow is:

1. Operations creates and configures a task campaign.
2. The system checks that its budget is authorized and available before publication.
3. A member submits task evidence.
4. Moderation reviews the evidence and records an approval, rejection, or hold.
5. An approved submission creates the appropriate earning/ledger entry through a controlled server-side workflow.
6. The member's balance is updated according to the existing TaskHarbor accounting rules.
7. The member requests a withdrawal when eligible.
8. Automated checks classify the request for normal processing or risk review.
9. Finance processes authorized requests within its delegated authority.
10. Provider confirmations, failures, reversals, and reconciliation outcomes are recorded.

A moderator must not directly send money. A finance officer must not approve task evidence.

### Maker-checker

For actions designated as sensitive, the person who initiates the action cannot approve their own request.

Apply maker-checker controls to actions such as:
- Manual ledger adjustments.
- Higher-value withdrawal approvals or payout batches.
- Exceptional financial corrections.
- Sensitive permission changes where required by policy.

Thresholds must be configurable by the Owner. The example dollar limits discussed during planning are placeholders, not approved TaskHarbor limits.

Support both individual and cumulative limits so that splitting a large action into smaller requests cannot bypass approval rules. Consider daily, batch, and department ceilings in addition to per-transaction ceilings.

### Ledger rules

- Never edit or delete historical financial transactions to correct an error.
- Use compensating/reversal entries linked to the original transaction.
- Every adjustment must include an initiator, approver where required, reason code, note, timestamp, and references.
- Use database transactions and idempotency controls to prevent duplicate credits or payouts.
- Reconcile internal payout records with provider confirmations; a submitted request is not proof that money was successfully delivered.

### Task budget and solvency guard

Before a task campaign is published or its budget is increased, verify that the required budget is allocated under the platform's approved funding model. Track reserved, committed, consumed, and released amounts. Prevent campaign activity from creating obligations beyond configured limits.

Do not assume a particular escrow or external wallet mechanism until the current financial architecture and funding model have been inspected.

## 7. Risk, quality assurance, and abuse prevention

- Route suspicious withdrawals to a risk hold rather than allowing them to enter the normal payout path.
- Track suspicious patterns across multiple records; do not rely only on single-account checks.
- Provide structured case reasons, evidence references, reviewer notes, and resolution outcomes.
- Introduce blind quality sampling of a configurable proportion of reviewed submissions. The sample rate (such as the discussed 3–5%) is a proposal to validate, not a fixed policy.
- Monitor unusual staff activity such as abnormal approval volume, repeated adjustments, or unusually large exports.
- Alert authorized supervisors when thresholds are crossed; automatic rate-limiting or session restriction must be carefully designed to avoid blocking legitimate work.
- Provide members with clear rejection reasons and a defined appeal process.
- Keep risk signals proportionate, access-controlled, and auditable.

## 8. Approval and escalation framework

Use configurable thresholds and clear ownership rather than sending every exception to the Owner.

### Routine operational actions

Specialist staff may complete ordinary actions within their permission scope and limits. Actions are logged and may be sampled for quality assurance.

### Department-level exceptions

Department heads review exceptions within their delegated authority, including ambiguous submissions, ordinary disputes, and department-level operational issues.

### Cross-department incidents

Platform Admins coordinate incidents affecting multiple functions, such as a failed task campaign affecting many members or a payment provider outage.

### Governance and high-value exceptions

Escalate actions exceeding delegated ceilings, suspected staff misconduct, critical security events, and Owner-reserved decisions to the Super Admin.

### In-platform escalation records

Escalations should be attached to the relevant task, submission, withdrawal, member, or incident. Record:
- Who raised the escalation and when.
- Reason and severity.
- Relevant record references and evidence.
- Current owner and status.
- Decisions, notes, and timestamps.
- Final resolution.

Do not rely on informal messaging as the only record of an operational decision.

## 9. Owner absence and emergency continuity

Support an optional, pre-designated Acting Admin arrangement.

- The Owner explicitly designates the person and the exact emergency powers.
- Activation is time-bound, revocable, and strongly authenticated.
- Emergency permissions have temporary limits and heightened notifications.
- The system records activation, use, expiry, and revocation.
- The Acting Admin cannot change Owner credentials, appoint unrestricted administrators, alter gateway ownership/credentials, or modify/delete audit history.
- Emergency powers expire automatically; they do not silently become permanent permissions.

The precise emergency powers and limits must be approved before implementation.

## 10. Audit, staff security, and offboarding

### Audit trail

Record sensitive actions with actor, action, target, timestamp, reason, relevant before/after values, request/correlation ID, and approval chain.

Audit records should be append-only through normal application interfaces. Corrections should be additional records, not edits to history. Restrict access to audit data and monitor audit access itself.

### Staff session security

- Use server-side authorization on every request.
- Revoke sessions promptly when staff are suspended, removed, or have critical permissions revoked.
- Do not rely on long-lived browser tokens as the source of authorization.
- Require stronger authentication for sensitive actions.
- Review session expiry, renewal, CSRF/origin validation, rate limiting, and login monitoring during the security assessment.

### One-action staff offboarding

A Super Admin offboarding workflow should:
- Disable the staff account.
- Invalidate active sessions.
- Revoke applicable tokens and temporary grants.
- Reassign open queues, tickets, and approvals.
- Preserve the historical staff and audit record.
- Record who performed offboarding and why.

Do not delete historical activity when removing a staff member.

## 11. Admin experience and login views

The administration platform should be a distinct operational command center, consistent with `Admin_UI.md`.

The interface should adapt to authorized capabilities:

- **Super Admin:** Executive command center, platform liabilities, revenue/cost reporting, high-value approvals, critical alerts, governance, and system controls.
- **Platform Admin:** Cross-department queue health, incidents, escalations, and delegated approvals.
- **Finance:** Withdrawal desk, payout batches, reconciliation, provider events, and read-only member ledger context.
- **Trust & Safety:** Submission review, appeals, risk cases, and quality assurance.
- **Support:** Ticket inbox and limited member context.
- **Task Operations:** Campaign inventory, budgets, performance, and task configuration.

Visibility must not be confused with authority. Data returned by APIs must also be scoped; hiding a panel in the browser is not security.

All dashboard figures must come from real, validated records. Mockup figures in design discussions are examples only and must never be presented as live TaskHarbor statistics.

## 12. Monitoring and reporting

Plan for:
- Payment-provider webhook success/failure and delayed-event monitoring.
- Payout queue age and failure rates.
- Task budget consumption and member liability.
- Submission review backlog and appeal outcomes.
- Department service-level performance.
- Security and staff activity alerts.
- Scheduled executive summaries for the Owner.

A weekly Owner digest may summarize financial position, payout volume, task performance, risk outcomes, and department service levels. Build it only after the underlying metrics have agreed definitions and reliable data sources.

## 13. Technical discovery before implementation

Before designing migrations or writing code, inspect the current repository and database.

The implementation agent must report:

1. Existing authentication and session model.
2. Existing admin routes, roles, and authorization middleware.
3. Existing user, task, submission, wallet, ledger, and withdrawal tables/models.
4. Existing payment-provider integrations and webhook handling.
5. Existing audit or activity logs.
6. Existing database transaction and idempotency patterns.
7. Current tests and deployment configuration.
8. Which parts of this target design already exist, partially exist, or are missing.

Then propose a compatibility plan. Reuse and extend existing systems where safe. Do not create duplicate users, wallets, ledgers, payment flows, or authentication systems.

### Candidate data model areas

The following are conceptual areas to map to the existing schema, not instructions to create duplicate tables blindly:

- Departments and department membership.
- Permission definitions and permission templates.
- Individual permission grants/denials, scopes, limits, and expiry.
- Delegation authority.
- Maker-checker requests and approvals.
- Append-only audit events.
- Escalations and operational incidents.
- Risk cases and review outcomes.
- Task budget reservations and campaign budget movements.
- Staff sessions, temporary emergency grants, and offboarding records.

The technical proposal should identify which existing tables can be extended, which new tables are genuinely needed, the relationships and constraints, and a safe migration/backfill strategy.

## 13A. Threat model and mandatory security controls

The preliminary threat model identified the following **hypothetical architectural threats**. They are not verified vulnerabilities; Phase 0 must establish whether any corresponding weakness exists in the current system.

### Priority threat scenarios

| Threat | Required design control | Phase |
|---|---|---|
| Member or low-privilege staff accessing admin APIs | Deny-by-default server-side authorization on every protected route; derive actor identity from verified server-side authentication state | 1 |
| Duplicate earnings or withdrawals through concurrent requests | Atomic database transactions, concurrency controls, unique idempotency constraints, and state-transition validation | 3 |
| Forged or replayed payment webhooks | Verify provider signatures, deduplicate provider event IDs, validate transaction references and amounts, and reconcile provider status before final settlement | 3 |
| Multi-account task abuse and duplicate evidence | Proportionate risk signals, duplicate-evidence detection where appropriate, velocity checks, human investigation, and appeal paths | 5 |
| Moderator/member collusion | Separation of duties, controlled queue assignment, secondary QA sampling, conflict-of-interest checks where reliable signals exist, and staff anomaly monitoring | 1, 4, 5 |
| Finance staff redirecting or splitting payouts | Lock destination details after request, maker-checker controls, cumulative and batch limits, immutable approval snapshots, and destination-change audit | 3 |
| Department Head abusing delegation | Server-enforced authority ceilings, scopes, expiry, conflict rules, and alerts for sensitive permission changes | 1, 2 |
| Compromised administrator or Acting Admin | Strong MFA, step-up authentication, prompt session revocation, tightly scoped emergency permissions, expiry, and alerts | 1, 6 |
| Audit log tampering | Append-only application behavior, restrictive database privileges, protected backups or external log retention where feasible, and integrity verification | 1, 8 |
| Database credential exposure or injection | Parameterized queries, secret management, least-privilege database roles, secure CORS/CSRF controls, sanitized errors, and secret scanning | 0, 1, 8 |

### Non-negotiable security principles

- A maker must never approve their own sensitive request.
- Core separation-of-duties restrictions must be enforced by the server and must not be bypassable through ordinary permission grants. Any exceptional policy must be explicit, narrowly scoped, independently approved where possible, and audited.
- A payout destination must not be silently changed after a withdrawal request is submitted. Any legitimate correction requires a controlled member-verification and re-approval workflow.
- Transaction limits must account for cumulative activity and batching, not only individual transaction size.
- Webhook signatures and event idempotency are primary controls. IP allowlisting may be used as supplementary defense only where the provider supports stable, documented source ranges; it must not replace cryptographic verification.
- Device, IP, subnet, payout-destination, and duplicate-evidence signals are risk indicators, not proof. Use them only when the data is actually and lawfully available, restrict access, and provide human review for consequential decisions.
- Do not mandate campaign-fund reservation at task claim by default. First establish the actual task lifecycle, cancellation/expiry rules, funding model, and when a payable obligation is created. Then choose a reservation point that prevents over-commitment without unnecessarily locking funds.
- Do not assume a specific double-entry implementation, external escrow arrangement, or provider capability exists. Phase 0 must inspect the current accounting model and provider documentation before selecting implementation details.
- Emergency pause controls should have independently configurable scopes, at minimum distinguishing payout execution from task submissions/campaign activity.

### Financial release gate

TaskHarbor must not enable real-money payout execution until the Owner-approved release checklist confirms, at minimum:

1. Server-side authorization and staff session revocation are tested.
2. Ledger mutations are atomic, traceable, and protected against duplicate or concurrent execution.
3. Maker-checker and separation-of-duties rules are enforced server-side.
4. Provider webhook authenticity, replay protection, idempotency, and settlement verification are tested.
5. Payout destination changes are controlled and auditable.
6. Cumulative and batch limits are enforced.
7. Reconciliation and failure/reversal procedures are tested.
8. Audit records are protected and recoverable.
9. Emergency payout pause and incident response are tested.
10. The Owner has reviewed and explicitly approved the release.

## 14. Recommended implementation phases

Implementation must be incremental. Each phase starts with a review of the existing implementation, has explicit deliverables, and ends with tests and an approval checkpoint. A phase may be split into smaller pull requests. Do not skip a dependency simply to reach a visible UI feature sooner.

### Phase 0 — Repository, database, and workflow discovery

**Purpose:** Establish what already works before changing anything.

**Work**
1. Confirm the current state of `ai-development`, `main`, open pull requests, and the working tree.
2. Trace authentication, sessions, admin routes, middleware, and current role checks.
3. Map existing users, departments (if any), tasks, submissions, wallets, ledger entries, withdrawals, payment integrations, webhooks, and audit/activity records.
4. Trace the real lifecycle of task approval, member earnings, withdrawal requests, payout execution, failures, and reversals.
5. Identify existing UI/API contracts owned or being changed by the UI/UX collaborator.
6. Review current tests, environment configuration, migrations, deployment process, and rollback options.
7. Classify every target feature as **already present**, **partially present**, **missing**, or **unsafe/needs redesign**.

**Deliverables**
- Current-state architecture and data-flow map.
- Feature-by-feature gap analysis against this document and `Admin_UI.md`.
- List of affected files, routes, tables, and integrations.
- Risk register prioritizing authorization, financial integrity, and data-loss risks.
- Proposed migration sequence and test plan.

**Gate / exit criteria**
- Owner reviews and approves the proposed technical plan.
- No application code or database changes are made in this phase.

### Phase 1 — Security and authorization foundation

**Purpose:** Ensure every privileged action is protected before expanding staff functionality.

**Work**
1. Define a permission catalogue with stable keys and clear descriptions.
2. Define tier ceilings and department scopes.
3. Implement or extend permission templates, individual grants and denials, expiry, limits, and delegation rules.
4. Define precedence when a template, individual grant, and individual denial overlap.
5. Add server-side authorization middleware/helpers and apply them to every existing admin and sensitive endpoint.
6. Ensure authorization is evaluated against current server-side records, not trusted from browser state or long-lived token claims.
7. Make permission revocation and staff suspension invalidate or block active sessions promptly.
8. Harden authentication/session protections identified in Phase 0, including CSRF/origin validation, login rate limiting, session expiry, and step-up authentication for sensitive actions.
9. Add audit events for permission grants, denials, delegation, role/tier changes, and authentication/security events.

**Deliverables**
- Permission catalogue and authority rules.
- Permission data model and migration plan.
- Central authorization service/middleware.
- Security test suite for direct API access and privilege escalation.
- Documented permission-administration workflow.

**Gate / exit criteria**
- Default access is denied.
- Tests prove that changing URLs, request bodies, browser state, or client-side roles cannot grant privileges.
- A revoked or suspended staff member loses protected access promptly.
- No staff-management UI is treated as a substitute for backend enforcement.

### Phase 2 — Staff governance and administration

**Purpose:** Give the Owner safe control over people, departments, and delegated authority.

**Work**
1. Implement the staff directory and staff status lifecycle.
2. Add department membership and department-head assignments.
3. Add Tier 0–3 authority ceilings without making job titles equivalent to unrestricted permissions.
4. Build permission-template management for the Owner.
5. Build individual permission grants/denials, scopes, caps, expiry, and delegation controls.
6. Prevent delegation beyond the grantor's own authority, scope, or limits.
7. Add a staff activity and permission-change history.
8. Implement staff offboarding: disable account, revoke sessions/tokens and temporary grants, reassign open work, and preserve historical records.
9. Coordinate UI/API contracts with the UI/UX collaborator before changing shared interfaces.

**Deliverables**
- Staff and department administration.
- Permission-template and individual-access management.
- Staff activity history.
- Offboarding workflow and tests.

**Gate / exit criteria**
- The Owner can appoint and remove staff and define authority ceilings.
- Department heads can manage only the team and permissions explicitly delegated to them.
- Offboarding removes access without deleting audit or financial history.

### Phase 3 — Department workspaces and operational workflows

**Purpose:** Prepare department workspaces and safe operational workflows while preserving cross-department coordination. Sensitive financial and submission-to-earnings actions must remain disabled or safely gated until Phase 4 controls have passed their tests.

**Work**
1. Establish scoped work queues and workspace foundations for Finance, Trust & Safety/Moderation, Support, and Task Operations. Initially expose only read-only or non-financial actions whose safety is already established.
2. Design and implement task and submission review states, structured reasons, holds, appeals, and escalation ownership based on the existing workflow. Do not activate approval actions that create member earnings until the Phase 4 financial transition controls are complete.
3. Implement support ticket routing to the correct department.
4. Implement campaign drafting, review, scheduling, publishing, editing, and pausing with scoped permissions.
5. Add in-platform escalation records linked to the relevant task, submission, withdrawal, member, or incident.
6. Add department-level queue assignment, priority, status, and service-level tracking.
7. Ensure no department can perform another department's restricted actions merely because it can see a record.
8. Build role-appropriate admin navigation and data-scoped APIs in coordination with the UI/UX collaborator.

**Deliverables**
- Department-specific workspaces and queues.
- Task/submission review and appeal workflow.
- Support routing and operational escalation workflow.
- Task campaign operations workflow.
- API/UI permission matrix.

**Gate / exit criteria**
- Department workspace foundations and safe non-financial workflows are tested.
- Sensitive moderation-to-credit and payout actions remain disabled until Phase 4 is complete and explicitly enabled.
- Staff can complete their assigned daily work without Owner intervention for routine cases.
- Cross-department handoffs preserve context and an auditable history.
- Server tests prove department boundaries and record-level data scoping.

### Phase 4 — Financial controls and accounting integrity

**Purpose:** Establish and verify the financial backend controls before enabling sensitive financial or submission-to-earnings actions in department workspaces.

**Work**
1. Map the existing wallet, ledger, earnings, withdrawal, and provider transaction models; reuse them where safe.
2. Document the authoritative lifecycle and state transitions for earnings and withdrawals, including allowed transitions, failure states, reversals, and actor permissions.
3. Separate task budgets, member liabilities, withdrawable balances, platform revenue/costs, and payout statuses in reporting and business logic.
4. Add configurable per-transaction, cumulative, daily, batch, and department approval limits.
5. Implement maker-checker requests so the initiator cannot approve their own sensitive action.
6. Add manual ledger-adjustment requests with reason codes, notes, approval chains, and compensating entries.
7. Add idempotency and concurrency protections against duplicate credits, duplicate payout execution, and simultaneous approval races. Use database-enforced uniqueness and atomic state transitions appropriate to the verified schema.
8. Add campaign budget reservation and solvency checks before publishing or increasing a task budget.
9. Improve payout-provider status handling, cryptographic webhook verification, event replay/deduplication, failure handling, reconciliation, and retry safety. Confirm provider capabilities before relying on features such as idempotency keys or IP allowlists.
10. Add audit coverage for every financial state transition and approval.

**Deliverables**
- Financial lifecycle/state-transition specification.
- Configurable approval policy and maker-checker workflow.
- Budget reservation/solvency controls.
- Reconciliation and exception-handling workflow.
- Accounting invariants and automated tests.

**Gate / exit criteria**
- No historical ledger transaction is silently edited or deleted; corrections use linked compensating entries.
- Duplicate and concurrent requests cannot create duplicate credits or payouts.
- Splitting transactions cannot bypass cumulative limits.
- A payout is not marked successful without reliable provider confirmation/reconciliation.
- Campaign reservation timing is justified by the verified task lifecycle and funding model; funds are not reserved at claim time by default without that justification.
- Tests verify ledger consistency, authorization, approval separation, concurrency, and failure recovery.
- Only after this gate passes may the relevant Phase 3 workspace actions be enabled.

### Phase 5 — Trust, risk, appeals, and quality assurance

**Purpose:** Detect coordinated abuse while ensuring fair and explainable moderation.

**Work**
1. Define risk-case types, evidence references, statuses, ownership, and resolution outcomes.
2. Add a dedicated risk-review queue, initially within Trust & Safety if appropriate.
3. Route suspicious withdrawals to a risk hold without allowing the risk flag itself to alter the ledger or execute a payout.
4. Add pattern-based investigation across accounts, submissions, campaigns, and payout destinations using only data TaskHarbor actually collects and is authorized to use.
5. Add structured member appeals and escalation to a different reviewer where practical.
6. Implement configurable blind quality sampling for approved and rejected submissions.
7. Add staff activity anomaly alerts for unusual review volumes, repeated adjustments, and unusual data exports.
8. Define human review and false-positive handling before introducing automated restrictions.

**Deliverables**
- Risk-case workflow and queue.
- Appeals and quality-sampling workflow.
- Staff anomaly monitoring rules and alert routing.
- Privacy and data-access review.

**Gate / exit criteria**
- Risk flags are explainable, reviewable, and appealable where appropriate.
- Risk staff cannot bypass Finance controls or directly alter member balances.
- Quality samples and staff alerts are auditable.
- No device, IP, location, or other signal is assumed to exist unless verified in the current product and approved for use.

### Phase 6 — Continuity and emergency controls

**Purpose:** Keep essential operations safe when the Owner is unavailable or a platform incident occurs.

**Work**
1. Define which actions can be paused independently: task campaigns, withdrawals/payout execution, registrations, or the whole service.
2. Define who can activate each pause and the conditions for resuming service.
3. Design Acting Admin designation, activation, expiry, revocation, and emergency ceilings.
4. Require strong authentication, reason capture, heightened alerts, and detailed audit for emergency activation and use.
5. Permanently reserve Owner credentials, unrestricted administrator appointment, gateway ownership/credentials, and audit-history integrity from Acting Admin powers.
6. Test expiry, revocation, Owner return, and recovery from partial system/provider outages.

**Deliverables**
- Emergency-control policy and permission matrix.
- Acting Admin / Break-Glass workflow, if approved.
- Incident and recovery runbooks.

**Gate / exit criteria**
- Emergency permissions are limited, time-bound, revocable, and automatically expire.
- Emergency controls cannot silently grant permanent governance powers.
- Pause and recovery procedures are tested before release.

### Phase 7 — Monitoring, reporting, and operational readiness

**Purpose:** Give each authority level accurate information without exposing unnecessary data.

**Work**
1. Define the source and calculation for every KPI before displaying it.
2. Add payment webhook/provider health, delayed events, payout failures, and reconciliation monitoring.
3. Add queue age, backlog, task budget consumption, member liability, appeals, and department service-level metrics.
4. Build dashboards that expose only the data each permission scope allows.
5. Add the weekly Owner digest only after its financial and operational metrics are validated.
6. Add alert ownership, severity, acknowledgement, escalation, and resolution tracking.
7. Document staff procedures, support runbooks, incident response, and financial exception handling.

**Deliverables**
- Metric definitions and data-source map.
- Operational and executive dashboards.
- Provider-health and queue alerts.
- Runbooks and staff operating procedures.

**Gate / exit criteria**
- No mockup or placeholder values appear as live statistics.
- Dashboard totals reconcile to authoritative records.
- Staff see only the data needed for their responsibilities.
- Alerts have clear owners and resolution paths.

### Phase 8 — Full verification and controlled release

**Purpose:** Prove that the combined system works safely before release.

**Work**
1. Run unit, integration, API authorization, workflow, and regression tests.
2. Test each tier and department against both allowed and forbidden actions.
3. Test maker-checker conflicts, threshold boundaries, transaction splitting, concurrency, retries, and provider failures.
4. Test staff suspension, permission revocation, offboarding, emergency expiry, and audit completeness.
5. Test data migrations against a copy of representative data and verify rollback procedures.
6. Perform security review of admin endpoints, session handling, data scoping, and sensitive logs.
7. Conduct user acceptance testing with the Owner and designated collaborators.
8. Release in a controlled environment first; verify monitoring and rollback before any production release.

**Deliverables**
- Test report with pass/fail results and unresolved issues.
- Security and accounting review checklist.
- Migration and rollback evidence.
- Release notes and operational handover.

**Gate / exit criteria**
- No unresolved critical authorization, data-loss, or financial-integrity defects.
- Migration and rollback procedures are verified.
- Owner explicitly approves the release.
- Production deployment occurs only with explicit authorization.

### Cross-phase working rules

- Each phase should be broken into reviewable pull requests with a narrow scope.
- Do not combine unrelated permission, finance, and UI changes into one large change.
- Keep UI/UX work coordinated through agreed API contracts; do not let the interface become the security boundary.
- Preserve existing working member flows unless a documented defect requires a change.
- For every phase, report changed files, schema changes, tests run and results, remaining risks, and rollback instructions.
- If discovery shows that a prerequisite is missing or a proposed feature conflicts with the current architecture, stop and present the options before proceeding.

## 15. Branch, collaboration, and release rules

- Treat this document and `Admin_UI.md` as planning references.
- The UI/UX collaborator owns visual design and should coordinate before shared API or business-logic changes.
- Backend/security implementation should proceed on `ai-development`, after checking its current state.
- Do not make application changes on `main` as part of the implementation work.
- Do not overwrite or redesign existing flows without first understanding their current behaviour and dependencies.
- Do not deploy to production or staging without explicit approval.
- Report changed files, migrations, tests run, test results, known risks, and rollback approach for each implementation phase.

## 16. Acceptance criteria for the overall system

The architecture is not complete until:

- Admin and member experiences are separate.
- Every privileged API action is authorized server-side.
- Permissions support templates, individual overrides, scopes, limits, expiry, and safe delegation.
- Tier ceilings prevent privilege escalation.
- Staff cannot approve their own maker-checker requests.
- Task approval and payout execution are separated.
- Historical ledger and audit records cannot be silently rewritten.
- Financial corrections use traceable compensating entries.
- Campaign budgets and member liabilities are independently tracked.
- Escalations have ownership, status, evidence, and resolution history.
- Staff offboarding revokes access and preserves history.
- Sensitive actions require appropriate authentication and produce audit events.
- All displayed operational and financial metrics are sourced from real data.
- Automated tests cover both permitted and forbidden actions.

---

## 17. Immediate instruction to the implementation agent

**Do not start coding from this document alone.**

First inspect the current TaskHarbor repository and database. Compare the existing implementation with this target architecture. Return:

1. A current-state architecture summary.
2. A gap analysis grouped by phase.
3. Existing files, routes, and database tables likely to be affected.
4. A proposed permission and data model that reuses existing structures where possible.
5. Security and financial risks that should be addressed first.
6. A staged implementation plan with tests and rollback considerations.

Wait for approval before making application code changes or deploying.

**The goal is to strengthen TaskHarbor's existing foundation—not replace working systems unnecessarily.**

---

## 18. Backend architecture and end-to-end workflow specification

**Status:** Target architecture and design guidance; not evidence of existing implementation.  
**Target hosting:** Zoho Catalyst AppSail and Neon PostgreSQL, subject to Phase 0 verification.  
**Proposed admin address:** `https://admin.taskharbor.cc.cd`. This hostname is a design proposal, not a claim that DNS, hosting, or the application has been configured.

### 18.1 Architecture decision

Use a **modular monolith** initially. Keep the member-facing application and administration interface separate, while reusing the existing backend domain services and database wherever safe. Do not create parallel member, task, submission, wallet, ledger, or payment systems.

The target component boundaries are:

1. Member frontend: member authentication, task discovery, participation, evidence submission, balances, and withdrawal requests.
2. Admin frontend: staff authentication, permission-aware navigation, department workspaces, queues, governance, and reporting.
3. AppSail HTTP/API layer: thin route adapters, input validation, correlation IDs, rate limits, origin/CSRF checks, and standardized errors.
4. Authentication and authorization: separate member and staff identity/session contexts; staff MFA and server-side permission evaluation on every protected admin request.
5. Shared domain services: existing task, submission, wallet/ledger, withdrawal, payout, risk, governance, audit, and notification capabilities, extended rather than duplicated.
6. Data-access layer: parameterized queries and explicit PostgreSQL transactions with documented lock ordering and constraints.
7. Background workers: durable, idempotent jobs coordinated through PostgreSQL rather than process-local memory.
8. Webhook boundary: provider-specific signature verification, replay protection, event deduplication, and state-transition validation.
9. External integrations: payment providers, email/alerts, and object storage where already supported and required.

The member interface must not call admin endpoints. The admin interface must not be trusted to enforce permissions itself. A shared backend does not mean shared authority: every request must be authorized for its actor, action, scope, and target record.

### 18.2 Admin authentication and request pipeline

The proposed admin API namespace is `/api/v1/admin/*`; member routes remain under `/api/v1/member/*`; provider callbacks are isolated under `/api/v1/webhooks/*`. These are proposed route conventions and must be reconciled with existing routes in Phase 0.

For protected admin requests, apply these checks in a consistent order:

1. Validate request origin and applicable CSRF protection; assign or validate a correlation/request ID and apply rate limits.
2. Authenticate the server-side staff session; confirm the staff account is active, the session is not revoked or expired, and MFA requirements are satisfied.
3. Confirm the session's permission version is current, or otherwise re-evaluate permissions against current server-side records.
4. For sensitive operations, require recent step-up authentication.
5. Evaluate permission, department/resource scope, delegation ceiling, monetary limits, and separation-of-duties rules.
6. Execute the domain operation through a shared service and a database transaction where state changes must be atomic.
7. Write the required audit record and return a standardized result.

Use secure, HTTP-only, Secure, appropriately scoped SameSite cookies for staff sessions where compatible with the deployed domain topology. Host-only admin cookies are preferred. Domain separation, CORS, or hidden UI controls are not substitutes for authentication, CSRF protection, and server-side authorization. Complete the MFA challenge before treating a staff login as authenticated.

### 18.3 Staff and permission lifecycle

Retain the four authority tiers and department boundaries in Sections 3–5. Implement permission templates plus individual grants/denials, scopes, ceilings, expiry, and controlled delegation. Deny by default; define precedence explicitly, with explicit denials taking precedence over grants. A grantor must not delegate authority beyond their own tier, scope, limits, or delegation rights.

Permission expiry and revocation must be enforced during each request. Scheduled cleanup is housekeeping only and must never be the security control. Suspension/offboarding must disable the account, invalidate active sessions and temporary grants, reassign open work, and preserve staff history and audit records.

### 18.4 Core operational workflows

The following are target state transitions. Phase 0 must map them to existing TaskHarbor behaviour before any schema or route is changed.

**Campaign lifecycle**
- Operations drafts and configures a campaign.
- The system validates eligibility, reward rules, capacity, and an authorized funding allocation.
- Required approvals are obtained before publication.
- Publishing reserves or commits campaign capacity according to the verified funding and participation model.
- Campaigns can be paused or closed without erasing historical submissions or financial records.

**Member task participation**
- A member claims or starts a task only when the campaign is active and eligibility rules pass.
- If the product uses claim reservations, reserve capacity atomically and assign an expiry to the claim.
- Submission changes the reservation into a submitted/pending-review state; a submitted task awaiting moderation must not be expired by the claim-expiry worker.
- Duplicate active claims and duplicate submissions must be prevented according to the actual task rules.

**Submission review and earnings**
- A moderator reviews evidence against published task requirements and records a structured decision and reason.
- Approval and the resulting earning/ledger posting must be one controlled, idempotent financial transition.
- Rejection releases any applicable campaign reservation.
- If QA is required before credit, keep the reward pending until the additional review is complete. If post-credit QA is later adopted, corrections must use an authorized compensating transaction and a fair member-notification/appeal process.
- Reviewers must not review their own campaign or submissions where a verified conflict of interest exists. Do not treat shared IP/device/network signals alone as proof of a personal relationship or misconduct.

**Withdrawal request**
- A member requests a withdrawal through the existing member-facing flow.
- In one database transaction, verify eligibility and available funds, place the amount into a locked/pending-withdrawal state, create the withdrawal record, and persist an idempotency key.
- Snapshot the approved payout destination securely; subsequent destination changes must not silently alter an existing request.
- Risk holds and payout pauses must prevent dispatch without incorrectly releasing locked funds.

**Payout approval and dispatch**
- Finance reviews eligible requests under its scoped permissions and configured per-transaction, cumulative, daily, and batch limits.
- Maker-checker applies when policy requires a second approver; initiator and approver must be different people.
- Create a durable payout-dispatch instruction in a transactional **outbox** in the same database transaction that authorizes dispatch.
- A worker claims the outbox item, sends the provider request using a stable provider idempotency key/reference where supported, and records the response.
- If the provider call times out or the process crashes, retain the funds as locked and reconcile provider status before retrying. Never assume that a timeout means failure.
- A payout is settled only after reliable provider confirmation and internal reconciliation.

**Webhook and reconciliation**
- Verify provider signatures using the provider's documented method, validate timestamps/replay windows where supported, and deduplicate provider event IDs.
- Apply events through the same idempotent state-transition service used by polling/reconciliation jobs.
- Reject or safely quarantine invalid, duplicate, stale, or out-of-order events; never allow a late event to regress a terminal state.
- Reconcile internal payout records against provider status/settlement reports and investigate variances.

**Failures and refunds**
- Refund/release locked funds only after a definitive provider failure or an authorized reconciliation decision.
- Use a compensating ledger transaction linked to the original withdrawal; do not edit the original transaction.
- Unknown/pending provider outcomes remain locked until resolved.

**Appeals and escalations**
- Members may appeal eligible moderation decisions within a defined window.
- Appeals should be reviewed independently where practical.
- If an appeal overturns a rejection, use a controlled earning-credit path. If the original campaign allocation is exhausted, route the case for an approved funding decision rather than silently creating an unfunded obligation.
- Escalations must record severity, reason, evidence, owner, status, decisions, timestamps, and resolution.

### 18.5 API groups (proposed)

Keep APIs grouped by domain and enforce permissions at the service/resource level, not just at the route:

- `/api/v1/admin/auth`: staff login, MFA, step-up, session inspection, logout.
- `/api/v1/admin/staff` and `/departments`: staff lifecycle, team assignment, offboarding.
- `/api/v1/admin/permissions`: permission catalogue, templates, overrides, delegation, maker-checker decisions.
- `/api/v1/admin/tasks`: campaign drafting, review, publishing, pausing, performance.
- `/api/v1/admin/submissions`: review queues, evidence, decisions, QA and appeals.
- `/api/v1/admin/finance`: scoped wallet/ledger views, reconciliation, adjustment proposals.
- `/api/v1/admin/withdrawals` and `/payout-batches`: withdrawal review, batch preparation, approval, dispatch.
- `/api/v1/admin/risk` and `/escalations`: cases, holds, investigations, routing and resolution.
- `/api/v1/admin/audit` and `/system`: audit search, system controls and approved continuity functions.
- `/api/v1/member/*`: existing member capabilities, extended only where discovery proves necessary.
- `/api/v1/webhooks/*`: isolated provider callback endpoints.

The route names and permission keys are illustrative until existing API contracts are inspected. Validate request schemas, enforce idempotency for retryable mutations, use stable error codes, and scope returned data as well as visible UI.

### 18.6 Financial accounting and invariants

Before implementation, define one authoritative accounting model and map the current wallet/ledger to it. The target principles are:

- Prefer a balanced double-entry journal: every posted financial transaction has debit and credit postings that balance per currency. The exact chart of accounts and migration approach must be designed from the verified existing model.
- Store money in integer minor units with an explicit currency; do not use floating-point arithmetic for balances.
- The ledger is the authoritative financial history. Wallet balances are cached/materialized summaries updated atomically with ledger postings and regularly reconciled.
- Historical financial records are append-only through normal application paths. Corrections are new, linked compensating transactions.
- Distinguish campaign allocations/commitments, campaign reservations, campaign spend, member liabilities, withdrawable balances, platform revenue/costs, payout state, and actual treasury cash/provider balances.
- Define and test accounting invariants per currency. Do not assume that a wallet cache alone proves solvency.
- Use atomic transactions, unique idempotency constraints, state-transition guards, and concurrency tests. Establish one global lock-order policy based on actual workflows and verify it to avoid deadlocks.
- Do not treat a campaign budget value as proof that the corresponding funds are held or available.

### 18.7 Campaign funding and treasury policy — Owner decisions confirmed

The Owner has confirmed the following target business rules:

1. **Hybrid funding:** Campaigns may be funded by TaskHarbor's own treasury, advertisers/clients, and partner companies.
2. **Pre-funding by default:** Advertisers/clients and partners must pay before their campaign is published. TaskHarbor verifies receipt before activation. Credit/post-payment arrangements are excluded from the initial model and may be considered later for trusted clients by explicit policy.
3. **Separate accounting categories:** Maintain distinct ledger/accounting treatment for:
   - Client/partner campaign funds, restricted to their intended campaigns and purposes.
   - TaskHarbor treasury funds, including funds allocated to TaskHarbor-owned campaigns.
   - Member earnings liabilities.
   - Operating funds for salaries, hosting, marketing, and other business expenses.
4. **No commingling in the accounting model:** These categories must remain distinguishable in the financial records. This is an accounting/control requirement; it does not claim that separate bank accounts or legally constituted escrow accounts already exist. Phase 0 must verify the actual provider/bank arrangements and any applicable legal requirements.
5. **Unused campaign funds:** At campaign close, the client/partner may choose either a refund of the unused amount or an account credit for a future campaign. Record the choice, amount, approval, and resulting refund/credit transaction.

The following details remain to be designed during Phase 0 before implementation: funding verification and settlement evidence; whether funds are held in separate external accounts or tracked through controlled sub-ledgers; allocation/release authority and approval limits; treatment of fees, chargebacks, cancellations, and disputes; insufficient-funding and exhausted-budget handling; reserve/liquidity policy; and applicable legal/accounting requirements.

Do not describe campaign funds as escrow or as physically segregated unless the actual provider/bank arrangement and legal basis have been verified. Always distinguish accounting liabilities from cash actually available to pay them.

### 18.8 Background jobs and durability

AppSail may run multiple instances or restart. Jobs must therefore coordinate through durable database state, leases, or suitable PostgreSQL locking—not process-local flags.

Candidate jobs include:
- Expire eligible unsubmitted task claims and release their reservations.
- Poll uncertain/stale payout states and reconcile them before retrying.
- Reconcile wallet summaries against ledger postings and campaign invariants.
- Enforce session/permission expiry during requests and clean up expired records asynchronously.
- Monitor escalation SLAs and moderation backlog.
- Generate risk-review candidates from lawful, verified signals.
- Produce Owner reporting only after metric definitions and data sources are approved.

Every job needs idempotent state transitions, bounded batches, retry/backoff policy, observability, and crash recovery. The job scheduler itself must not be assumed to be single-instance.

### 18.9 Emergency pause semantics

Emergency controls must have independent scopes, such as:
- Stop new withdrawal requests.
- Stop queued, not-yet-dispatched payout instructions.
- Stop new payout dispatches.
- Stop new task claims/submissions or pause selected campaigns.
- Pause selected platform functions or the whole service only when explicitly designed.

A pause cannot reliably cancel a payment already accepted by an external provider. Preserve and reconcile already-dispatched payments. Require step-up authentication, explicit reason, clear impact preview, audit, and out-of-band alerts. Define who can activate and resume each scope.

### 18.10 Failure handling and recovery

- **Neon unavailable:** fail closed for protected mutations; do not perform financial state changes outside the database transaction. Pause new payout dispatches until database integrity and provider state can be checked.
- **AppSail restart:** rely on committed database state and durable outbox/jobs; recover uncommitted work safely.
- **Provider timeout/unknown response:** keep funds locked, query provider using the stable merchant reference, and do not retry blindly.
- **Duplicate/out-of-order webhook:** deduplicate and enforce monotonic, validated state transitions.
- **Worker crash:** lease expiry and idempotent reprocessing recover uncompleted work.
- **Session revoked mid-operation:** already committed transactions remain auditable; new requests fail authorization. Define cancellation/approval semantics for queued actions.
- **Incompatible migration/deployment:** use expand-and-contract/additive migrations, health/readiness checks, tested rollback, and explicit release approval.

### 18.11 Required verification before sensitive release

Before enabling real-money earning credits or payout execution, test at minimum:
- Direct API access attempts by unauthorized members/staff and cross-department data access.
- Permission revocation, suspension, MFA, CSRF/origin, and step-up controls.
- Duplicate submissions, concurrent approvals, reservation expiry races, and campaign budget over-allocation.
- Ledger balance invariants, wallet reconciliation, duplicate credits, withdrawal locking, and compensating refunds.
- Maker-checker, SoD, single/cumulative/batch limits, and transaction-splitting attempts.
- Outbox retries, provider timeouts, duplicate/out-of-order webhooks, polling, and reconciliation.
- Emergency pause behavior for queued versus already-dispatched payments.
- Appeals, post-credit correction policy if used, and exhausted campaign funding.
- Backup/restore, migration rollback, audit completeness, and regression of existing member flows.

No real-money payout execution should be enabled until the Owner-approved financial release gate in this plan has passed.

### 18.12 Campaign revenue model — Owner decision confirmed

TaskHarbor will use a **combined campaign revenue model**. Depending on the campaign and service provided, revenue may include:
- A fixed campaign setup, publishing, or management fee; and
- A percentage-based commission on the campaign budget or other explicitly defined campaign value.

The two components may be charged together where both are justified and disclosed, or selectively where the commercial arrangement calls for only one. The applicable fee basis, calculation, timing, taxes, refunds, and any partner-specific terms must be stated before the client/partner funds or approves a campaign. Do not deduct fees silently from restricted campaign funds or member earnings; record fees as distinct, authorized transactions with clear accounting treatment. Exact rates, minimums, fee caps, and whether particular campaign categories use one or both components remain open for a later Owner decision. This decision defines the revenue model, not the prices.

### 18.13 Client-initiated campaign cancellation — Owner decision confirmed

When a client cancels a campaign after members have begun performing tasks, apply this order:

1. **Stop the campaign:** Prevent new participation and task claims, while preserving records and handling already-submitted work.
2. **Settle completed work:** Review and pay members for all legitimately completed and approved tasks under the campaign's rules. Do not treat unperformed or unapproved work as payable, but preserve valid pending submissions for fair review.
3. **Calculate the refundable balance:** After member payments and any other properly documented campaign obligations have been settled or reserved, calculate the remaining client-funded balance.
4. **Refund the client:** Return the remaining refundable funds, less a fixed cancellation fee of **UGX 5,000**, which is retained by TaskHarbor. This fee is deducted only after legitimately completed and approved member tasks have been paid and other valid campaign obligations have been settled or appropriately reserved. It must never be deducted from member earnings.
5. **Record the settlement:** Keep an auditable breakdown of campaign funding received, member payments, outstanding obligations/reserves, the cancellation fee, and the final refund, with linked ledger transactions and refund evidence.

Member earnings legitimately earned through completed and approved work take priority in the cancellation settlement. Do not silently deduct the cancellation fee from member earnings or charge the client for unperformed work beyond the disclosed fee and properly attributable costs. Do not issue a final refund while valid submitted work or other campaign obligations remain unresolved; reserve the amount needed until those obligations are decided. The cancellation fee is fixed at UGX 5,000, not a percentage of the campaign budget or refundable balance, and is retained by TaskHarbor as cancellation-fee revenue. If the remaining client funds after member settlement and valid obligations are insufficient to cover the fee, do not take the shortfall from member earnings; the shortfall/waiver treatment must be defined in campaign terms. The detailed treatment of disputed submissions, chargebacks, taxes, provider fees, and refund timing must be specified in the campaign terms and Phase 0 financial design.


**Cancellation before any member completes a task:** If the client cancels before any member has legitimately completed a task, TaskHarbor deducts the fixed **UGX 5,000** cancellation fee from the campaign funds and refunds the entire remaining balance to the client. The UGX 5,000 fee is retained by TaskHarbor as its cancellation fee/revenue. No member task payments are due in this scenario. This rule applies even where the campaign was funded but no task was completed; record the fee deduction and refund as separate auditable transactions.

**Cancellation window and exceptional cancellations — Owner decision confirmed:** A client may request cancellation within **7 calendar days after agreeing with TaskHarbor to host the campaign**. After that 7-day window, cancellation is not permitted as a matter of routine. TaskHarbor may consider cancellation only where the client presents strong, valid reasons; approval is discretionary and must be documented with the reason, evidence, decision-maker, and settlement calculation. If an exceptional cancellation is approved, the cancellation settlement rules above still apply: settle legitimate member earnings and other valid obligations first, retain the fixed UGX 5,000 cancellation fee from the remaining client funds, then refund the balance. Where no member has completed a task, deduct the UGX 5,000 fee and refund the rest. The campaign agreement must clearly state when the 7-day period begins, how a cancellation request is submitted, and that requests after the window require exceptional approval. Do not promise or imply that a client can cancel after the window merely by paying the fee. The 7-calendar-day cancellation window starts from the exact date and time both parties formally agree to TaskHarbor hosting the campaign, with that agreement timestamp recorded by TaskHarbor as the authoritative start time.


**Post-agreement campaign amendments — Owner decision confirmed:** Clients may request reasonable campaign changes after the 7-day cancellation window, but TaskHarbor must review and approve them before they take effect. Changes to task descriptions, schedules, or deadlines may be approved where they do not unfairly affect existing member commitments. Changes to rewards, budgets, eligibility, task requirements, or other material terms require explicit review and approval. **Any budget or reward change must preserve the full payment originally agreed for every task already legitimately completed by a member.** A client must provide sufficient additional funding where needed to meet those existing obligations; a budget reduction cannot retroactively reduce, cancel, or delay the agreed earnings of members who have already completed tasks. Any approved changes may apply only prospectively to work not yet completed, with clear notice to affected members and updated campaign terms. Record the requested change, approval, effective time, funding impact, and member notifications.


### 18.14 Temporary campaign pauses — Owner decision confirmed

Clients may request a temporary pause of a campaign, but the pause requires TaskHarbor's approval before it takes effect. A pause is not a cancellation and does not waive the client's funding or payment obligations.

- TaskHarbor must assess the reason, requested duration, campaign status, member impact, and funding position before approving a pause.
- Once approved, stop new task claims and new participation for the affected campaign. Clearly communicate the pause and its effective time to affected members.
- Preserve all existing records and commitments. Members who have legitimately completed tasks remain entitled to the full rewards originally agreed, and valid submitted work must continue through fair review and payment.
- Do not reduce, cancel, or delay already-earned member rewards because a campaign is paused. The client must maintain sufficient funding for existing obligations.
- Define how active, unsubmitted task claims are handled and whether deadlines are extended; do not penalize members for a client-requested pause or system-enforced suspension.
- Resumption requires TaskHarbor approval, confirmation that funding and campaign conditions remain adequate, and clear notice to affected members. Any material changes on resumption must follow the campaign amendment policy in Section 18.13.
- Record the pause request, reason, evidence where relevant, approval decision, duration, campaign state changes, funding assessment, member communications, and resumption decision in the audit trail.

A standard temporary pause may last up to **14 calendar days**. Any extension beyond 14 days is exceptional and requires a separate TaskHarbor approval, a documented valid reason, a revised end date, confirmation that existing member obligations remain funded and protected, and clear communication to affected members. Repeated pauses or extensions must not be used to bypass the 7-day cancellation window or avoid existing obligations.


### 18.15 Client campaign transparency access — Owner decision confirmed

TaskHarbor will provide campaign clients with transparent access to campaign performance metrics through a **client-specific invitation link** associated with their campaign. This is a client-facing, read-only view and is separate from the member dashboard and staff admin platform.

- The invitation link must grant access only to the specific client's authorized campaign(s), never to other clients' campaigns, member accounts, internal admin tools, or unrelated financial records.
- Access must be securely generated, difficult to guess, revocable, and preferably time-limited or exchangeable for a secure client session. Do not rely on a permanent bearer URL alone for sensitive financial information.
- TaskHarbor must be able to revoke or reissue access, record invitation creation and use, and apply appropriate authentication or verification before showing sensitive information.
- The client view should show clear campaign metrics such as campaign status, tasks published/available, tasks completed, pending submissions/reviews, approved member rewards, budget funded, committed/paid amounts, and remaining campaign budget. Show dates and explain metric definitions so figures are not misleading.
- Report only information necessary for campaign transparency. Avoid exposing member personal data, private evidence, internal moderation notes, fraud signals, staff details, or other clients' information. Where useful, use aggregate or anonymized member-level reporting.
- Metrics must come from authoritative campaign and accounting records, distinguish pending from approved/paid amounts, and display a last-updated timestamp. Do not present reserved funds or member liabilities as freely available client balance.
- Client access is read-only: clients cannot approve submissions, alter tasks, change budgets, pause/resume campaigns, or initiate refunds through this view. Those actions continue through the agreed request and TaskHarbor approval processes.
- Record access and material client-facing report events for audit, and design privacy, retention, and access controls during Phase 0.

This is a transparency feature, not a grant of administrative authority or unrestricted access to TaskHarbor's internal systems.


### 18.16 Client-selected transparency and report frequency — Owner decision confirmed

The campaign hosting agreement must let each client choose the transparency and reporting services they want. These are client preferences, not mandatory features that every client must receive.

- **Transparency link:** The client may choose whether they want a client-specific, read-only campaign transparency link as described in Section 18.15.
- **Email reports:** Separately, the client may choose whether they want periodic campaign performance reports sent by email. Choosing a transparency link must not automatically subscribe the client to email reports, and declining email reports must not remove any link access they requested.
- **Frequency selection:** Where email reports are requested, the agreement must capture the client's preferred reporting frequency. Supported choices should include practical intervals such as daily, every two days, weekly, bi-weekly, and monthly, with an appropriate custom option if operationally supported.
- **Campaign-aware scheduling:** The available schedule and report cadence should make sense for the campaign's agreed duration and activity. For example, a short campaign lasting about one week may call for daily or every-two-day updates, while a longer campaign may suit weekly, bi-weekly, or monthly reports. Do not force a weekly report on a client whose campaign duration or needs make it unsuitable.
- **Agreement record:** Store the client's choices, selected frequency, report recipient address(es), applicable campaign, agreement version, and the date/time of consent. Explain what each report contains and that metrics reflect the latest available authoritative records at the stated reporting cut-off.
- **Client self-service changes:** After the campaign agreement, clients must be able to manage their own transparency-link and email-report preferences directly from their assigned client dashboard. They may enable or disable email reports, change the reporting frequency, and manage link access where applicable, without having to contact TaskHarbor for routine preference changes. Save changes securely and apply them prospectively; record the actor, timestamp, previous and new settings, and affected campaign in an auditable history. Changes to these preferences must not grant access beyond the client's authorized campaign scope or change campaign terms, budgets, rewards, or other operational controls.
- **Optional client team access:** Support clients who want multiple colleagues to work with the same organization's campaign dashboard, while keeping this feature optional for individual clients. Each invited team member must have an individual account rather than sharing the primary client's credentials. The client account owner or appropriately authorized organization administrator can invite, remove, and assign scoped roles to team members. Provide role-based access appropriate to business owners, campaign/marketing managers, and finance viewers, with granular permissions where needed. Apply least privilege: for example, finance viewers may see authorized campaign financial summaries without gaining campaign-editing or payment authority; campaign managers may monitor campaign activity without accessing unrelated financial records. All team access must remain limited to that client's organization and authorized campaigns, with invitation expiry/revocation, secure authentication, access-change history, and audit logs. No client team member receives TaskHarbor staff/admin authority, and team access must not expose member personal data, private evidence, internal moderation notes, risk signals, or other clients' information.
- **Configurable campaign milestone notifications:** Campaign milestone events and related notifications must be configurable. By default, milestone updates should appear in the client's dashboard and the site's notification centre. Clients can manage whether they also receive milestone notifications by email, and configure which milestone alerts they want to receive for their campaigns. Useful default milestones may include 25%, 50%, 75%, and 100% completion, but clients should be able to enable or disable supported milestones rather than being forced to receive every alert. Define completion consistently using authoritative campaign records; avoid duplicate notifications, show the relevant campaign and milestone, and record notification preferences and delivery outcomes. In-dashboard/site notifications remain the default channel; opting out of email must not silently disable those in-app notifications. Do not send alerts for milestones that cannot be reliably calculated from the campaign's tracked data.
- **Client support and campaign queries:** The client dashboard must provide a support channel where clients can raise campaign-related questions, report issues, and submit complaints without leaving the portal. Support requests should be linkable to the relevant campaign, carry a reference number, show status and response history, and allow the client and authorized Support staff to exchange messages and relevant attachments safely. Clients must see only their own organization's requests and authorized campaign information. Support staff access remains governed by the Support department's permissions; the channel must not grant clients administrative controls or let Support staff alter campaign funds, member earnings, task approvals, or other restricted records. Record actions and status changes for audit, and provide clear escalation handling for unresolved or urgent matters.
- **Campaign statistics and trends:** The client dashboard must present useful campaign statistics and performance trends, not just static status labels. Include relevant counts and breakdowns such as tasks published/available, claimed or in progress where tracked, submitted, pending review, approved, rejected, completed, approved member rewards, funded budget, committed/paid amounts, and remaining campaign budget. Provide time-based charts/trends over the campaign period where the underlying data supports them. Clearly define each metric, distinguish pending from approved and paid values, show the reporting period and last-updated timestamp, and derive figures from authoritative campaign and accounting records. Do not expose member personal data, private evidence, internal moderation notes, fraud signals, or other clients' information.
- **Report downloads:** Clients must be able to download their campaign reports from their assigned dashboard in both PDF and Excel-compatible spreadsheet formats. Downloads must respect the same campaign scope and privacy rules as the dashboard and email reports, use the authoritative report data and clearly show the reporting period and generation time. Record report generation/download events where appropriate; downloading a report must not grant broader access or change campaign data.
- **Delivery controls:** Generate reports only for clients who opted in. Protect campaign-specific scope and client/member privacy, avoid duplicate sends, record delivery outcomes, and handle failed email delivery without silently treating a report as delivered. A client may opt out of email reports without cancelling the campaign or losing separately agreed services.

The agreement form must present these choices clearly before the client confirms campaign hosting. The exact report template, delivery time/time zone, custom scheduling rules, and operational retry policy remain implementation details for Phase 0/design; they must not be assumed to exist already.


### 18.17 Client-facing financial records, aggregate participant spend, and installment funding — Owner decisions confirmed

- **Client-facing financial scope:** The client dashboard and client-facing exports may show only the client's own financial relationship with TaskHarbor: campaign funding payments made by the client, agreed TaskHarbor setup/hosting/management fees, invoices, receipts, refunds to the client, account credits, outstanding client obligations, and the client's transaction history with TaskHarbor.
- **Aggregate participant spend:** For transparency, clients may see campaign-level aggregate amounts paid to task participants, alongside relevant aggregate task/completion statistics. These figures must not reveal individual participant identities, individual earnings, individual withdrawal requests, payment destinations, or other personal financial details. Clearly distinguish amounts budgeted/reserved, approved as rewards, paid to participants, and remaining; do not label a committed or reserved amount as already paid.
- **Internal financial confidentiality:** Member-level wallets, earnings, withdrawals, payout batches, payment-provider details, internal treasury operations, staff financial actions, and other internal accounting records remain private to TaskHarbor. Do not expose them through client pages, API responses, downloadable reports, support views, or client team permissions. Enforce this at the server/API and data-query layers, not merely by hiding UI elements.
- **Natural client experience:** The client interface should present only relevant client-facing information. It should not show a catalogue of internal records the client cannot access, warnings about hidden internal information, or explanations that draw attention to restricted internal operations. This is a presentation rule; it does not weaken access controls or authorize misleading financial labels.
- **Client choice and TaskHarbor approval of installments:** A client may request installment funding or choose to pay the full agreed campaign amount upfront. Installments are not automatically guaranteed: TaskHarbor retains the right to approve or deny an installment arrangement after reviewing the client's track record, payment history, creditworthiness/credit history where lawfully and appropriately available, campaign risk, and other relevant business factors. TaskHarbor may require full upfront payment or propose different terms. The decision and approved terms must be documented and communicated clearly before the client accepts the campaign agreement. Any review of credit or payment history must be proportionate, privacy-aware, and compliant with applicable law. If installments are approved, the agreement must state the total agreed funding amount, upfront deposit percentage and amount, each installment amount, fixed due dates, any completion-based payment triggers, applicable fees, and consequences of late or missed payments. This is pre-agreed staged funding, not permission to commit unfunded rewards.
- **Activation, campaign-budget funding, and safeguards:** A campaign must not be activated until the approved upfront deposit has been received and verified and TaskHarbor has confirmed that the initial available funding is sufficient for the work it is authorizing. The agreed total campaign budget and each member's full stated reward remain unchanged by installment funding; the deposit determines how many task rewards can safely be authorized at that stage, not a reduced reward per member. For example, a UGX 2,000,000 campaign with a verified 75% deposit (UGX 1,500,000) and UGX 10,000 per task can initially authorize up to 150 fully funded task rewards, subject to other campaign costs, reservations, and obligations. Do not authorize work against unpaid future installments or TaskHarbor's own treasury. Where installments are approved, the schedule may include fixed calendar due dates and agreed campaign-progress triggers. Define each milestone, calculation, authoritative data source, installment amount, due date/payment window, and overlapping-trigger handling in the agreement. Campaigns may continue within verified available campaign funds; once funds are insufficient to safely authorize another task and its full reward and related obligations, stop new claims. Calculate availability after deducting reservations for active claims, submitted work awaiting review, approved unpaid rewards, and other valid campaign obligations. A funding-capacity pause is distinct from a payment-default pause. Preserve, review, and settle valid obligations already earned by members; never use TaskHarbor treasury or another client's funds to cover a client's campaign shortfall.
- **Installment reminders, overdue stages, and funding-based pause:** Keep any advance reminders agreed in the campaign schedule, and apply these overdue stages against the current installment's agreed due time: at 24 hours overdue, apply the applicable late-payment surcharge; at 48 hours overdue, send a clear serious-overdue alert; at 72 hours overdue, assess the campaign's verified available funding and member obligations. A 72-hour delay does not by itself force a campaign-wide pause if sufficient verified campaign funds remain to safely continue the already-authorized work. Stop new claims when available, uncommitted campaign funds fall below the amount needed to fund at least one complete next task reward and its necessary related obligations, or sooner if the campaign's reservations/obligations require it. Never count unpaid installments as available funds. If funding remains sufficient, the campaign may continue only within that funded capacity while the payment remains overdue. Clearly notify the client of the overdue stage and any funding-capacity pause. Define exact cutoff and time zone in the agreement; do not invent a grace period. If an installment becomes due because a completion milestone is reached, notify the client promptly that the agreed milestone has been met and the installment is due; where the agreement provides a payment window, schedule reminders against that deadline using the agreed reminder policy. Deliver notices through the client's configured dashboard/site and email channels, respecting notification preferences while ensuring required contractual payment notices are delivered through an agreed reliable channel. AI may help draft or personalize reminder templates, but templates must be reviewed/approved by TaskHarbor, accurately state amounts and dates from authoritative records, and must not let AI change payment terms, grant extensions, or make funding decisions. Log reminder generation, recipient, channel, send/delivery status, and the underlying installment.
- **Funding-consumption notifications:** Automatically notify the client based on the percentage of the currently verified campaign funding that has been consumed or committed: at 70%, send an upcoming-installment reminder; at 85%, send an urgent funding reminder; at 95%, send a critical funding warning. Calculate consumption from authoritative campaign accounting and reservation records, not merely completed-task counts, and define the denominator and treatment of active claims, submitted work, approved rewards, and other obligations consistently. These thresholds are notifications only: they do not create a new installment due date, authorize a charge, or independently pause the campaign. Campaign activity remains limited by the verified available funding and reservation safeguards. Avoid duplicate alerts for the same threshold crossing; record threshold, calculation snapshot, recipient, channel, timestamp, and delivery outcome. Where funding increases or the campaign budget changes, recalculate against the approved current funding basis and preserve the audit history.
- **Funded claim allocation and public campaign-market visibility:** Each campaign must have an explicit claimable allocation derived from verified available campaign funding and the full reward/related obligations for each authorized task. Where the campaign is configured for 100 participant slots, it may have at most 100 simultaneously reserved/occupied slots; do not expose more claim opportunities than the campaign can safely fund. When all funded slots are occupied by valid active claims, remove the campaign from the general member-facing campaign market so other members can browse and claim other available campaigns. Do not tell members that the provider/client has reached a funding percentage or disclose the client's funding position; simply omit campaigns that currently have no claimable capacity from the public list. This is a visibility/availability rule, not campaign cancellation or closure. Members who already hold valid claims must retain access to their own task details, instructions, submission flow, status, and relevant support until their claim is completed or validly released. If a member explicitly abandons a claim, or a claim expires under the published claim rules without a submission, release its reserved slot only after checking that no submitted/pending work or other member obligation remains. The released slot may make the campaign eligible to reappear in the public market, provided the campaign remains active, is not otherwise paused/held/closed, and verified available funding still covers the newly authorized claim and its full reward and related obligations. Never release a slot merely because a member has submitted work awaiting review; preserve that obligation through review and settlement. Claim reservation, release, and market eligibility must be enforced atomically on the server/database so concurrent members cannot take the same final slot or cause the campaign to exceed its funded allocation. Record claim allocation, reservation, release reason/time, and resulting market-visibility state in the campaign/task audit history.
- **Configurable expiry for unsubmitted claims:** Unsubmitted claims must expire automatically after an inactivity/claim window, but there is no single universal expiry duration for every task. Configure the permitted claim window per campaign or task, taking into account task complexity, the time reasonably needed to complete it, the campaign deadline, and any campaign-specific requirements. Show the member the applicable deadline or remaining time when they claim, using a clearly defined time zone and consistent server-side timestamps. On expiry, release the reserved allocation only if no submission has been received and no other member obligation exists; the slot may then return to the public market if the campaign remains eligible and sufficiently funded. A submitted task must leave the unsubmitted-claim expiry flow and remain in the review/settlement process. Enforce expiry and release atomically on the server, record the expiry policy and release reason/time, and prevent client-side clocks or repeated requests from extending a claim. Exact allowed duration ranges, reminder behaviour, and any extension policy remain to be set before implementation.\n- **Pre-expiry reminders for unsubmitted claims:** Where the configured claim window is long enough for a reminder to be useful, notify the member before the claim expires. The reminder timing must be proportionate to the claim duration and leave a reasonable opportunity to complete the task; do not send a reminder after submission or after the claim has been released. Use the authoritative server-side expiry time, the member's configured notification preferences and supported channels, avoid duplicate reminders, and record the reminder event and delivery outcome. For very short claim windows, omit a reminder if it would arrive too late to be useful. A reminder does not extend or reset the claim deadline; any extension policy must be separately defined and explicitly authorized.\n- **Claim-expiry extension requests:** A member may request additional time before an unsubmitted claim expires, but may receive no more than one extension for that claim. An extension is not automatic: TaskHarbor must approve it under the campaign's rules, considering task complexity, the reason and timing of the request, campaign deadline, available funded capacity, and fairness to other members. The request must be submitted before the original expiry; submitting a request does not itself stop or reset the expiry clock. If approved, record the decision, reason, approver, original expiry, revised expiry, and member notification. If denied or not decided before expiry, the original deadline remains in force. An extension must not be used to reserve a slot indefinitely or override a campaign pause, closure, funding limit, or other hold. Exact extension durations and approval authority remain to be configured before implementation.\n- **Member-facing claim countdown:** For an active unsubmitted claim, show the member a clear countdown or remaining-time indicator based on the authoritative server-side expiry timestamp. Also show the exact expiry date/time and applicable time zone so the countdown is not the only source of deadline information. Keep the display synchronized with server time; do not trust a client-side timer to determine whether a claim is valid or to extend it. Update or remove the countdown when the claim is submitted, released, expired, or validly extended. A countdown is informational and does not change the claim's expiry policy.\n- **Repeated unsubmitted-claim expiries and member restrictions:** Track repeated claims that expire without a submission as a reliability signal. TaskHarbor may issue a warning and temporarily restrict a member's ability to claim new tasks after configurable thresholds are reached. Thresholds, observation window, restriction duration, and any progressive response must be configurable and proportionate; do not impose a permanent or indefinite restriction solely because claims expired. Before applying a restriction, account for legitimate explanations such as documented technical failures, platform outages, approved extensions, or other circumstances outside the member's control. Where appropriate, notify the member of the reason, duration, and route to request a review. Record the relevant claim history, rule/threshold applied, decision, notice, restriction start/end, and any review outcome. An expired claim must not automatically be treated as fraud or misconduct, and the system must not penalize a member for a task they submitted before the deadline.\n- **Member-visible claim reliability record:** Provide each member with a clear dashboard view of their own claim reliability history, including completed claims, claims that expired without submission, approved extensions where relevant, and any current or recent claim restrictions. Explain what each status means, show relevant dates and restriction duration/review route, and distinguish ordinary expiry from a confirmed policy violation. Members must not see another member's reliability record or internal fraud/risk signals, staff-only notes, or investigation details. The displayed record must come from authoritative claim and restriction records, be corrected through an auditable review process where an error is found, and not imply that an expired claim automatically proves misconduct.\n- **Member claim reliability score:** In addition to the transparent claim-history record, provide members with a reliability score based on their claim outcomes. The score must be explainable, based on authoritative records, and designed so one isolated expiry does not disproportionately damage a member with a strong completion history. Exclude expiries caused by verified platform outages, technical failures outside the member's control, client-requested campaign changes/cancellations, approved extensions, or other approved exceptions. Use a defined observation window and a fair treatment of low-volume/new members so a small number of claims does not create misleading certainty; display the score's meaning and relevant factors rather than presenting it as an unexplained judgment. Allow members to review and challenge inaccurate underlying records. Do not let the score alone establish fraud, trigger severe or permanent restrictions, or override human review and other safeguards. Exact formula, weighting, score range, update cadence, and how the score may influence claim access remain open for explicit design before implementation.\n- **Starting reliability score, warning bands, deduction/recovery formula, and rolling window:** Every member starts with a claim reliability score of 100 on the 0–100 scale. Apply the following agreed starting proposal to eligible, member-attributable unsubmitted claim expiries: first eligible expiry: −2 points; second eligible expiry within the rolling 30-day observation window: −3 points; third eligible expiry within that same window: −5 points; further eligible expiries within the window: −5 points each, subject to review and safeguards against disproportionate outcomes. These deductions are not applied to verified platform outages, technical failures outside the member's control, client-requested changes/cancellations, approved extensions, or other approved exceptions. A successful eligible task completion restores 1 point; after five consecutive successful task completions, award an additional 2-point recovery bonus. Keep the score within 0–100. Use a rolling 30-day window to assess repeated expiries; an older expiry gradually stops contributing to the repeated-failure count. The score bands are: 90–100 normal; below 90 warning; below 85 stronger critical-warning range (the exact distinction between 85 and 80 remains to be finalized); and 75 is a further intervention point where the member is advised to review their task-claiming approach and may be offered fewer or lower-reward claim opportunities. Any reduction in task access or reward tier must be prospective, clearly explained, proportionate, and based on the reliability policy—not a reduction to rewards already earned or to the stated reward of a task already claimed. Show members their score, band, reasons for changes, and recovery opportunities; allow correction/review of inaccurate records. The score alone must not establish fraud or trigger permanent restrictions. Before implementation, validate the proposed scoring arithmetic, edge cases (including consecutive-completion tracking and score caps), and the precise access/reward-tier consequences with the Owner. Apply the following progressive access levels as the agreed starting policy: score 90–100: normal access to all otherwise eligible tasks; 85–89: normal access with a visible reliability warning; 80–84: critical status with a temporary limit on simultaneous claims; For members in the 80–84 band, use two simultaneous claims as the standard starting limit, but make the actual limit task-sensitive rather than universally fixed: three or more simultaneous claims may be allowed for light, low-effort tasks where TaskHarbor's configured task-complexity and risk rules show that the additional workload is reasonable. More demanding, lengthy, or higher-risk tasks should retain a lower limit. Apply the same task-sensitive principle when configuring the reduced claim limits for the 75–79 band. Task Operations must configure and publish clear claim limits based on task requirements; enforce them server-side and atomically, and never allow a member to exceed the applicable limit through concurrent requests. The exact complexity categories, limit matrix, and approval authority remain to be finalized before implementation. Adopt the following four task-complexity categories as the starting classification framework: (1) Light — simple, short, low-effort actions such as basic clicks, follows, reactions, and short surveys; (2) Standard — moderate-effort work such as data entry, research, and structured surveys; (3) Complex — higher-effort work such as detailed research, testing, and content creation; (4) Specialized — skill-dependent work such as programming, technical testing, and other professional tasks. For members in the 80–84 reliability band, use these initial simultaneous-claim limits as guidance: Light, 3–5; Standard, 2; Complex, 1; Specialized, normally 1 and subject to task-specific eligibility. These are starting defaults, not immutable universal limits. Task Operations must be able to configure each task's complexity and claim limit during task creation, considering expected duration, effort, reward, deadline, evidence requirements, and risk. Eligibility requirements for specialized tasks must be explicit. Apply suitable reduced limits for the 75–79 band using the same task-sensitive framework. The configured limits must be visible to members before they claim and enforced atomically on the server. **New-member trust-building stage:** A new member starts with a reliability score of 100 and normal reliability status, but receives conservative initial simultaneous-claim limits while building a completion history: Light tasks, 2; Standard tasks, 1; Complex tasks, 1; Specialized tasks, 1 subject to the task's qualification requirements. After five successfully completed tasks, the member becomes eligible for the normal claim limits applicable to their reliability score and task complexity. Successful completion means an eligible task has been approved/recorded as completed under the authoritative task workflow; merely submitting work does not count until its outcome is confirmed. Do not require unpaid work or reduce advertised rewards to establish trust. Any eligible claim expiry during this stage remains subject to the same transparent reliability scoring and exception rules as other members. The five-completion milestone changes the new-member default limits; it does not override a warning/restriction band or separate safety, eligibility, or campaign limits.
- **Open-ended dynamic trust and access model:** Do not create fixed or permanent membership/trust tiers (such as Bronze, Silver, or Gold) or impose further arbitrary completion milestones after the initial five-task new-member stage. Once the initial stage is completed, determine access dynamically from the member's current reliability score/band, verified task-completion history, task complexity, task-specific eligibility, and any separate valid safety/account holds. Successful eligible work can improve the score and restore access; eligible member-attributable failures may reduce it under the agreed scoring rules. Restrictions should lift automatically when the member recovers above the relevant threshold, unless a separate valid hold remains. A high score is not proof against misconduct, and a low score alone is not proof of fraud. Do not let one isolated mistake outweigh a strong record; preserve fair review, transparent reasons, and appeals. The trust score must complement—not replace—task eligibility, evidence review, and proportionate human oversight. 75–79: restricted status with fewer simultaneous claims and, where available, prioritization toward simpler/lower-value opportunities; below 75: temporarily suspend new claims pending a reliability review. Members retain access to valid claims they already hold, and restrictions must not reduce or delay rewards already earned or change the stated reward of an existing claim. Explain each access change and its reason to the member, provide a route to challenge inaccurate records or restrictions, and permit recovery through successful task completion. Restrictions should automatically lift when the score recovers above the applicable threshold, unless a separate valid safety or account hold remains. A score alone must never cause a permanent ban or establish fraud.\n- **Payment-default pause versus funding-capacity pause:** A payment being overdue and campaign funds being exhausted are separate conditions. A funding-capacity pause occurs when verified available campaign funds cannot cover the next complete task reward and associated obligations. A 72-hour overdue payment triggers a funding assessment, not an unconditional pause if sufficient funded capacity remains. A prolonged pause/termination policy for repeated serious defaults must be applied according to its separately defined default criteria; do not equate every 72-hour delay automatically with the third-default prolonged pause.
- **Automatic resumption after overdue payment:** When a campaign has been placed on a funding hold solely because an installment was overdue, automatically resume eligible campaign activity once the overdue payment is received, successfully verified/reconciled, and the system confirms that available funded balance is sufficient for the next authorized work and all resulting obligations. Do not resume merely because the client uploads a receipt or reports that payment was sent. Recheck campaign status, remaining campaign dates, task availability, and any other active holds or safety restrictions; automatic resumption must not override an unrelated moderation, safety, dispute, cancellation, or Owner-imposed hold. Record the payment verification, balance check, prior and new campaign states, and resumption timestamp, and notify the client through the configured notification channels.
- **Installment extension limit:** A client may receive no more than one extension for a given installment, and the extension may be no longer than 72 hours. The client must request it and TaskHarbor must explicitly approve it; a request alone does not change the deadline or prevent a funding hold. Record the request, reason, decision maker, approval/denial, original deadline, revised deadline, and client notice. A missed revised deadline counts as a missed payment. No second extension is available for that same installment.
- **Client requests to extend installment due dates:** A client may request an extension of an installment due date. Submitting a request does not itself change the agreed deadline, pause reminders, or prevent a funding hold. Every request requires TaskHarbor review and an explicit approval or denial before the original deadline; TaskHarbor may consider the reason and supporting information, the client's payment history, campaign funding and risk position, upcoming member obligations, and the effect on members. If approved, record the original and revised due dates, requested and approved extension, decision maker, decision time, reason, any conditions, and client notification. Update the payment schedule and reminders and communicate the revised deadline and applicable cutoff/time zone. If denied, or if no decision is made before the original deadline, the original deadline and its agreed consequences remain in force. An extension must not authorize unfunded work or reduce, delay, or invalidate rewards already earned by members. Do not imply an extension is granted until TaskHarbor has recorded its approval.
- **Accounting and audit:** Record each installment as its own verified client payment transaction and reconcile it against the campaign funding agreement, due schedule, milestone triggers, and outstanding balance. Keep client payment records separate in presentation from internal member payout records while maintaining the full authoritative internal accounting and audit trail.
- **Upfront deposit design:** The deposit percentage must be meaningful and calculated with the campaign's early-stage funding needs in mind. It should be sufficient to cover the planned early task activity, the member reward obligations TaskHarbor may incur before the next installment, and relevant initial campaign/operating costs that are expressly included in the agreement. It should also represent a meaningful client commitment so choosing installments does not make cancellation feel consequence-free. Set the percentage using a documented funding/risk calculation based on campaign size, expected task uptake, reward rates, timing of installments, and applicable initial costs; do not choose an arbitrary universal percentage or make the deposit punitive. The amount and schedule must be disclosed and accepted before the client confirms the agreement.
- **Late-payment surcharge and escalating defaults:** Apply a one-time surcharge to the overdue installment amount for each missed installment deadline: 2% for the first missed payment, 2.5% for the second, and 3% for the third. Each surcharge is charged once for that missed deadline, is not compounded, and is not calculated on the entire campaign budget. If all three separate defaults occur, the stated percentages total 7.5% (not 8.5%). Disclose the schedule and calculation basis in the campaign agreement before acceptance. Record each default and surcharge as a distinct auditable charge. The final rates and contractual wording must be reviewed for compliance and enforceability under applicable Ugandan law before implementation.
- **Third missed payment and prolonged pause:** On the third missed installment payment deadline, place the campaign into a prolonged pause for up to 14 calendar days. During this period, no new task claims/work may be authorized; preserve, review, and settle valid member obligations already earned. The client may resume the campaign during this period only after paying the full remaining unpaid campaign funding balance—not merely the overdue installment—and after TaskHarbor verifies/reconciles the payment and confirms sufficient funding and no other active hold. The 14-day period is not an automatic extension of the payment deadline and does not waive accrued surcharges or member obligations. If the required full payment is not received and verified within 14 calendar days, end the campaign under the applicable closure/cancellation and settlement procedures. A client wishing to run it again must apply through the normal new-campaign procedure, including fresh review, agreement, and funding approval. Ending the campaign must not erase or reduce member rewards already earned.
- **Remaining open policy values:** The exact deposit calculation/percentage and permitted installment intervals remain to be set by the Owner and reflected in campaign terms before implementation. Do not treat this policy as permission to extend unsecured credit.

## 19. Design decisions to settle before implementation

The following are open decisions, not assumptions:
1. The detailed implementation of the Owner-approved hybrid, pre-funded campaign model and separate accounting categories in Section 18.7 (including actual custody, funding verification, legal/accounting treatment, fees, chargebacks, and reserve policy).
2. Whether existing TaskHarbor accounting can be safely extended or requires a staged accounting migration.
3. Whether claim-time reservations are part of the existing member experience and what they reserve.
4. Which provider idempotency, status-query, webhook-signature, cancellation, and settlement-report capabilities are actually supported.
5. Whether QA occurs before earning credit, after credit with a reversal path, or through a risk-based combination.
6. The exact staff MFA method, session/cookie topology, admin hostname/DNS, and deployment arrangement.
7. Which emergency pause scopes exist and who may activate/resume each.
8. The approved financial thresholds, currencies, exact campaign fee rates/minimums/caps, reserve policy, and maker-checker matrix. The combined fixed-fee and percentage-commission model itself is confirmed in Section 18.12.

Resolve these through Phase 0 evidence and explicit Owner decisions. Do not expand the implementation checklist with speculative schema/table names before current-state discovery. This section is the consolidated target design for the backend architecture and workflows discussed so far; it does not authorize code changes, migrations, merges, or deployment.
