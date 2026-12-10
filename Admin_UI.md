# TaskHarbor Administration Platform
## UI/UX and Operational Design Specification

**Status:** Design specification — proposed, not yet implemented  
**Audience:** TaskHarbor UI/UX collaborator, product owner, and engineering team  
**Repository:** [TRomeoPrince/TaskHarbor](https://github.com/TRomeoPrince/TaskHarbor)  
**Member platform:** https://www.taskharbor.cc.cd

---

## 1. Purpose and Product Direction

TaskHarbor Admin is a dedicated back-office application for the people who operate and govern the TaskHarbor microtask platform.

It must be clearly separate from the member experience:

- **Members** need a simple, approachable, consumer-grade experience focused on discovering tasks, submitting proof, tracking earnings, and requesting withdrawals.
- **Administrators and staff** need a dense, efficient, high-trust operational workspace focused on queues, decisions, financial records, risk signals, accountability, and platform health.

The administration platform should feel like a professional operations command center—not the member dashboard with extra buttons.

The admin UI and member UI may share the same application backend and platform identity, but they must have separate layouts, navigation, and access-control enforcement.

**Proposed initial route:** `/admin`  
**Possible future address:** `admin.taskharbor.cc.cd`

A dedicated subdomain is a future deployment option, not a requirement for the first implementation. Do not assume DNS, hosting, or authentication changes have already been made.

### Product principles

1. Separate member and staff experiences.
2. Show real operational data; never invent statistics.
3. Make important queues and outstanding work immediately visible.
4. Give each staff member only the authority they need.
5. Enforce permissions on the server, not merely by hiding UI controls.
6. Make financial and administrative actions traceable.
7. Design for efficient daily use, not just attractive screenshots.
8. Build incrementally around TaskHarbor's existing functionality and data model.

---

## 2. Visual Identity and Design System

### 2.1 Overall aesthetic

Use a dark, modern, information-dense interface suitable for long operational shifts. The design should feel calm, precise, and professional—not like a gaming interface.

Suggested foundation:

| Purpose | Color | Hex |
|---|---|---|
| Main application background | Deep navy | `#0B1120` |
| Sidebar / primary surfaces | Dark navy | `#0F172A` |
| Cards / elevated surfaces | Slate | `#1E293B` |
| Primary text | Near white | `#F8FAFC` |
| Secondary text | Muted slate | `#94A3B8` |
| Healthy / approved | Emerald | `#10B981` |
| Pending / active | Blue | `#3B82F6` |
| Needs review / warning | Amber | `#F59E0B` |
| Critical / rejected / risk | Crimson | `#EF4444` |

Use color consistently and always pair status colors with readable text or icons. Do not rely on color alone to communicate meaning.

### 2.2 Layout

- Persistent, collapsible left sidebar.
- Top header with page title, global search, operational status, notifications, and staff profile.
- Main content area with clear spacing and compact, readable tables.
- Cards should use restrained borders and elevation.
- Tables and queues should prioritize information density and scanability.
- Use clear empty, loading, error, and permission-denied states.
- Support desktop first, while remaining usable on tablets and smaller screens.

### 2.3 Header

Potential elements:

- Current page title and breadcrumb.
- Global command/search field; keyboard shortcut such as `Ctrl+K` or `⌘K`.
- System health indicator, based on actual health checks.
- Active staff count, only if reliable presence data exists.
- Notifications and pending approvals.
- Current staff identity and account menu.
- Emergency controls visible only to appropriately authorized people.

Do not display fabricated live counts or claim that all systems are operational without a real health check.

### 2.4 Emergency controls

An emergency control may be available to the Owner and specifically authorized personnel. It should open a confirmation flow explaining exactly what will be paused.

Possible independently controlled switches:

- Pause outgoing withdrawals.
- Pause new task submissions.
- Pause task claiming or other selected operations.

The UI must clearly show the current state, who activated it, when, and why. Require a reason and record the action in the audit trail. The server must enforce the pause; a front-end toggle alone is insufficient.

---

## 3. Administration Navigation

The sidebar should be grouped by operational responsibility. Items and actions must be hidden or disabled according to the signed-in staff member's effective permissions.

1. **Command Center**
   - Executive Overview
   - Operational Health
   - Pending Approvals

2. **Operations & Tasks**
   - Task Inventory
   - Active Tasks and Campaigns
   - Task Builder / Templates
   - Categories and Eligibility Rules

3. **Quality & Trust**
   - Submission Review Queue
   - Disputes and Appeals
   - Fraud and Risk Alerts
   - Account Restrictions

4. **Members**
   - Member Directory
   - Member Profiles and Activity
   - Account Verification (if supported)
   - Bans and Restrictions

5. **Finance & Treasury**
   - Withdrawal Queue
   - Ledger and Transactions
   - Payment Records
   - Reconciliation and Reports
   - Payment Configuration (restricted)

6. **Support**
   - Support Inbox
   - Escalations
   - Announcements

7. **Analytics & Reports**
   - Growth and Retention
   - Task Performance
   - Financial Performance
   - Department Performance

8. **Governance & System**
   - Staff Directory
   - Roles and Permission Templates
   - Individual Permissions
   - Approval Rules
   - Audit Logs
   - Platform Settings

The exact menu should be permission-aware. A Finance Officer should not see moderation controls they cannot use. A staff member with several explicitly granted permissions may see more than one department workspace.

---

## 4. View One — Executive Command Center

### 4.1 Purpose

Give the Owner and authorized management staff a fast understanding of the platform's financial exposure, operational bottlenecks, risk signals, and actions awaiting approval.

This is an operational dashboard, not a vanity-metrics page.

### 4.2 KPI strip

Recommended cards:

1. **Member Liability**
   - Total outstanding member balances.
   - Available and pending breakdown, where the existing financial model supports it.
   - Comparison with a previous period.

2. **Pending Withdrawals**
   - Total amount and request count.
   - Oldest pending request age.
   - Risk-held requests shown separately.

3. **Submission Review Backlog**
   - Number awaiting review.
   - Oldest waiting submission.
   - Estimated turnaround only if there is enough reliable historical data.

4. **Platform Financial Performance**
   - Gross task value / member earnings.
   - Platform revenue or fees, only where these are actually recorded.
   - Withdrawals paid.
   - Clearly distinguish revenue, cash movement, and member liabilities.

5. **Risk Overview**
   - Accounts or transactions currently flagged.
   - Flag rate with a defined denominator and time window.
   - Link to the relevant risk queue.

**Important:** Any figures shown in mockups are illustrative placeholders only. They must never be presented as actual TaskHarbor data. In the real dashboard, use database-backed values and show an honest empty or unavailable state when data does not exist.

### 4.3 Analytics

Recommended visualizations:

- **30-day cash flow:** member earnings credited, platform revenue (if recorded), and withdrawals paid.
- **Member liability trend:** outstanding balance over time.
- **Submission funnel:** submitted, approved, rejected, and disputed submissions.
- **Queue health:** moderation, finance, and support workload and age.
- **Task performance:** task completion and approval patterns by category.

Charts need date-range controls and clear definitions. Avoid combining values that represent different accounting concepts.

### 4.4 Operational panels

- **Approval queue:** sensitive actions awaiting a second approver.
- **Audit activity:** recent high-impact actions, permission changes, and system alerts.
- **Department workload:** outstanding work and aging queues.
- **System health:** genuine service and integration health checks.

The dashboard should prioritize items that require action. Do not fill it with decorative charts.

---

## 5. View Two — Submission Review and Moderation Workspace

### 5.1 Purpose

A high-throughput review environment that allows moderators to inspect task requirements and submitted evidence, make consistent decisions, and move efficiently through a queue.

### 5.2 Three-pane desktop layout

**Left pane — Queue**

- Queue filters: new, oldest, high priority, escalated, risk flagged, and assigned to me.
- Task ID and task title.
- Member identifier.
- Reward amount.
- Submission time and waiting duration.
- Priority and risk indicators.
- Search and pagination or virtualized loading.

**Center pane — Evidence inspector**

- Task instructions and required proof.
- Submission text, links, and uploaded evidence.
- Image preview with safe zoom and download controls where permitted.
- Relevant submission metadata that is actually collected and appropriate to show.
- Member context: task history, approval/rejection history, and previous disputes, subject to permission.

Do not invent device, OS, location, or network metadata. Display such information only if TaskHarbor genuinely collects it, has a lawful and proportionate reason to use it, and restricts access appropriately.

**Right pane — Decision panel**

- Approve.
- Reject with a mandatory structured reason.
- Hold for further review.
- Escalate to the appropriate risk or senior review queue.
- Skip to next item.
- Optional internal moderator note.
- Clear indication of the action that will happen and whether it affects a member's balance.

### 5.3 Rejection reasons

Provide configurable reason codes, for example:

- Incomplete or unclear proof.
- Incorrect username or ID.
- Duplicate submission.
- Task requirements not met.
- Invalid or inaccessible evidence.
- Other (requires explanation).

Member-facing explanations should be polite, specific, and understandable. Internal notes must be kept separate from member-facing messages.

### 5.4 Keyboard efficiency

Potential shortcuts:

- `A`: Approve.
- `R`: Open rejection flow.
- `Space`: Move to next item, only when no text field or dialog is active.
- `Esc`: Close a dialog or return focus to the queue.

Shortcuts must never bypass confirmation, required rejection reasons, permission checks, or server validation. Provide a visible shortcut guide and allow keyboard navigation without interfering with normal typing.

### 5.5 Review safety

- Prevent accidental double-processing.
- Handle two moderators opening the same submission.
- Show when another reviewer has claimed or updated an item.
- Require server-side state validation before applying a decision.
- Record reviewer, timestamp, decision, reason, and relevant before/after state.
- Make disputed decisions traceable and eligible for authorized re-review.

---

## 6. View Three — Staff Management and Permissions

### 6.1 Core model: templates plus individual overrides

Use a hybrid permission model:

- **Role templates** provide sensible starting permissions for a department or job function.
- **Individual overrides** allow authorized leadership to add or remove specific permissions for a staff member.
- **Scoped limits** constrain what a permission allows, such as payout amount, task category, or department.
- The Owner retains ultimate control over platform-wide authority.

This avoids both extremes: rigid roles that are too restrictive and manually configured accounts that become difficult to manage.

### 6.2 Staff directory

Each staff record may show:

- Name and profile image/avatar.
- Department and job title.
- Active, invited, suspended, or disabled status.
- Assigned template.
- Last active time, if reliably available.
- Quick access to effective permissions and audit history.

### 6.3 Permission editor

The permission editor should show:

- Selected staff member.
- Assigned template.
- Inherited permissions.
- Individual grants.
- Individual denials/overrides.
- Scope and limits.
- Whether an action requires a second approval.
- A preview of the staff member's final effective permissions.

Use readable labels and group permissions by domain. Technical permission keys may be shown as secondary detail.

Example permission keys:

- `finance.withdrawals.view`
- `finance.withdrawals.approve`
- `finance.withdrawals.batch_process`
- `finance.ledger.view`
- `finance.ledger.manual_credit`
- `moderation.submissions.review`
- `moderation.submissions.approve`
- `moderation.submissions.reject`
- `members.accounts.view`
- `members.accounts.suspend`
- `operations.tasks.create`
- `operations.tasks.pause`
- `support.tickets.reply`
- `staff.permissions.grant`
- `system.settings.manage`

These are proposed examples, not a claim that the current application already implements them.

### 6.4 Delegation guardrails

- A person may grant only permissions they are explicitly authorized to delegate.
- They cannot grant a higher privilege or broader scope than they hold.
- The Owner alone controls Owner-level authority and transfer of ownership.
- Full administrator appointment should remain Owner-controlled unless the Owner explicitly changes this governance policy.
- Permission changes require a reason and must be audited.
- Sensitive permission changes may require step-up authentication or second approval.
- Revocation must take effect immediately on the server, including for existing sessions.

### 6.5 Scoped limits

Examples:

- Withdrawal approval up to a configured amount.
- Batch processing up to a configured total.
- Moderation limited to assigned task categories.
- Staff permission delegation limited to a department.

Amounts must use the platform's actual supported currency and integer minor units (for example, cents) or an equivalent safe decimal representation. Do not assume USD if TaskHarbor uses another currency.

### 6.6 Suggested templates

Templates are starting points, not fixed identities:

- Finance Officer.
- Finance Lead.
- Moderator.
- Senior Moderator.
- Support Agent.
- Support Lead.
- Operations Officer.
- Operations Lead.
- Administrator / Management.

The Owner can customize templates and individual permissions. Template changes should not silently grant new high-risk privileges to staff without a clear review and audit trail.

---

## 7. Department Responsibilities and Boundaries

| Department | Primary responsibilities | Example restrictions |
|---|---|---|
| Owner / Super Admin | Overall governance, staff authority, critical settings, platform-wide oversight | All actions remain audited; no ordinary audit-log deletion or editing |
| Admin / Management | Operational oversight, escalations, department coordination | Cannot alter Owner identity or bypass protected governance controls |
| Finance | Withdrawals, payment records, ledger review, reconciliation | Cannot approve task submissions or change moderation outcomes by default |
| Moderation / Trust & Safety | Submission review, disputes, risk review, account restrictions | Cannot release funds or access payment gateway secrets by default |
| Support | Member assistance, tickets, escalation, read-only account context | Cannot approve payouts or permanently ban members by default |
| Operations | Task setup, task availability, campaign monitoring, capacity | Cannot approve their own test submissions or process withdrawals by default |

Permissions may be customized per person, but separation of duties should remain the default. Any exception must be explicit, scoped, and logged.

---

## 8. Cross-Department Workflows

### 8.1 Task and submission lifecycle

1. Operations creates or manages a task, including its instructions, reward, capacity, and verification method.
2. A member submits proof.
3. The submission enters the appropriate review process.
4. Moderation approves, rejects, or escalates the submission.
5. An approval triggers the existing verified earning-credit workflow.
6. A rejection uses a structured reason and informs the member.
7. A member may dispute a decision through the supported dispute process.

Do not assume all tasks have identical deadlines, review rules, or verification methods. Preserve task-specific behavior already present in TaskHarbor.

### 8.2 Dispute and support workflow

1. A member contacts Support or disputes a decision.
2. Support sees the relevant member and task context according to its permissions.
3. Support may clarify, respond, or escalate.
4. A qualified moderator re-evaluates the disputed decision.
5. The final outcome and explanation are recorded.

Support should not silently override moderation decisions unless explicitly granted a narrowly scoped permission.

### 8.3 Withdrawal workflow

1. A member requests a withdrawal.
2. The server validates the request against the current wallet and withdrawal rules.
3. Eligible requests enter the Finance queue.
4. Requests requiring risk review are held separately.
5. Finance processes or rejects the request with a recorded reason.
6. High-value or sensitive actions may require a second authorized approver.
7. The resulting financial transaction and status are recorded.

The interface must clearly distinguish requested, pending review, risk-held, approved, processing, paid, rejected, and failed states where those states are supported by the actual workflow.

---

## 9. Finance and Financial Integrity

Finance is a high-trust workspace and should be designed around traceable records rather than editable balance fields.

### Recommended principles

- Use an auditable ledger for earnings, bonuses, reversals, fees, adjustments, and withdrawals.
- Never silently overwrite a historical financial transaction.
- Correct mistakes using a reversing or compensating entry with a reason.
- Keep member balances consistent with verified ledger entries.
- Separate available, pending, held, and paid amounts according to clearly defined business rules.
- Use database transactions for related wallet and withdrawal state changes.
- Make duplicate processing safe through idempotency and state checks.
- Restrict access to payment credentials and sensitive payout information.
- Require reason codes for manual adjustments and rejections.
- Record who initiated and who approved sensitive operations.

A double-entry ledger is a recommended financial architecture direction. Before implementation, inspect TaskHarbor's current wallet, transaction, and withdrawal schema and plan a safe migration. Do not replace existing financial behavior blindly.

---

## 10. Maker-Checker and Sensitive Approvals

Certain actions should require a second authorized person.

Potential examples:

- Payout above a configured threshold.
- Manual ledger credit or debit.
- Payment gateway configuration changes.
- Critical platform settings changes.
- High-impact account restrictions.
- Permission template changes or privilege escalation.

Example policy for design illustration only:

- A staff member can process a payout within their assigned individual limit.
- Amounts above the configured threshold enter a second-approval queue.
- The initiator cannot approve their own request.
- The second approver must independently hold the required approval permission.
- The system records both actors, the decision, timestamps, and reasons.

Thresholds must be configurable and use TaskHarbor's actual currency. Do not hardcode the example values from visual mockups.

---

## 11. Audit Logs and Accountability

Provide a searchable, append-only audit history for sensitive and state-changing administrative actions.

Recommended fields:

- Actor/staff identifier.
- Actor's effective role or department at the time.
- Action and permission used.
- Timestamp.
- Target entity and identifier.
- Before and after state where appropriate.
- Reason or note for sensitive actions.
- Request/session correlation identifier.
- IP address and user agent where proportionate and permitted.

Audit logs should not have ordinary edit or delete controls—not even for the Owner. Protect them at the storage and service layers, not just in the UI.

The audit viewer should support filters for staff member, action type, target, date range, and severity. Sensitive values such as credentials, tokens, and full payment secrets must never be written into logs.

---

## 12. Security and Access Experience

- Use separate administrative access boundaries from member access.
- Enforce authorization on every protected server request.
- Do not treat a hidden sidebar item or client-side route guard as security.
- Require strong authentication for staff accounts; plan mandatory 2FA before broad staff access.
- Use short-lived or appropriately managed admin sessions and re-authentication for sensitive actions.
- Consider step-up authentication before permission changes, sensitive exports, and payment configuration changes.
- Revoke access promptly when a staff member is suspended or permissions are removed.
- Protect against CSRF, session theft, brute-force login attempts, and privilege escalation.
- Do not expose secrets or sensitive payout credentials to staff who do not need them.
- Record security-relevant events without collecting unnecessary personal data.

The precise implementation must be based on an assessment of the existing authentication and session architecture.

---

## 13. Additional Operational Features

Consider these as later enhancements, not mandatory first-release scope:

- Read-only “view as member” troubleshooting mode, with clear impersonation banner and audit record.
- Risk signals for unusual submission velocity, repeated payout identifiers, and suspicious account clusters, where lawful and technically justified.
- Queue assignment and workload balancing.
- Bulk moderation for trusted reviewers, with safeguards and sampling.
- Configurable service-level targets and aging indicators.
- Saved filters and keyboard navigation.
- Exportable reports with permission checks and audit events.
- Internal staff notes separated from member-visible messages.
- Department-level performance reports.
- Feature flags and controlled rollout tools.

Do not implement silent or deceptive member-facing statuses. If a risk hold is used, define the member-visible state, review process, and release conditions clearly.

---

## 14. Implementation Roadmap

### Phase 0 — Discovery and design

- Inspect the current repository and database.
- Map existing member, task, submission, wallet, withdrawal, and admin functionality.
- Identify reusable components and existing routes.
- Confirm the actual supported currencies, payment methods, task states, and proof types.
- Finalize wireframes and permission definitions with the product owner.

### Phase 1 — Administrative foundation

- Separate admin layout, navigation, and access boundaries.
- Staff directory and initial permission templates.
- Server-side granular permission checks.
- Executive dashboard using only existing reliable data.
- Basic audit logging for sensitive actions.
- Member directory and safe account lookup.

### Phase 2 — Core operations

- Submission review workspace.
- Structured review decisions and reason codes.
- Withdrawal and finance workspace integrated with the existing financial model.
- Staff permission editor and delegation safeguards.
- Approval queues for selected sensitive actions.

### Phase 3 — Governance and trust

- Maker-checker rules and configurable thresholds.
- Dispute and escalation workflows.
- Stronger fraud/risk signals.
- Enhanced audit search and reporting.
- Staff authentication hardening and 2FA rollout.

### Phase 4 — Scale and automation

- Advanced analytics and queue performance.
- Carefully controlled auto-approval.
- Quality sampling and review accuracy measurement.
- Reconciliation automation.
- Additional operational tooling based on real platform volume.

The phases may be adjusted after codebase discovery. Do not build every feature before validating the existing workflows.

---

## 15. UI/UX Collaborator Deliverables

Please use this document as the starting design brief and produce:

1. A consistent admin design system with typography, spacing, colors, buttons, status labels, tables, dialogs, and form controls.
2. A complete desktop layout for the Command Center.
3. A three-pane Submission Review workspace.
4. A Staff Directory and granular Permission Editor.
5. Responsive behavior for tablet and mobile widths.
6. Empty, loading, error, restricted-access, and confirmation states.
7. Reusable components and clear interaction behavior.
8. A clickable prototype or implementation proposal that can be reviewed before integration.

The collaborator has creative freedom to improve the layout and interaction design. Discuss substantial changes to the agreed product behavior, permission boundaries, or financial workflows with the product owner before treating them as final.

---

## 16. Non-Negotiable Project Constraints

- This document describes the intended administration experience; it does not claim that the features already exist.
- Do not invent live statistics, user records, staff names, transaction records, or risk events in production UI.
- Sample values in mockups must be clearly labeled as demo data.
- Do not weaken or bypass existing member authentication, task, wallet, or withdrawal behavior.
- Do not introduce automatic worker payments or silently alter payout behavior.
- Do not assume every task has the same duration, deadline, or review process.
- Do not expose member private data beyond what a staff member's permissions require.
- Do not implement front-end-only permission checks.
- Preserve existing data and plan migrations carefully.
- Coordinate integration with the backend work before changing shared APIs or business logic.
- Test each department and permission combination, including denied actions.
- No production deployment is implied by this design document.

---

## 17. Acceptance Criteria for the Design

The design is ready for implementation review when:

- Member and admin experiences are visibly and structurally separate.
- Navigation adapts to the staff member's permissions.
- The Command Center prioritizes actionable operational information.
- Moderators can inspect evidence and make traceable decisions efficiently.
- Staff permissions are understandable, inspectable, and individually configurable.
- High-risk financial and governance actions have clear approval states.
- Audit history is visible to authorized reviewers and cannot be edited through ordinary UI.
- All sample data is clearly distinguished from live data.
- Responsive, loading, empty, error, and denied-access states are designed.
- The proposed workflows have been checked against TaskHarbor's existing behavior.

---

**Document owner:** TaskHarbor Product  
**Document purpose:** Shared UI/UX and engineering reference  
**Last updated:** 10 December 2026
