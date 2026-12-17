<!-- This File is under use -->
# TaskHarbor — Client Portal, Reporting, Billing Visibility and Support

**Phase:** Seven  
**Status:** Product specification; proposed for Owner approval  
**Prepared:** 11 December 2026  
**Authority:** This is a planning specification, not authorization to deploy, collect payments, publish legal terms or implement financial workflows. Financial definitions depend on Phase Six; contract/privacy terms depend on Phase Two and qualified Ugandan legal review.

## 1. Outcome and hard boundaries

The client workspace is a separate authenticated organization product. It provides a verified client with access to its own organization, campaign scope, commercial documents, funding/billing records, aggregate delivery, reports and support cases.

It is not an admin console, task-review tool, member directory, payout system or accounting source of truth.

1. Every read, mutation, notification, attachment, report and export is authorized server-side against user, active organization membership, role, campaign scope and resource state.
2. Organization isolation is mandatory. Guessed IDs, URLs, browser state, cache entries or export jobs never grant access.
3. Clients may see aggregate participant spend. In a campaign explicitly configured for client review, an authorized client reviewer may also see only the pseudonymous submission and the minimum evidence necessary to assess it against the pre-disclosed rubric. Clients never see member names, usernames, emails, contact details, individual earnings, payout destinations, wallets, unrelated/private evidence, staff notes, risk signals or another client's records.
4. Client roles cannot approve/reject submissions by default. A separately granted, campaign-scoped reviewer permission may record a decision only for a campaign declared client-reviewed before member acceptance. Client reviewers cannot change reward amounts, edit the internal ledger, initiate/approve payouts, grant staff permissions, alter risk decisions or access staff queues.
5. Quoted, contracted, invoiced, received, verified/funded, budgeted, reserved, committed, approved, paid, fees, refunds, credits and remaining are distinct measures.
6. An invoice, uploaded receipt, screenshot or client assertion is not proof of settled/reconciled funding.
7. No mock, seeded, estimated or stale metric is presented as live fact. Each metric has a definition, source, period/cut-off and last-updated timestamp.
8. Email reports are optional and separate from dashboard access. Optional email opt-out does not disable portal access or required security notices.
9. Do not promise an SLA, payment rail, country coverage or capability without verified service capacity and approval.
10. Client amendments do not silently change accepted task terms or reduce earned member obligations.

## 2. Client identity and organization model

### 2.1 Entities

| Entity | Required information and controls |
|---|---|
| Client organization | Stable ID, legal/display name, jurisdiction, verification state, billing profile reference, lifecycle status and timestamps |
| Client user | Stable user ID, verified login identifier, authentication/MFA state, recovery state and active/suspended state |
| Organization membership | Organization/user IDs, role grants, campaign scopes, invited/active/suspended/revoked status, inviter, accepted/expiry timestamps and audit references |
| Campaign access grant | Organization/campaign IDs, allowed actions, grantor, expiry, revocation and audit reference |
| Invitation | High-entropy single-use token stored hashed, recipient, role/scope, inviter, issued/expiry/accepted/revoked timestamps |
| Billing profile | Verified billing/notice contacts, legal/tax fields only when required, preferred currency and timezone |
| Report subscription | Organization/campaign scope, report/event type, recipient, cadence, timezone, consent, activation/revocation and delivery history |

Organization is the tenant boundary. A user in multiple organizations must explicitly switch context; the active organization is visible and revalidated on every request. Context switching invalidates organization-scoped caches.

### 2.2 Organization lifecycle

- Pending verification: sensitive access and campaign commitment remain unavailable.
- Verified: proportionate identity/authority checks are completed by authorized staff.
- Active: capabilities follow agreement, campaign state and user role.
- Restricted: selected capabilities are paused for a documented reason; permitted historical access remains scoped.
- Closed: no new activity; records remain subject to retention, legal hold and contract duties.

A client cannot self-approve verification. Invitation acceptance does not bypass organization checks.

### 2.3 Invitations, removal and recovery

1. An owner or explicitly delegated team manager invites a named recipient with organization, role, campaign scope, inviter and expiry.
2. Recipient authenticates, verifies control of the invited address and accepts.
3. Server rechecks validity, expiry, single-use state, revocation and grantor authority.
4. Activation and resulting grants are audited.
5. Expired/revoked tokens cannot be reused; reissue creates a new record.
6. Removal revokes organization access, sessions/grants and subscriptions without deleting other memberships or historical audit evidence.
7. Owner transfer requires re-authentication/step-up, verification of the new owner's authority, acceptance, and an audit trail of both parties, reason, approver and timestamps.
8. Sole-owner recovery uses independent support verification; support cannot assign ownership based on an email request alone.

Invitation expiry, recovery authority and team limits are Owner decisions; no default duration is invented here.

## 3. Client roles and permissions

Roles are permission bundles, not proof of legal signatory authority. Apply deny-by-default and least privilege. Effective grants and denials are evaluated server-side.

| Capability | Organization Owner | Campaign Manager | Finance Viewer | General Viewer |
|---|---|---|---|---|
| View organization and permitted campaigns | Yes | Assigned scope | Assigned/all org scope | Assigned scope |
| Invite/manage client users | Yes | No by default | No | No |
| Grant/revoke client roles | Yes, within client ceiling | No | No | No |
| View aggregate campaign delivery | Yes | Assigned | Assigned | Assigned |
| Draft/request campaign brief or amendment | Yes | Assigned | No | No |
| Accept order/contract | Only if verified signatory authority recorded | Only if separately recorded | No | No |
| View proposal/order | Yes | Assigned | Assigned | Assigned |
| View invoices, receipts, client transactions | Yes | No by default | Yes | No |
| Download financial statements | Yes | No by default | Yes | No |
| Configure report subscriptions | Yes | Assigned non-financial by default | Financial within scope | No by default |
| Support cases | Yes | Assigned campaigns | Billing cases | View/reply only if granted |
| View member identity, individual payout, unrelated/private evidence | Never | Never | Never | Never |
| Review submissions in a designated client-reviewed campaign (separate scoped grant only) | Not by default | Not by default | Never | Never |\n| Edit internal ledger, initiate/approve payouts | Never | Never | Never | Never |
| View staff notes, risk signals, other clients | Never | Never | Never | Never |

Owner approval is required for the final role ceiling, team-size limit, signatory workflow and whether Campaign Manager can create draft campaigns. Editing a draft is not itself legal contract acceptance.

For every request verify: authenticated user/session; active membership; grants/denials; organization and campaign ownership; resource state; action scope; legal/security hold; and step-up requirement. Never trust IDs, roles or amount limits supplied by the browser.

## 4. Client journey and information architecture

### 4.1 Navigation

- **Overview:** active campaigns, status notices, upcoming client actions and recent client-visible activity.
- **Campaigns:** list, status, details, brief/order versions, milestones, aggregate delivery and change requests.
- **Billing:** proposals, invoices, payment instructions, receipt verification state, credits, refunds and transaction history according to role.
- **Reports:** metrics, date range, definitions, saved filters and exports.
- **Team & access:** members, invitations, role/scope management and access history; Owner only.
- **Support:** cases, messages, attachments and outcomes.
- **Organization settings:** legal/display information, timezone, notification preferences and billing contacts; sensitive changes require verification.

Role-aware navigation is not authorization. Direct API and route access must be checked independently.

### 4.2 First-use journey

Inquiry → organization and authority checks → owner invitation/activation → team setup → versioned brief/proposal/order → authorized acceptance → Finance funding verification → internal readiness and funded-capacity approval → campaign publication → delivery monitoring → amendment/support/billing cases → reconciled closeout statement.

A client upload is not Finance verification. A client pause/cancellation request is not an approved state change.

### 4.3 Campaign detail page

Sections: summary (reference, scope, status, dates, timezone, last update); delivery (published units, active claims, submissions, review, approved/rejected/completed); budget (agreed scope and approved aggregate Finance measures); documents (proposal/order versions, invoices, receipts, closeout); activity (client-visible events only); requests (amendment, pause/closeout and support).

Do not expose internal reviewer identities, unrelated/private evidence, staff workflow IDs, moderation notes or risk investigations. In a designated client-reviewed campaign, show only the pseudonymous submission and minimum evidence required by the disclosed rubric in a secured, campaign-scoped review workspace. Client-facing reasons explain decisions without exposing internal controls or third-party personal data.

### 4.4 Client status labels

Map labels to the authoritative campaign state; do not create a second state machine. Explain awaiting agreement, awaiting funds, scheduled, active, paused/funding hold, closing and closed in plain language. A request is shown as pending until the authorized TaskHarbor decision exists.

## 5. Campaign dashboard metric dictionary

Counts must declare their unit (slot, claim, submission or unique work item); never mix units.

| Metric | Definition and source | Client display |
|---|---|---|
| Published work units | Distinct task slots published for the campaign/version; exclude drafts | Count |
| Available work units | Published slots still claimable at cut-off under Operations rules | Count or unavailable |
| Active claims | Valid claims not submitted, expired or closed at cut-off; deduplicate claim ID | Count |
| Submissions received | Distinct submitted work records by event time; not claims | Count |
| Pending review | Submitted records awaiting final review at cut-off | Count |
| Approved submissions | Distinct submissions with final approval under the rubric | Count |
| Rejected submissions | Final rejections only; exclude correction requests and pending appeals | Count |
| Completed work units | Work units meeting the Phase Four/campaign-specific completion definition | Count |
| Aggregate approved rewards | Sum of approved reward obligations for campaign/period from Finance records | Aggregate currency |
| Aggregate paid participant rewards | Sum of rewards with authoritative payment settlement confirmation; exclude queued, initiated, uncertain or failed payouts | Aggregate currency |
| Funded budget | Funds received, verified and reconciled for the campaign; exclude uploads and unpaid installments | Aggregate currency |
| Reserved amount | Funds/capacity reserved for valid claims/defined obligations under Phase Six rules | Aggregate currency |
| Committed amount | Valid campaign obligations not settled, per Phase Six definition | Aggregate currency |
| Remaining available capacity | Finance-confirmed amount safely available for further authorized work after obligations/controls | Amount or unavailable |
| Last updated | Server snapshot generation time | Timestamp + timezone |

Approved obligations differ from settled payments. Funded differs from contracted. Remaining capacity differs from unspent quote value. A client report is not the internal ledger. If Phase Six has not finalized a formula, suppress the amount or label it “pending financial definition”; never calculate it in the portal.

### 5.1 Period rules

- Store event times in UTC; render in the organization's configured IANA timezone and show timezone/offset on reports.
- Date filters include the selected start date and end at the start of the following local date; persist resolved UTC boundaries.
- State whether a figure is campaign-to-date, period activity or end-of-period balance.
- Flow metrics (submissions, rewards paid, refunds) use event time within the period.
- Snapshot metrics (active claims, pending review, remaining capacity) are measured at report cut-off, not summed.
- Do not add cumulative daily snapshots.
- Keep currencies separate unless an approved FX source, rate, timestamp and accounting rule exist.
- Link corrections/reversals to original events.

## 6. Billing and client financial records

### 6.1 Client pages

**Quotes/proposals:** version, issue/expiry date, currency, itemized reward budget, setup/management fee, commission basis, pass-through costs, tax, installments, assumptions and exclusions. Status is draft/sent/accepted/expired/superseded/withdrawn. Quote is not invoice, payment or verified funding.

**Invoices:** unique reference, verified issuer/client billing details, issue/due dates, line items, tax treatment, currency, amount due/paid/outstanding, payment reference and status. Clearly distinguish draft/pro-forma from issued tax invoice. Do not invent TaskHarbor legal entity, registration, TIN or VAT status; block or conspicuously mark draft documents until verified.

**Receipts/funding:** distinguish client-submitted proof from Finance-verified receipt. Only Finance records can show verified/reconciled amount, currency, date, reference and state. An upload remains “submitted for verification”.

**Fees/credits/refunds:** show only fees/taxes disclosed in accepted order and authorized invoice. Refund requested/approved/initiated/confirmed/failed/disputed are separate states. Credit issuance/application/expiry is displayed only after policy approval. Client refund/credit choice remains subject to member obligations and reconciliation. A request is not a completed refund.

**Transaction history:** client-specific reference, date, description, amount, currency, status, related invoice/campaign and permitted evidence. Never expose internal treasury accounts, member payout records, provider credentials, staff approvals or unrelated flows.

### 6.2 Financial display contract

| Field | Meaning | Rule |
|---|---|---|
| Quoted | Proposed, not accepted | Proposal context |
| Contracted | Accepted under a versioned order | Link accepted version |
| Invoiced | Formally invoiced | Link invoice/status |
| Received | Payment event recorded | Distinguish unverified/verified |
| Funded | Reconciled and allocated as available under Finance policy | Finance-owned only |
| Budgeted | Approved campaign allocation | Not cash received |
| Reserved | Set aside for active claims/defined obligations | Finance formula |
| Committed | Valid obligation created | Finance formula |
| Approved rewards | Approved member obligations | Aggregate only |
| Paid rewards | Settled participant rewards | Aggregate only |
| Fees/taxes | Contracted and invoiced charges | Itemized |
| Refunded | Confirmed settlement | Exclude requests/initiations |
| Credited | Credit actually posted and available | Link credit record |
| Outstanding | Amount due under accepted invoice/order | Separate overdue/not-yet-due |
| Remaining capacity | Finance-confirmed safe capacity | Never derive from invoice total |

Do not create one ambiguous “spent” figure by adding overlapping reserved, committed and approved amounts. Client participant-spend totals remain aggregate; no member-level rows, IDs, payout channels or destinations.

Small-cohort suppression/re-identification thresholds require Phase Two/Phase Eight privacy review. Until approved, avoid drill-downs that could identify an individual through filtering or subtraction.

## 7. Reports, exports and audit

### 7.1 Report types

1. Campaign progress: state, work-unit counts, submissions/review outcomes, aggregate approved and paid rewards, milestones.
2. Campaign financial: contracted/invoiced/funded amounts, reservations, commitments, fees/taxes, aggregate participant spend, refunds/credits and remaining capacity, subject to Phase Six.
3. Organization summary: visible campaigns only, explicit currency per campaign.
4. Closeout statement: delivered work, unresolved exceptions, member obligations, financial reconciliation, refund/credit state and data/IP closeout references.

### 7.2 Export contract

- PDF for human-readable reports/closeout; CSV and/or XLSX for spreadsheet-compatible data, final implementation choice deferred to Phase Ten.
- Include organization/campaign reference, report type, generated time, period, timezone, currency, metric definitions, source/cut-off and page/row count.
- Stable columns and explicit currency/unit fields; never silently sum currencies.
- Export only data authorized for the requesting role. Exclude member direct identifiers, private evidence URLs, staff notes and risk metadata; client-review evidence is accessed only through the separately authorized review workspace, not bulk exports.
- Escape formula-leading text in CSV/XLSX; sanitize filenames and reject path traversal.
- Large exports use asynchronous jobs with organization, user, scope, filters, authorization snapshot, status, expiry and download audit.
- Recheck membership and scope at generation and download. Revocation/restriction blocks outstanding jobs.
- Use short-lived unguessable download references, not permanent public URLs.

### 7.3 Snapshot reproducibility

Store organization/campaign scope, requester/effective role, filters/UTC boundaries, metric and order versions, data cut-off, generation time, currency/timezone, source watermark where available, file hash/format/status/expiry and download events. A report is a historical snapshot; source changes require a new report, not silent rewriting.

## 8. Notifications

**In-app:** default for client campaign/support events where available.  
**Email:** optional, explicit, recipient-specific and independent from portal access.  
**Security notices:** separate category; critical access/invitation/ownership/MFA notices may be mandatory where justified.

Configurable events: invitations; verification; proposal/order review; funding proof and Finance verification; payment milestones; campaign scheduled/started/paused/resumed/held/closing; client action required; report/export ready/expired; support updates; Finance-confirmed refund/credit state.

Each subscription records organization/campaign scope, recipient, event/report type, cadence, timezone, creator, activation/revocation. Use idempotency keys to prevent duplicates. Track queued/sent/delivered (only with provider evidence)/bounced/failed/suppressed/unsubscribed separately. Optional email opt-out is honored. Scheduled emails should link securely to the portal; sensitive attachments are off by default. Failed email does not alter campaign/payment state. Cadence and quiet hours are Owner decisions; no SLA is promised.

## 9. Client support centre

### 9.1 Intake categories
Campaign scope/amendment; status/task availability/delivery; billing/invoice/payment verification/fees/refund; report/export discrepancy; account/invitation/team/verification; privacy/data request; technical/accessibility issue; complaint/service dispute.

### 9.2 Case record
Every case has an unguessable public reference, organization and permitted campaign, category/subject/description/urgency, requester/authorized participants, assigned internal queue, status/owner/timestamps, client-visible messages with author/time/version, private attachments with validation/scanning/storage scope/retention/download audit, related invoice/campaign/report, escalation, resolution and closure reason.

### 9.3 Case lifecycle
New → Triaged → Assigned → In progress → Waiting for client / Waiting for internal team → Resolved → Closed.

Reopen only through a recorded event and approved rule. Link duplicates rather than silently deleting. Waiting states identify whose action is needed without exposing internal notes.

### 9.4 Routing

| Case | Owner | Supporting team | Boundary |
|---|---|---|---|
| Scope/amendment | Client Success | Task Ops, Finance if budget changes | Request is not approval |
| Delivery/status | Client Success | Task Ops | No member/reviewer identity |
| Billing/funding/refund | Finance | Client Success | Support cannot verify funds or execute refunds |
| Report/export discrepancy | Client Success | Finance/Engineering | Preserve snapshot/source references |
| Login/invitation | Support/Client Success | Security if compromised | Verify identity |
| Privacy request | Designated privacy owner | Counsel/Security/data owner | Follow verified legal process |
| Security incident | Security/Platform Admin | Owner/Support | Restricted disclosure |
| Complaint/dispute | Client Success or independent escalation owner | Department head | No sole review of own disputed decision |

No numeric response/resolution SLA is approved. Acknowledge receipt and show real status; publish targets only after workload, staffing, operating hours and escalation cover are measured.

## 10. Privacy, threat model and audit

| Data class | Examples | Client access |
|---|---|---|
| Public | Approved public information | Public |
| Organization-confidential | Client briefs, contracts, invoices, team, reports | Authorized members of that organization |
| Campaign-restricted | Confidential campaign documents/deliverables | Assigned client users and permitted staff |
| Member-personal | Identity, contact, individual rewards, payout, personal evidence | Never |
| Staff-restricted | Internal notes, moderation, risk, staff records | Never |
| Secret | API/payment credentials, sessions, invitation tokens | Never |

| Threat | Required control |
|---|---|
| Cross-tenant IDOR/guessed IDs | Server-side organization/campaign authorization on every endpoint; two-tenant negative tests |
| Role escalation | Ignore client-supplied roles/scopes; verify grantor authority; test every role |
| Stale session after removal | Revoke membership grants; recheck on requests and downloads |
| Cross-tenant cache | Tenant-keyed cache and context invalidation; test tabs/back navigation |
| Export leakage | Reauthorize generation/download; audit jobs/downloads |
| Re-identification | No member dimensions; assess small cohorts/subtraction; approved suppression policy |
| Malicious attachment | Validate type/size, scan where available, private storage, short-lived access |
| Invitation replay/theft | Hashed random single-use token, expiry, recipient verification, revocation |
| Compromised account | Step-up, session revocation, security notices and scoped restriction |
| Formula injection | Escape spreadsheet formula-leading values |
| Overbroad support | Case-level scope; separate internal notes and client-visible messages |
| Misleading finance status | Finance-owned data, as-of time, distinct pending/verified/settled states; no portal-side arithmetic |

Audit organization/user, action, target, scope, authorization result, timestamp, session reference, correlation ID and reason for: login/context switch; invitations and role changes; ownership/billing-contact changes; sensitive views/reports/downloads; subscription changes; support messages/attachments/reassignment/closure; client change requests and contract acceptance; denied cross-tenant/forbidden-role attempts. Phase Nine defines append-only/tamper-evident implementation. Clients see only their own permitted access history.

## 11. Accessibility and low-bandwidth requirements

Responsive mobile-first layout; keyboard navigation and visible focus; semantic labels/error summaries/screen-reader status; no color-only statuses; text alternatives for charts; paginated lists; no full history/attachments by default; recoverable drafts without insecure storage of sensitive data; distinct loading/empty/denied/unavailable/stale/retry states; compressed previews; explicit export action; currency codes and locale-aware display; exact minor units in exports; plain-language finance explanations.

## 12. Acceptance test catalogue

These are future implementation tests, not tests already run.

**Identity/tenant:** invitation valid/expired/revoked/reused behavior; multi-org context switching; removed user blocked from pages/APIs/reports/attachments/export downloads; ownership transfer verified/audited; Organization B cannot read any Organization A resource by changing IDs.

**Roles:** Campaign Manager cannot access billing by default; Finance Viewer cannot alter campaign scope/member work; General Viewer cannot invite/grant; no client role can see member identity, earnings, payout, evidence, risk, moderation or staff pages; no client can approve submissions, edit ledger, execute payout or grant staff permission; direct API calls are denied even if UI hides controls.

**Metrics/billing:** claims are not submissions/completions; unverified receipt is not funded; initiated/queued/uncertain/failed payout is not paid rewards; approved and paid remain distinct; currencies are not silently summed; period/timezone boundaries reproduce; refund request is not confirmed refund; reports reveal no individual payouts.

**Reports/exports:** report stores scope/filter/metric version/cut-off/currency/timezone; membership revocation blocks old export download; formula-leading CSV/XLSX values are escaped; exports contain only authorized fields; snapshots remain reproducible.

**Notifications/support:** optional email off until enabled; email opt-out does not disable portal; duplicate event does not duplicate message; failed email does not change state; billing routes to Finance; support cannot verify funds/refund; privacy/security cases are restricted; internal notes never leak.

**Privacy/reliability:** cross-tenant access denied/audited; context switch does not leak cache; attachments cannot be guessed; unauthorized errors do not reveal resource existence; stale finance snapshots show cut-off.

## 13. Dependencies and Owner decisions

**Phase Two (policy/legal):** contracting entity/signatory and electronic acceptance; client access/confidentiality/report/support clauses; privacy roles, retention, cross-border transfers, rights and incident handling; tax invoice/legal entity details; cancellation/dispute/data-return terms. Qualified Ugandan advocate review remains mandatory before client terms publication or production client-fund handling.

**Phase Six (finance):** canonical ledger and transaction states; funded/reserved/committed/approved/paid/remaining definitions; currency/minor units/FX/fees/tax/invoice/credit/refund/reconciliation; client closeout calculations and settlement evidence. Portal consumes Finance-approved data and never creates a parallel ledger.

**Other dependencies:** Phase Three commercial/campaign lifecycle; Phase Four work/claim/submission/review/completion states; Phase Five internal department ownership; Phase Eight small-cohort privacy/data minimization; Phase Nine identity/authorization/audit/session revocation/export/tenant isolation; Phase Ten implementation architecture/API/data models.

**Owner decisions:** (1) approve roles and Campaign Manager draft authority; (2) invitation expiry, MFA/step-up, team limits, recovery; (3) timezone defaults and report cadence; (4) whether portal/reporting is optional per campaign; (5) export retention/expiry and attachments; (6) small-cohort suppression after privacy review; (7) support hours/targets after capacity measurement; (8) legal entity/tax/invoice requirements with accountant and Ugandan advocate; (9) client-visible campaign event labels and pause/hold reasons.

## 14. Phase Seven checklist and verification

- [x] Client organization and identity model.
- [x] Invitations, membership, recovery and ownership-transfer workflow.
- [x] Client role and permission matrix.
- [x] Client journey and information architecture.
- [x] Campaign dashboard metric dictionary.
- [x] Financial reporting and billing visibility specification.
- [x] Report/export and snapshot specification.
- [x] Notification preference and delivery model.
- [x] Client support workflow and routing.
- [x] Privacy/threat model and audit requirements.
- [x] Acceptance test catalogue.
- [x] Phase Two/Six dependencies and Owner decisions recorded.

**Verification:** Source reconciliation against Phase One, Phase Two policy draft, Phase Three commercial lifecycle, Phase Four member/work lifecycle, Admin Architecture and Phase Seven brief; completeness review against each Phase Seven milestone/acceptance criterion; remote retrieval after commit. This is documentation only. No portal code, client account, live data, financial workflow, payment integration or deployment was changed or tested.

## 15. Change history

| Date | Change | Evidence |
|---|---|---|
| 2026-12-11 | Initial client portal, roles, reporting, billing, notifications, support, privacy and test specification | Phase Seven handover |

## Owner decision alignment — 17 December 2026 (O-10–O-12, O-20)

- Support target: seven days/week, best effort, no guaranteed response time/SLA. Approved wording: “TaskHarbor aims to provide client support seven days a week. Response times are not currently guaranteed and may vary depending on support capacity and the nature of the enquiry. We will, however, make every reasonable effort to respond as promptly as possible.”
- Unlimited client organization seats, each separate login. Invitations expire after seven days and are immediately revocable. Campaign dashboard/history persists after completion, subject to lawful retention/deletion.
- Client admins may customize permission grants and campaign visibility using safe role templates; tenant/campaign security boundaries remain mandatory and non-overridable. Client 2FA is optional. PDF/CSV exports are permission-aware and audited.
- Client reports/deliverables belong to client as agreed; this does not transfer TaskHarbor platform/internal tools or expose unrelated member data. Client-review submissions are pseudonymous; no worker direct identifiers, contact or payout data.
- Neon PostgreSQL in Frankfurt is a provisional current arrangement, not permanent/production approval and not proof all data resides there. Verify app connection, file/object storage, logs, backups, processors and onward transfers. Retention/deletion periods remain to be set by data class and legal review.
- support@taskharbor.cc.cd, privacy@taskharbor.cc.cd and complaints@taskharbor.cc.cd remain proposed only; create and test inbound/outbound delivery, access control, routing and escalation before publication.

Do not represent seven-day support as an SLA, mailboxes as operational, or Frankfurt as a fully verified data-location statement.
