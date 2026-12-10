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
