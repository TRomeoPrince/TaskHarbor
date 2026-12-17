This File is under use
# TaskHarbor Staff Organization and Department Operations

**Status:** Phase Five design deliverable; proposed operating requirements, not an implemented staff system.
**Prepared:** 11 December 2026
**Owner approval:** Pending for staffing, delegation, thresholds, service targets and reserved powers.
**Scope:** Organization, staff roles, permission catalogue, separation of duties, department SOPs, admin information architecture, queues, KPI definitions, escalation/RACI and staff lifecycle.

> This document defines how staff should operate TaskHarbor. It does not establish that any department is staffed, that any permission system exists, or that a proposed SLA or workflow is active. No named people, headcounts, financial thresholds, live KPI values or legal approvals are assumed.

## 1. Operating model and design rules

TaskHarbor uses **centralized governance, decentralized execution, least privilege and independently verifiable records**. Management is an authority tier, not a department. Staff operations are separate from member and client experiences.

1. The Owner sets governance, appoints senior staff, approves authority ceilings and retains reserved decisions.
2. Platform Admin coordinates cross-department work only through delegated permissions.
3. Department Heads own their team's procedures, queue health, quality and scoped exceptions.
4. Specialists perform assigned work, record evidence and escalate exceptions.
5. A title or template never grants authority by itself; effective permissions are explicit, scoped and checked server-side.
6. Every sensitive decision has an accountable owner, evidence, reason, timestamp and audit trail.
7. Member, client and staff identity/data boundaries remain separate. Client Success and Support never receive member payout destinations or private member financial details by default.
8. No person may approve their own sensitive action. Staffing scarcity is not a reason to bypass maker-checker; escalate to an independent authorized approver.
9. Existing accepted task terms and legitimately earned member rewards remain protected during disputes, pauses, client changes or staff handover.
10. No staff KPI may reward arbitrary rejection, rushed review, unnecessary restrictions, or volume without quality.

### 1.1 Organization chart

```mermaid
flowchart TD
  O[Owner / Super Admin]
  P[Platform Admin]
  O --> P
  P --> CS[Client Success]
  P --> TO[Task Operations]
  P --> TS[Trust & Safety / Moderation]
  P --> FI[Finance & Treasury]
  P --> SU[Support]
  P --> ES[Engineering & Security]
  TS --> R[Risk & Anti-Fraud function]
  O -. governance and reserved approvals .-> P
```

The diagram describes reporting/coordination, not automatic permission inheritance. Owner may communicate directly with department heads. Department Heads report operationally through the Platform Admin unless an Owner-defined exception applies. Risk & Anti-Fraud is initially a specialized function within Trust & Safety, not a separate department; it may become separate only after workload and independence needs justify it.

### 1.2 Staffing and role assumptions

No fixed headcount is prescribed. Begin with role coverage, not assumed named employees. One person may cover more than one non-conflicting function during a small pilot, but the permission system must still prevent incompatible actions. For any action requiring independent approval, an authorized second person must exist; otherwise the action remains pending and is escalated to the Owner rather than self-approved.

Hiring profiles and onboarding competencies:

| Role | Required capability | Training before access |
|---|---|---|
| Platform Admin | Cross-team coordination, incident triage, clear written decisions, discretion | Governance, escalation, privacy, approval limits, incident drills |
| Department Head | Functional expertise, coaching, queue management, quality assurance | Department SOPs, permission boundaries, conflicts, audit expectations |
| Finance specialist | Reconciliation, payment evidence, ledger concepts, careful handling of financial data | Financial controls, maker-checker, fraud escalation, privacy |
| Moderator / Trust & Safety specialist | Evidence assessment, consistent rubric use, impartiality, clear explanations | Task criteria, rejection reasons, appeal independence, evidence privacy |
| Support specialist | Empathy, written communication, identity-safe troubleshooting, routing | Data minimization, account recovery, no unauthorized decisions |
| Task Operations specialist | Campaign/task configuration, eligibility, capacity, clear instructions | Funding/capacity gates, claim rules, publication checklist |
| Client Success specialist | Client communication, scoping, commercial documentation, reporting boundaries | Due diligence handoff, approved terms, privacy, no promises beyond evidence |
| Engineering / Security specialist | Secure operations, access control, incident handling, change discipline | Secret handling, least privilege, change control, incident evidence |

Staff selection, references, contractual status, compensation, background checks and legal employment classification are Owner/legal decisions; this document does not decide them.

## 2. Authority tiers and staff lifecycle states

| Tier | Authority ceiling | May do | Must not assume |
|---|---|---|---|
| T0 — Owner / Super Admin | Platform governance and reserved decisions | Appoint/remove senior staff, set permission ceilings, approve reserved exceptions, authorize release and emergency governance | Ability to erase audit or financial history |
| T1 — Platform Admin | Delegated cross-department operations | Coordinate incidents, inspect authorized queue health, reassign priorities, approve only explicitly delegated actions | Unrestricted Finance, Moderation, gateway-secret or Owner powers |
| T2 — Department Head | One department and its delegated scope | Assign queues, supervise staff, review exceptions, quality-sample work, manage service targets | Global permission-template control or authority beyond own ceiling |
| T3 — Specialist | Assigned tasks and records | Process routine queue items, communicate, prepare decisions and escalate | Department-wide authority or unscoped record access |

Members, client users and external partners are not staff tiers. Their identities and sessions must not be promoted into staff authority by a client-side flag or shared role label.

Staff lifecycle states: **invited → invitation accepted → active → temporarily suspended / leave → reinstatement → offboarding completed**. An invitation is not an active account. Suspension immediately blocks new staff access pending review. Offboarding disables access and reassigns work while preserving historical records.

## 3. Department charters and responsibility boundaries

### 3.1 Finance & Treasury
**Owns:** verified funding records, withdrawal processing, payout status, financial case handling, refunds/credits, reconciliation and finance reporting.

**Does not own:** evidence acceptance, task eligibility, member conduct findings, permission administration or gateway secrets by default.

**Data:** finance specialists see only financial records needed for their assigned cases. Client Success sees approved client-facing invoice/funding status, not member payout destinations or internal member ledger detail.

### 3.2 Trust & Safety / Moderation
**Owns:** submission review, correction decisions, first-level appeals, conduct cases, proportionate restrictions and risk investigations (through a restricted risk function).

**Does not own:** payout execution, ledger adjustment, campaign pricing or general staff permission grants.

Appeals should be assigned to a reviewer who was not the sole original decision-maker in a serious disputed case. Risk flags are leads for human review, not proof.

### 3.3 Support
**Owns:** member/client/partner enquiry intake, status explanation, basic troubleshooting, communication and routing.

**Does not own:** balance changes, payout approval, moderation overturn, campaign publication, risk-case conclusions or staff permission grants.

Support context is read-only unless a separately approved narrow action is defined. Passwords, full payment credentials and unrelated private evidence are never exposed.

### 3.4 Task Operations
**Owns:** task/campaign configuration, instructions, task-specific eligibility, claim concurrency/restrictions, expiry, capacity, readiness, scheduling and publication.

**Does not own:** approval of its own test submissions, payout execution, member ledger changes, client fee exceptions or staff permission grants.

Campaign publication is blocked until the relevant client approval, policy checks, task QA and verified funded-capacity gate are satisfied.

### 3.5 Client Success
**Owns:** client inquiry and onboarding coordination, campaign brief completeness, client communication, reporting preferences, renewals, change requests and client-facing support coordination.

**Does not own:** final legal approval, funding verification, member evidence decisions, member restrictions, payout information or internal fraud/risk notes.

### 3.6 Engineering & Security
**Owns:** technical operations, secure configuration, deployment preparation, access-security support, vulnerability remediation, monitoring and technical incident response.

**Does not own:** commercial acceptance, evidence decisions, financial approval or member conduct findings. Production deployment remains subject to the separate explicit Owner release gate.

### 3.7 Platform Administration
**Owns:** cross-department coordination, incident command where delegated, queue-health oversight, priority arbitration and escalation tracking.

**Does not own:** department decisions by default. Platform Admin must not bypass Finance, Trust & Safety or Operations controls simply because an issue is urgent.

## 4. Permission catalogue

Permissions are action-specific. Each permission record must define: key, plain-language description, allowed action, resource scope, data fields visible, amount/volume ceiling if relevant, effective dates/expiry, delegation eligibility, step-up requirement, second-approval rule and audit event. **Deny by default.** An explicit denial overrides an inherited grant. Permission checks occur on every protected server request and again within sensitive transactions.

### 4.1 Permission keys and intended owners

| Domain | Permission key | Purpose / scope | Default role |
|---|---|---|---|
| Staff | `staff.directory.view` | View minimum staff directory fields | Owner, Platform Admin; Department Head within own team |
| Staff | `staff.invite.request` | Prepare staff invitation request | Department Head; approval by authorized grantor |
| Staff | `staff.invite.approve` | Approve invitation and assigned template | Owner / explicitly delegated Platform Admin |
| Staff | `staff.suspend.request` | Request temporary suspension with reason | Department Head |
| Staff | `staff.suspend.execute` | Execute approved suspension | Owner / delegated Platform Admin |
| Staff | `staff.offboard.execute` | Disable access, revoke sessions/grants, reassign queue | Owner / delegated Platform Admin |
| Permissions | `staff.permissions.view` | View effective permissions within scope | Owner; scoped Department Head |
| Permissions | `staff.permissions.grant` | Grant only delegable permissions within own ceiling | Owner; expressly delegated Department Head |
| Permissions | `staff.permissions.revoke` | Revoke grants within authority | Owner; expressly delegated Department Head |
| Permissions | `staff.templates.manage` | Change permission templates | Owner only |
| Permissions | `staff.delegation.manage` | Create time-bound delegation within own ceiling | Owner; expressly delegated Platform Admin |
| Operations | `tasks.campaign.view` | View campaign operational details | Task Ops; limited Client Success |
| Operations | `tasks.campaign.create` | Create campaign draft | Task Ops |
| Operations | `tasks.campaign.configure` | Configure instructions, criteria, capacity, expiry | Task Ops; scope-bound |
| Operations | `tasks.campaign.publish` | Publish after all gates pass | Authorized Task Ops approver |
| Operations | `tasks.campaign.pause` | Pause campaign within approved reasons/scope | Task Ops; emergency scope separately delegated |
| Operations | `tasks.claim_rules.configure` | Configure task/campaign claim restrictions and expiry | Task Ops |
| Moderation | `moderation.submissions.view` | View assigned submission and necessary evidence | Moderator |
| Moderation | `moderation.submissions.decide` | Approve/reject/hold against disclosed rubric | Moderator; no self-review |
| Moderation | `moderation.corrections.request` | Request correction with reason and deadline | Moderator |
| Appeals | `moderation.appeals.view` | View assigned appeal | Independent appeal reviewer |
| Appeals | `moderation.appeals.decide` | Decide appeal with recorded reasons | Authorized independent reviewer / Head |
| Risk | `risk.cases.view` | View assigned risk case only | Authorized Trust & Safety risk staff |
| Risk | `risk.cases.manage` | Investigate, document, recommend proportionate measures | Authorized risk investigator |
| Risk | `risk.restrictions.approve` | Approve scoped temporary restriction | Authorized Trust & Safety Head / independent reviewer |
| Finance | `finance.funding.view` | View funding evidence/status needed for reconciliation | Finance |
| Finance | `finance.funding.verify` | Record receipt verification against authoritative provider/bank evidence | Finance verifier |
| Finance | `finance.withdrawals.view` | View assigned withdrawal details | Finance |
| Finance | `finance.withdrawals.approve` | Approve eligible request within limit | Independent Finance approver |
| Finance | `finance.payouts.execute` | Execute authorized payout through approved process | Authorized Finance executor |
| Finance | `finance.payouts.reconcile` | Reconcile dispatch and provider/bank outcome | Finance reconciliation role |
| Finance | `finance.refunds.prepare` | Prepare refund/credit request | Finance |
| Finance | `finance.refunds.approve` | Approve refund/credit under configured limits | Independent Finance approver |
| Finance | `finance.ledger.view` | View scoped ledger records | Finance; limited read-only Owner |
| Finance | `finance.ledger.adjust.request` | Request compensating entry with evidence | Finance preparer |
| Finance | `finance.ledger.adjust.approve` | Approve compensating entry | Independent Finance approver |
| Client | `clients.accounts.view` | View assigned client organization profile | Client Success |
| Client | `clients.onboarding.manage` | Coordinate due diligence and onboarding checklist | Client Success |
| Client | `clients.reports.manage` | Configure approved client reporting preferences | Client Success |
| Client | `clients.support.manage` | Handle assigned client support cases | Client Success / Support |
| Support | `support.tickets.view` | View assigned ticket and permitted context | Support |
| Support | `support.tickets.reply` | Send member/client-facing response | Support |
| Support | `support.tickets.route` | Route to authorized department queue | Support |
| Support | `support.context.read` | Read minimal relevant account/task/payment status | Support; read-only |
| Audit | `audit.events.view` | Search audit records within granted scope | Owner; Security/auditor read-only scope |
| Audit | `audit.exports.request` | Request approved export with purpose and filters | Owner / authorized auditor |
| Audit | `audit.exports.approve` | Approve sensitive audit export | Owner / independent authorized approver |
| Security | `security.incidents.manage` | Coordinate technical incident response | Engineering/Security |
| Security | `security.emergency.pause` | Activate specified pause scope only | Owner / expressly named emergency delegate |
| Security | `security.emergency.resume` | Resume after documented safety checks | Owner / separately authorized delegate |
| System | `system.health.view` | View operational health summaries | Platform Admin, Engineering/Security |
| System | `system.configuration.change` | Change non-secret scoped settings under change control | Engineering/Security; Owner approval where reserved |
| System | `system.secrets.manage` | Manage secret material | Owner-only by default; never displayed in UI |

These are a proposed catalogue, not deployed permission keys. Phase Nine must refine audit, security and emergency scopes; Phase Six must finalize financial approval roles and limits; Phase Two must align any user-facing policy with approved terms.

### 4.2 Permission evaluation rules

1. Authenticate the staff identity and current session.
2. Confirm active staff status and required step-up authentication.
3. Resolve authority tier and department assignment.
4. Resolve template grants, individual grants and explicit denials; denial wins.
5. Enforce resource scope (department, campaign, case, assigned record, client organization).
6. Enforce amount, cumulative volume, action count and time-window limits.
7. Confirm the actor is not the maker on a maker-checker action.
8. Re-check state and authority inside the transaction immediately before mutation.
9. Record the action and approval chain in the audit trail.
10. Fail closed if permission service, scope, limits or audit write cannot be verified for a sensitive action.

No permission is inferred from a route, UI visibility, email domain, client account, member role or department label.

## 5. Separation-of-duties matrix

| Sensitive activity | Initiator / preparer | Independent approver | Executor / reviewer | Prohibited combination |
|---|---|---|---|---|
| Submission approval/rejection | Moderator | Not normally a second approval; sampled by Head | Moderator | Finance staff cannot decide evidence |
| Submission appeal | Member / Support intake | Independent appeal reviewer | Reviewer not sole original decision-maker | Original sole reviewer must not decide own appeal |
| Withdrawal | Finance preparer / workflow | Separate Finance approver when threshold/rule requires | Authorized Finance executor | Same actor cannot initiate and approve |
| Payout batch | Finance preparer | Separate authorized approver | Finance executor; reconciliation by separate reviewer where practical | No self-approval; no moderator execution |
| Funding verification | Finance verifier | Second verifier for configured high-risk/exception cases | Reconciler confirms ledger/campaign state | Client Success cannot mark funds verified |
| Refund / credit | Finance preparer | Independent approver | Finance executor; reconciliation recorded | No one-person request/approve/execute for exceptional refunds |
| Ledger correction | Finance preparer | Independent Finance approver | System posts linked compensating entry | No direct overwrite; no self-approval |
| Campaign publication | Task Ops preparer | Authorized readiness approver | Task Ops publisher after funding and QA gates | Preparer cannot bypass missing funding/client approval |
| Staff permission grant | Authorized grantor | Owner/independent approver for privilege escalation | Permission service applies grant | Grantor cannot grant beyond own ceiling or self-escalate |
| Staff offboarding | Department Head / HR-style request | Owner or delegated approver | Authorized administrator revokes access | Departing staff cannot approve own access change |
| Sensitive data export | Authorized requester | Independent privacy/security approver | Authorized export service | Requester cannot self-approve high-risk export |
| Emergency pause | Authorized incident commander | Confirmation/second approver if safe and required by scope | Control service enforces pause | UI-only pause or unauthorized resume prohibited |
| Emergency resume | Incident owner | Independent safety/operations check | Authorized control operator | Same actor cannot waive unresolved safety gate without explicit emergency authority |

The exact monetary thresholds, volume limits, categories requiring dual approval and permitted emergency exceptions are Owner decisions. Until set, high-impact actions stay in a pending approval state rather than being treated as implicitly authorized.

## 6. Department standard operating procedures

Every case must have an owner, status, timestamps, evidence references, reason codes, action history and closure result. The following procedures define the minimum workflow; they are not a substitute for Phase Two legal review or Phase Six financial policy approval.

### SOP 1 — Submission moderation
**Intake:** submission enters the review queue with task version, member submission, evidence and server timestamps.
**Evidence:** compare only against the acceptance criteria visible when the member accepted the task; inspect permitted evidence and relevant history.
**Decision authority:** assigned moderator may approve, reject with a structured reason, request correction or hold/escalate within permission scope. No reviewer may approve their own test work.
**Service target:** queue priority and aging are visible; numerical response target remains Owner-approved after baseline measurement.
**Escalation:** unclear rubric → Task Operations; suspected abuse → restricted Risk queue; appeal → independent reviewer.
**Audit:** reviewer, task/submission version, criteria version, decision, reason, evidence references, timestamps and member notice.
**Closure:** member receives a clear status and actionable explanation; appeal route remains available.

### SOP 2 — Member appeal
**Intake:** appeal is linked to the original decision and received within the published appeal window (window to be approved in Phase Two).
**Evidence:** original instructions, task version, submission evidence, review reason, correction history and member explanation.
**Decision authority:** independent Trust & Safety reviewer; Department Head handles conflict or complex escalation.
**Service target:** acknowledge and decide against a published target only after capacity baseline and policy approval.
**Escalation:** conflict of interest, potential systemic rubric issue or material member harm → Department Head / Platform Admin.
**Audit:** appeal receipt, assigned reviewer, evidence, conflicts, communications, decision and reasons.
**Closure:** member receives outcome and any correction; record is corrected through an auditable event if the original decision was wrong.

### SOP 3 — Withdrawal and payout
**Intake:** eligible withdrawal request enters Finance queue only after server-side eligibility checks; risk-held requests enter a separate restricted queue.
**Evidence:** request ID, approved amount/currency, destination reference, current status, relevant ledger references and verified provider/bank evidence. Expose full destination only to staff whose task requires it.
**Decision authority:** Finance reviewer validates; independent approver required by configured thresholds/rules; executor dispatches only approved requests.
**Service target:** track age by state; provider-dependent processing time is not represented as TaskHarbor-controlled.
**Escalation:** destination change, mismatch, duplicate, suspected account compromise, provider uncertainty or limit breach → Risk/Finance Head.
**Audit:** requester, preparer, approver, executor, amount, currency, destination reference (masked where possible), provider reference, idempotency key and every state transition.
**Closure:** reconcile final paid/failed/reversed status; notify member truthfully; never infer payment success from a submitted request.

### SOP 4 — Campaign funding verification
**Intake:** client payment evidence and expected invoice/installment are matched to a campaign funding record.
**Evidence:** authoritative bank/provider transaction confirmation, amount, currency, payer/reference, timestamp, fees and allocation.
**Decision authority:** Finance verifier records verified/unverified/exception status; Client Success may communicate but cannot verify receipt.
**Service target:** show verification queue age; no promise until actual bank/provider confirmation is available.
**Escalation:** partial, duplicate, unmatched, reversed, suspicious or wrong-currency payment → Finance Head; suspected fraud → Risk.
**Audit:** source evidence reference, verifier, reconciliation result, allocation, exception and timestamp.
**Closure:** update campaign capacity only after verified receipt and reconciliation; uploaded receipt alone is not proof of funds.

### SOP 5 — Campaign readiness and publication
**Intake:** Client Success submits a complete approved campaign brief to Task Operations.
**Evidence:** client authority/due diligence outcome, approved agreement/order form, client-approved brief, acceptance rubric, task instructions, reward unit, schedule, eligibility, capacity and verified funding state.
**Decision authority:** Task Operations checks readiness; required policy, funding, risk and client approvals must already exist. Authorized publisher releases only the approved version.
**Service target:** measure time from complete brief to decision; incomplete briefs pause the clock with a recorded reason.
**Escalation:** legal/policy uncertainty → Owner/legal review; funding shortfall → Finance; unsafe/unclear task → Trust & Safety/Operations Head.
**Audit:** brief/version, checklist results, approvals, funding snapshot, publisher, publication timestamp and change history.
**Closure:** publish or return with specific blockers; never expose unfunded capacity.

### SOP 6 — Client support and campaign change requests
**Intake:** ticket linked to client organization and campaign, categorized by billing, delivery, scope, access, report or complaint.
**Evidence:** agreement/order form, campaign version, communication history, authorized client contact and relevant aggregate report.
**Decision authority:** Client Success owns coordination; Finance decides financial records/refunds; Task Ops decides operational feasibility; Owner/legal decides reserved contract/policy exceptions.
**Service target:** acknowledge and resolve by category once targets are approved; track first response and resolution separately.
**Escalation:** disputed invoice → Finance; material scope/fee/eligibility change → approval workflow; complaint about member treatment → Trust & Safety/Support.
**Audit:** requester authority, request, affected version, impact, approvals, client notice and final resolution.
**Closure:** no material change takes effect until documented approval; earned member rewards and accepted terms remain protected.

### SOP 7 — Staff permission change
**Intake:** authorized manager submits a permission request with business need, scope, duration and target staff member.
**Evidence:** role, department, existing effective permissions, conflicts, requested resource scope, limits, expiry and training status.
**Decision authority:** grantor must possess explicit delegation rights; Owner approves tier elevation, global templates and reserved privileges.
**Service target:** urgency is classified; no access is granted merely to meet an informal deadline.
**Escalation:** conflict, privilege escalation or emergency access → Owner and Security.
**Audit:** requester, approver, grantor, before/after effective permissions, reason, scope, expiry and session invalidation where required.
**Closure:** access is tested against allowed and denied cases; temporary grants expire automatically and are reviewed.

### SOP 8 — Refund or client credit
**Intake:** client request or campaign closeout creates a finance case linked to agreement and campaign.
**Evidence:** verified incoming funds, fees, used/reserved funds, earned and pending member obligations, refund/credit terms, disputes and payment-provider constraints.
**Decision authority:** Finance prepares calculation; independent approver approves within delegated limit; Owner handles reserved exceptions.
**Service target:** track from complete case; external provider timing is reported separately.
**Escalation:** disputed cancellation fee, legal uncertainty, chargeback or insufficient remaining funds → Owner/Finance Head/legal review.
**Audit:** calculation inputs, obligations protected, deductions/fees, approval, payment/credit reference and reconciliation.
**Closure:** refund or credit only after approved terms and reconciliation; never debit member earnings or erase valid obligations.

### SOP 9 — Risk escalation and investigation
**Intake:** signal, report or referral creates a restricted case with source and confidence; a flag is not a finding.
**Evidence:** only lawfully collected, relevant records; distinguish direct evidence, inference and unknowns. Shared IP/device/location/payment destination alone is not proof.
**Decision authority:** assigned investigator assesses; Trust & Safety Head approves proportionate restrictions; serious or cross-team incidents escalate.
**Service target:** prioritize by severity and potential harm; do not set automatic penalties from unverified signals.
**Escalation:** potential staff misconduct → Owner/independent investigator; financial exposure → Finance; security incident → Engineering/Security.
**Audit:** signal source, evidence provenance, access, investigator, reasoning, action, notice, review and appeal.
**Closure:** record substantiated/unsubstantiated/inconclusive result; remove or correct inaccurate restrictions and preserve an appeal path.

### SOP 10 — Sensitive data export
**Intake:** export request specifies purpose, requester, fields, subjects, scope, destination and retention/deletion plan.
**Evidence:** authority, lawful purpose/approved policy, minimum necessary field list, recipient and security method.
**Decision authority:** data owner plus independent privacy/security approver for sensitive or bulk export; Owner handles reserved cases.
**Service target:** no speed target overrides review.
**Escalation:** unclear purpose, cross-border transfer, broad personal data or external recipient → Owner and qualified privacy/legal review.
**Audit:** requester, approver, query/filter scope, fields, row count, export time, destination, expiry and download/access event.
**Closure:** secure delivery, recipient confirmation where appropriate, expiry/deletion follow-up and retained audit metadata; never log export contents or secrets.

### SOP 11 — Security and operational incident
**Intake:** alert or report creates an incident with severity, affected service, start time and incident commander.
**Evidence:** relevant logs, health checks, deployment/change references and affected record identifiers; minimize personal data and preserve integrity.
**Decision authority:** Engineering/Security leads technical response; Platform Admin coordinates business impact; Owner approves reserved actions and production release decisions.
**Service target:** severity-based response targets are to be approved after on-call capability exists; do not claim 24/7 coverage without staffing.
**Escalation:** suspected data breach → Owner/privacy counsel; payment uncertainty → Finance; member harm → Support/Trust & Safety.
**Audit:** detection, triage, scope, decisions, pause/resume, notifications, evidence preservation, recovery and post-incident review.
**Closure:** verify service recovery, reconcile affected workflows, document root cause and actions; emergency access expires and receives independent review.

## 7. Admin information architecture and sitemap

The staff application is a distinct back-office surface. Menu visibility follows effective permissions, but API data and actions are independently scoped server-side.

| Workspace | Main navigation | Core user journey | Sensitive data / forbidden capability |
|---|---|---|---|
| Owner overview | Executive overview, reserved approvals, governance, staff, audit, system health | Review exposure → inspect approval/incident → decide or delegate → audit | Broad financial/risk visibility under Owner authority; cannot rewrite audit history |
| Platform Admin | Operations overview, cross-team queues, incidents, escalations | Detect bottleneck → assign incident owner → coordinate teams → verify closure | No automatic unrestricted gateway secrets, payout or moderation decision rights |
| Finance desk | Funding, withdrawals, payout batches, refunds/credits, reconciliation, finance reports | Verify → prepare → approve independently → execute → reconcile | Member financial records scoped to need; no evidence decision or secret exposure by default |
| Trust & Safety | Submission review, corrections, appeals, conduct, restricted risk cases, QA sampling | Inspect criteria/evidence → decide → communicate → appeal/escalate | Risk notes restricted; no payout execution or ledger edits |
| Support inbox | Member/client/partner tickets, permitted context, routing, knowledge base | Verify requester → inspect minimum context → answer/route → close | No password access, balance edit, payout approval or moderation override |
| Task Operations | Campaign intake, task builder, task inventory, eligibility, claim rules, expiry, capacity, publication | Receive approved brief → configure → QA → verify gates → publish/monitor | No funding verification, own-test approval, ledger change or staff grants |
| Client Success | Client organizations, onboarding checklist, briefs, campaign coordination, reports, client cases | Qualify → coordinate due diligence → scope → handoff → report/support | No member identity, personal earnings, payout destinations or internal risk data |
| Engineering & Security | System health, technical incidents, change/deployment records, security findings | Detect → contain → remediate → test → document | No routine financial/moderation authority; secrets handled only through approved secure mechanism |

### 7.1 Navigation and screen patterns

- **Global shell:** page title/breadcrumb, permission-aware search, notification centre, real system-health state, staff identity, help and session/security controls.
- **Queue pages:** filters, saved views, priority, owner, age, status, due time, bulk-safe actions and pagination; always show why an item is assigned to the viewer.
- **Detail pages:** immutable record identity, timeline, relevant source records, evidence panel, permitted action panel, internal notes separated from member/client messages.
- **Approval pages:** original request, maker identity, evidence, policy/limit check, conflict warning, approve/deny with reason, and independent actor identity.
- **Staff pages:** staff status, department, manager, template, effective permissions, individual overrides, scopes, limits, expiry, training and audit history.
- **Empty/error states:** explain “no records”, “data unavailable”, “not authorized” and “service error” distinctly. Never substitute fabricated sample numbers in production.
- **Responsive use:** desktop-first dense workflows remain keyboard accessible and usable on tablet; high-risk approval flows must not be compressed into ambiguous one-tap controls.

### 7.2 Low-fidelity page wireframes

**Department queue**

```text
[Workspace] / [Queue]                 [Search] [Saved view] [My work]
[Status] [Priority] [Age] [Department] [Assignee] [Date range]
------------------------------------------------------------------
ID | Type | Priority | Owner | Created | Age | Due | State
------------------------------------------------------------------
Selected record summary and permitted actions
[Source evidence / linked records]     [Decision / reason / escalation]
[Internal note — staff only]           [Member/client message — separate]
[Timeline: assignment → evidence → action → notice → closure]
```

**Sensitive approval**

```text
Approval request: [immutable reference]       State: Awaiting independent review
Initiated by: [staff]  Requested at: [time]   Scope/limit: [verified policy]
Reason and supporting evidence
Policy checks: [pass/fail/unknown]  Conflict check: [pass/fail]
[Approve] [Reject with reason] [Return for more evidence]
Approver identity + step-up confirmation + audit receipt
```

**Staff permission editor**

```text
Staff identity | Department | Status | Manager | Training
Template | Inherited grants | Individual grants | Explicit denials
Resource scope | Amount/volume limits | Effective from | Expiry
Delegation ceiling | Second approval? | Step-up required?
Effective-permission preview | Conflict warnings | Audit history
```

## 8. Operational queues, assignment and workload

Every queue item must have a stable ID, category, status, priority, created/updated timestamps, current owner/team, due-time policy (if any), linked entities, evidence references, reason for escalation and immutable action history.

### 8.1 Queue rules

- **Priority:** Critical (active safety/security/financial integrity incident), High (time-sensitive member/client harm or blocked campaign), Normal (routine work), Low (non-blocking administrative work). Severity definitions and routing are configured by queue; priority cannot be used to skip required approvals.
- **Assignment:** team queue first, then named specialist. Assignment requires compatible permission and training. Work may be claimed by one reviewer at a time using server-side locking/lease semantics.
- **Reassignment:** record previous and new owner, actor, time and reason. Reassign on leave, conflict, overload or skill mismatch.
- **Due time:** calculated from approved queue policy and operating calendar. If no SLA has been approved, show age only and label due time “not configured”; do not invent a deadline.
- **Escalation:** notify the department head when due time is at risk or a blocker requires authority outside the specialist's scope. Platform Admin coordinates cross-department cases; Owner handles reserved decisions.
- **Aging:** show age bands and oldest item; do not hide old cases by resetting timestamps or moving queues.
- **Duplicates:** link duplicate cases to a canonical record; preserve each incoming report and its evidence. Do not delete duplicates that may evidence abuse or a repeated issue.
- **Bulk actions:** disabled by default for payouts, ledger, staff permissions, restrictions, appeals and sensitive exports. Any future bulk action needs preview, row-level validation, strict count/value caps, maker-checker where applicable, idempotency and audit.
- **Quality sampling:** department heads sample decisions for consistency and accuracy. Sampling rate remains a configurable Owner-approved value; no percentage is assumed here.
- **Workload balancing:** consider case complexity, urgency, specialist capability and leave; raw item count alone is not a fair measure.

### 8.2 Queue states

Common states: **new → triaged → assigned → in progress → awaiting information → awaiting approval → escalated → resolved → closed**. A case may be reopened with a linked reason and preserved history. Domain-specific states (e.g., payout processing or submission correction) remain authoritative; the common queue state must not overwrite domain state.

## 9. KPI dictionary and staff accountability

All metrics must have an owner, formula, denominator, time window, data source, exclusions, refresh/as-of timestamp and known limitations. Until source data is verified, show “not available” rather than zero. No current value or target is asserted by this document.

| KPI | Definition / formula | Owner | Guardrail |
|---|---|---|---|
| Queue backlog | Count of eligible open items at snapshot time, by queue and priority | Department Head | Exclude closed/duplicate-linked items only by documented rule |
| Oldest queue age | Current time minus earliest valid created time among open items | Department Head | Reassignment does not reset created time |
| First response time | First human response timestamp minus valid intake timestamp | Support / Client Success | Separate automated acknowledgement from human response |
| Resolution time | Final resolved timestamp minus valid intake timestamp, with reopen policy stated | Department Head | Report median and percentiles, not only average |
| Review turnaround | Decision timestamp minus submission-entered-review timestamp | Trust & Safety | Segment by task type/complexity and holds |
| Appeal overturn rate | Appeals changing the original outcome ÷ appeals decided | Trust & Safety | Pair with appeal volume and case mix; not a rejection quota |
| Review quality error rate | Sampled decisions found inconsistent with published rubric ÷ sampled decisions | Trust & Safety | Publish sample method and confidence limitations |
| Rework/correction rate | Submissions receiving correction ÷ submissions reviewed | Task Ops + Trust & Safety | Segment by task version; use to improve instructions, not blame members |
| Funding verification time | Verified/unverified decision time minus complete evidence receipt time | Finance | Exclude periods awaiting client/provider evidence separately |
| Payout processing age | Time in each payout state; report dispatch and provider settlement separately | Finance | A request is not proof of payment |
| Reconciliation exception rate | Unmatched/exception transactions ÷ transactions reconciled in period | Finance | Include age and value of exceptions |
| Publication readiness time | Publication decision minus receipt of complete campaign brief | Task Ops | Pause clock only for recorded missing inputs |
| Campaign publication defect rate | Published campaigns requiring material correction due to internal readiness miss ÷ campaigns published | Task Ops | Exclude client-approved post-publication changes |
| Permission review completion | Staff accounts reviewed by due date ÷ staff accounts due for review | Owner / Platform Admin | Never count inactive or departed accounts as reviewed without action |
| Offboarding completion time | Access disable timestamp minus approved offboarding trigger | Owner / Platform Admin | Session/token revocation is the security completion point |
| Audit completeness | Sensitive actions with required audit fields ÷ sensitive actions sampled | Engineering/Security + Owner | Missing audit events are control failures, not zero activity |
| Security incident time to contain | Containment timestamp minus detection timestamp | Engineering/Security | Segment by severity; do not hide detection delay |
| Export compliance | Approved exports with scope, recipient, expiry and audit evidence ÷ exports sampled | Owner / Security | Any unapproved export is a critical exception |

### 9.1 Fair performance principles

- Assess quality, correctness, policy consistency, member/client impact and audit completeness alongside speed.
- Do not reward high rejection rates, high restriction counts, high payout throughput without reconciliation, or low appeal overturn achieved by discouraging appeals.
- Review case mix and complexity before comparing staff or departments.
- Use coaching and calibration for inconsistent decisions; investigate misconduct through a separate fair process.
- Individual staff metrics are access-restricted and should not become public rankings.
- Proposed service targets must be approved only after an operating baseline, support hours and actual staffing capacity are known.

## 10. Escalation and RACI

### 10.1 Escalation path

| Trigger | First owner | Escalate to | Owner involvement |
|---|---|---|---|
| Routine queue item | Assigned specialist | Department Head if blocked/overdue | No, unless reserved decision |
| Conflicting or unclear task rubric | Moderator / Task Ops | Task Ops Head + Trust & Safety Head | If material policy or client-contract change |
| Member appeal against original review | Independent reviewer | Trust & Safety Head | Only systemic/high-impact exception |
| Withdrawal mismatch or provider uncertainty | Finance specialist | Finance Head + Risk as appropriate | Reserved/high-value/serious incident |
| Unmatched client funding | Finance verifier | Finance Head; Client Success informed | Legal/custody or exceptional funding decision |
| Client scope/fee/refund dispute | Client Success | Finance / Task Ops / Platform Admin | Reserved contract/policy exception |
| Cross-department service incident | Department Head | Platform Admin incident coordinator | Critical platform-wide risk |
| Suspected staff misconduct | Independent manager / Security | Owner or independent investigator | Yes |
| Security/privacy incident | Engineering/Security | Owner + privacy/legal adviser where relevant | Yes |
| Permission escalation / Owner-level access | Requesting Head | Owner | Yes |
| Emergency pause/resume | Authorized incident commander | Platform Admin + affected Heads | Owner or named delegate per scope |

### 10.2 RACI matrix

**R = Responsible; A = Accountable; C = Consulted; I = Informed.** This phase refines Phase One's RACI for staff operations. Owner approval is required before it becomes the live authority schedule.

| Activity | Owner | Platform Admin | Client Success | Task Ops | Trust & Safety | Finance | Support | Eng/Security |
|---|---|---|---|---|---|---|---|---|
| Senior appointments / authority ceilings | A/R | C | I | I | I | I | I | C |
| Routine staff onboarding request | A | C | R* | R* | R* | R* | R* | C |
| Permission grant within delegated scope | A* | R* | I | I | I | I | I | C |
| Client due diligence coordination | I | I | A/R | C | C | C | I | I |
| Campaign brief completeness | I | I | A/R | R | C | C | I | I |
| Campaign readiness / publication | I | I | C | A/R | C | C | I | C |
| Funding verification | I | I | C | I | I | A/R | I | C |
| Submission review | I | I | I | C | A/R | I | I | I |
| Submission appeal | I | I | I | C | A/R (independent reviewer) | I | C | I |
| Risk investigation | I | I | I | C | A/R | C | C | C |
| Withdrawal/payout approval and execution | A* | I | I | I | C | R** | I | C |
| Refund/credit | A* | I | C | I | I | R** | I | C |
| Member/client ticket intake | I | I | C | C | C | C | A/R | I |
| Security incident technical response | I/A* | C | I | I | C | C | I | A/R |
| Emergency pause/resume | A* | R* | C | R* | R* | R* | I | C |
| Staff offboarding | A | R* | I | I | I | I | I | C |
| Sensitive data export | A* | C | C | C | C | C | I | R* |
| Production release approval | A | R | I | I | C | C | I | R |

`*` Only within explicit delegation and scope; Owner remains accountable for reserved authority. `**` Finance prepares/processes; independent maker-checker approval applies where configured. RACI does not authorize self-approval.

## 11. Staff onboarding, training, review and offboarding

### 11.1 Onboarding
1. Department Head documents role need, scope, manager and expected duration.
2. Owner/delegated grantor approves appointment and permission template.
3. Identity is verified proportionately; staff agreement/confidentiality acknowledgement is completed.
4. Required training and conflict declaration are recorded.
5. Account is invited with time-limited activation; strong authentication is configured.
6. Effective permissions and prohibited actions are shown to the staff member.
7. Department Head validates access with a least-privilege checklist and records sign-off.

### 11.2 Ongoing review
- Department Head reviews queue access, training, conflicts, quality and temporary grants at an Owner-approved cadence.
- Owner/Platform Admin reviews privileged roles and department-head delegation.
- Permission changes, role changes, leave, conflicts and changed duties trigger an out-of-cycle review.
- Temporary grants expire automatically; scheduled cleanup is not the enforcement mechanism.
- Staff must report suspected credential compromise, data mishandling, conflicts and errors promptly.

### 11.3 Leave and acting coverage
- Department Head nominates a qualified acting person and defines the minimum required scope and time window.
- Approver confirms the delegate's existing authority ceiling and conflict status.
- Access is time-bound, visibly marked as acting coverage and automatically expires.
- No acting assignment transfers Owner identity, global template control, gateway secrets or audit control.
- Open cases are explicitly reassigned with full history.

### 11.4 Offboarding
1. Approved departure/suspension event is recorded.
2. Staff account is disabled immediately at the authorized effective time.
3. Active sessions, refresh tokens, API tokens and temporary grants are revoked.
4. Open cases, approvals and queues are reassigned.
5. Secrets or credentials the staff member could access are rotated where exposure risk warrants.
6. Equipment and data return/deletion obligations are completed under policy.
7. Historical staff, action and audit records are retained under approved retention rules.
8. Completion is independently checked and recorded.

## 12. Owner decisions and dependencies

| Decision | Proposed default | Status / dependency |
|---|---|---|
| Final department names and reporting lines | Six departments in this document; Risk remains a restricted Trust & Safety function initially | Owner approval |
| Staff headcount and named appointments | No assumed headcount or names | Owner decision after workload and budget review |
| Permission key finalization and template ownership | Catalogue in Section 4 as draft | Phase Nine security design; Owner approval |
| Monetary approval thresholds and daily/batch caps | Configurable, no numeric threshold selected | Phase Six financial controls + Owner |
| Maker-checker coverage | Apply to sensitive financial, privilege and export actions | Phase Six and Phase Nine refinement |
| SLA hours, response windows and support coverage | Measure age first; set targets after staffing/baseline | Owner decision |
| Appeal window and correction deadlines | Must be explicit in member terms; no new period chosen here | Phase Two legal/policy work |
| Staff screening, employment status and agreements | Proportionate and legally reviewed | Owner + Ugandan advocate |
| Staff data retention and access to audit exports | Least privilege, documented retention and independent approval | Phase Two privacy review + Phase Nine |
| Emergency pause/resume scopes and acting authority | Independently scoped and time-bound | Phase Nine security/emergency design |
| Quality sampling rate | Configurable; no percentage selected | Owner approval after pilot baseline |

### Dependencies
- **Phase Two:** legal/policy clauses, member/client notices, privacy, appeal windows, staff agreements and retention.
- **Phase Three:** client due diligence, commercial handoff, campaign readiness and client service lifecycle.
- **Phase Four:** submission/moderation and member appeal events, task eligibility and claim operations.
- **Phase Six:** funding verification, withdrawals, refunds, reconciliation, monetary limits and maker-checker thresholds.
- **Phase Seven:** client portal data boundaries, reporting permissions and client support handoff.
- **Phase Eight:** risk case handling, evidence and proportionate restriction workflows.
- **Phase Nine:** technical authorization enforcement, audit, staff sessions, emergency controls and security review.
- **Phase Ten:** architecture selection and implementation planning. No technical discovery or RBAC implementation is performed in Phase Five.

## 13. Acceptance checklist and verification

| Acceptance criterion | Evidence in this deliverable | Status |
|---|---|---|
| Organization, role tiers and department ownership defined | Sections 1–3 | Addressed as proposed operating model |
| Staffing, hiring profiles, onboarding, training, leave, conflicts and offboarding defined | Sections 1.2 and 11 | Addressed; actual appointments remain Owner decision |
| Granular permissions include scope, limits, expiry and delegation | Section 4 | Catalogue proposed; implementation deferred |
| Separation of duties and approval chains defined | Section 5 | Addressed; thresholds depend on Phase Six/Owner |
| Department SOPs include intake, evidence, authority, service target, escalation, audit and closure | Section 6 | 11 SOPs specified; numerical SLAs remain unresolved |
| Role-aware admin navigation and workspace definitions | Section 7 | Addressed |
| Operational queue priority, assignment, reassignment, aging, duplicates and bulk controls | Section 8 | Addressed |
| Fair staff performance measures and KPI definitions | Section 9 | Addressed; no fabricated baselines/targets |
| Escalation and RACI matrix | Section 10 | Addressed; final authority schedule needs Owner approval |
| Staff lifecycle and acting coverage | Section 11 | Addressed |
| Outstanding decisions and dependencies visible | Section 12 | Addressed |

### Verification performed
- Compared the phase requirements with `PHASES/Phase_Five.md`.
- Reconciled authority tiers and department boundaries against `ADMIN_ARCHITECTURE_AND_IMPLEMENTATION_PLAN.md`.
- Reconciled navigation, queue patterns, moderation, staff management and audit expectations against `Admin_UI.md`.
- Reconciled staff authority and cross-department RACI against Phase One's Product Vision and Operating Model.
- Cross-checked the superseded implementation roadmap and current `TASKHARBOR_POLICIES.md` for legacy assumptions and confirmed policy constraints.
- Confirmed this phase is specification-only: no RBAC, workflow, UI or database implementation was authorized or performed.
- No live data, credentials, member records, financial records, deployment settings or production services were accessed or changed.

**Verification limitation:** This is a requirements/documentation deliverable. No application behavior can be claimed as implemented or tested. Technical enforcement, browser testing and integration tests belong to later phases.

## 14. Handover

**Outcome:** Phase Five operating model and admin requirements documented for Owner review and downstream security/finance implementation.

**Created file:** `PHASES/DELIVERABLES/STAFF_ORGANIZATION_AND_OPERATIONS.md`.

**Key decisions preserved:** management is an authority tier, not a department; Risk is initially a restricted Trust & Safety function; Finance and Moderation remain separated; no self-approval; permissions are deny-by-default and scoped; no assumed staff names/headcount; no fabricated KPIs; no production or live-data changes.

**Remaining Owner decisions:** final department structure, staffing, employment arrangements, SLA targets, permission ceilings, monetary thresholds, maker-checker coverage, acting authority, emergency scopes and quality sampling.

**Next phase dependencies:** Phase Six must set finance controls/limits; Phase Eight must refine risk operations; Phase Nine must convert these requirements into enforceable security/RBAC/audit controls; Phase Ten owns technical discovery and architecture selection.

## Owner decision alignment — 17 December 2026 (O-16, O-19)

- Make staff access deny-by-default and scope it to resource, client/tenant, campaign, action, ceiling and expiry. Role names alone do not grant unrestricted access to member/client private or financial data.
- Enforce maker-checker and incompatible-role rules for payouts, refunds, ledger corrections, funding verification, staff grants, sensitive exports and evidence decisions. Initiator cannot approve own action; separate initiation, approval, execution and reconciliation.
- Emergency authority is limited to pausing/containing operations (new claims, campaign publication, queued-not-dispatched payouts, integrations). It does not permit reversal of accepted provider payments, deletion of obligations or unreviewed ledger edits. Require reason, alert, immutable audit and independent post-event review.
- Reward complaints must use submission/evidence/rubric/review/approval/ledger history. Trust & Safety/Support investigate within scope; Finance controls ledger correction/reconciliation with independent approval. Keep worker payout/contact information out of client-facing case views.
- Exact numeric limits, role appointments and delegation ceilings remain Owner decisions; do not invent them.

Add these to the permission matrix, SOPs, RACI and acceptance checklist. This remains a specification; no RBAC implementation is claimed.
