<!-- This File is under use -->
# TaskHarbor Product Vision and Operating Model

**Status:** Phase One deliverable — proposed for Owner approval  
**Prepared:** 11 December 2026 (Africa/Kampala)  
**Authority:** This document translates the Phase One brief and confirmed Owner decisions into a product definition. It does not approve legal terms, technical architecture, funding custody, prices, launch readiness or production operations.

## 1. Executive product definition

### Purpose
TaskHarbor connects organizations that need legitimate, clearly specified digital work with members who are willing and qualified to complete it, while providing the operational, review, financial and support systems needed to manage that work fairly and transparently.

### Positioning
**TaskHarbor is a managed digital-work marketplace where clients commission measurable work and members discover, complete and get credited for eligible tasks under clear rules.**

TaskHarbor is more than a task-list website. It coordinates the commercial relationship, campaign lifecycle, work allocation, evidence and quality review, member obligations, financial records, client reporting, staff decisions and dispute resolution.

### North-star promise
Make the status and terms of every accepted piece of work understandable and traceable: what was requested, who is eligible, what completion means, what evidence is required, who reviews it, what reward applies, what happens when something goes wrong, and what financial event follows.

### Trust proposition
TaskHarbor commits to:
- Publish only work that has passed applicable legitimacy, scope and readiness checks.
- Show material task terms, eligibility, reward unit, evidence requirements and deadlines before acceptance.
- Preserve accepted task terms and legitimately earned rewards.
- Keep task, review, campaign and financial decisions attributable and auditable.
- Give members, clients and partners appropriate support and dispute routes.
- Limit personal and confidential information to authorized people and purposes.
- Report only verified activity and clearly label estimates, proposals and pending states.

TaskHarbor cannot guarantee every client brief, provider event, external payment rail or third-party service will be error-free; that every submission will be accepted; that clients will renew; or that payments will settle before provider confirmation. These dependencies must be disclosed.

## 2. Product principles and non-goals

### Principles
1. **Legitimate work first:** every campaign must have a lawful purpose, rights to its materials/data, measurable deliverables and an accountable client or funding source.
2. **Clarity before commitment:** members and clients see material terms before accepting work or committing funds.
3. **Earned obligations are protected:** client amendments, cancellations, provider disputes or funding problems do not erase valid member obligations.
4. **Evidence-led decisions:** acceptance, rejection, restrictions, refunds and payment states require evidence and a recorded decision.
5. **Human accountability:** consequential moderation, fraud, appeal and exceptional financial decisions remain staff-governed; automation may assist but does not replace accountable review.
6. **Least privilege:** each role sees and changes only what is needed for its responsibilities.
7. **Privacy by design:** clients do not see member identities or individual financial details; members do not see confidential client or internal risk information.
8. **Task-specific flexibility:** eligibility, evidence, reward unit, claim limits, concurrency and expiry are defined for the campaign/task, not forced into one universal template.
9. **Accessible delivery:** mobile-first, low-bandwidth use without sacrificing capable desktop workflows, keyboard access or readability.
10. **Financial traceability:** client funding, campaign budgets, member liabilities, platform revenue, member balances and payout settlement are distinct concepts.
11. **No simulated success:** mockups, test data, unverified integrations and proposed targets are never presented as live activity.
12. **Local-first rebuild discipline:** requirements and the working local baseline lead the rebuild. Technical discovery and architecture selection are reserved for Phase Ten.

### Explicit non-goals
- A general-purpose social network, cryptocurrency exchange, gambling service or financial institution.
- Promises of employment, guaranteed income, guaranteed task availability or guaranteed client acceptance.
- Fabricated tasks, ratings, testimonials, earnings, user counts, partner logos or performance statistics.
- A screenshot-only form for every work category.
- Exposing member identities, contact details, evidence or individual payout information to clients.
- Treating automated risk scores, shared IP/device signals or expired claims as proof of misconduct.
- A member standing deduction/recovery algorithm. Displayed standing remains 100; operational restrictions are managed separately by Operations and staff.
- Choosing a technology stack, database, hosting provider, migration path or production deployment arrangement in Phase One.
- Enabling live client money collection, automatic payouts or paid provider integrations merely because a workflow is described.

## 3. Users, personas and value

| Persona | Primary need | TaskHarbor value | Rights and boundaries |
|---|---|---|---|
| Member / digital worker | Find suitable legitimate work, understand terms, submit work, track decisions and earnings | Clear discovery, task-specific instructions, evidence history, corrections, support, transparent balances and withdrawal status | Sees own profile, tasks, submissions, decisions and financial history; may appeal; never sees another member's private data or internal risk signals |
| Client / business buyer | Commission measurable work, control scope and budget, monitor delivery and resolve issues | Guided onboarding, campaign brief, pricing/funding visibility, quality workflow, aggregate reporting and support | Sees only its organization/campaign records and permitted aggregate participant spend; cannot review member evidence as staff, edit ledger, approve payouts or access other clients |
| Partner / provider | Supply authorized tasks, data, approvals or settlement evidence | Defined integration/operating boundary, agreed data exchange, reconciliation and escalation | Access limited to contracted data and service functions; no assumed API, approval or settlement capability |
| Staff specialist | Complete a defined operational task accurately | Role-specific queues, relevant context, procedures and escalation paths | Acts only within assigned permissions; records reasons and outcomes; cannot self-authorize conflicting sensitive actions |
| Department head | Manage workload, quality, service levels and delegated exceptions | Department queue oversight, team controls, reporting and escalation | Cannot exceed delegated authority or grant powers above their own ceiling |
| Platform administrator | Coordinate cross-department work and incidents | Scoped operational overview, incident coordination and delegated approvals | No unrestricted access by default; sensitive financial, moderation and permission duties remain separated |
| Owner / governance authority | Set strategy, appoint accountable leaders, approve reserved decisions and oversee risk | Executive reporting, decision register, controlled emergency authority and release gates | Retains reserved decisions, permission ceilings, high-risk approvals and release authority; decisions are recorded |
| Public visitor / prospective user | Understand the service, eligibility, terms and suitability | Honest public information, clear signup paths, support and policy access | No access to private tasks, client data, member records or internal operations |

### Geographic launch strategy
- **Initial operating focus:** Uganda, with East Africa as the first regional expansion context. Currency, payment method, language, identity checks, client availability and legal requirements must be verified for each country before enabling it.
- **Global capability:** design public information, task definitions and client workflows so international clients and members can be supported, but do not imply every country, payment method or task is available everywhere.
- **Country eligibility:** each campaign declares permitted countries/regions and lawful task-specific qualifications. Members see eligibility before claiming. Expansion requires operational support, payment feasibility, privacy review and legal assessment.
- **No unsupported reach claims:** “global” describes a possible product direction, not proof of current global coverage, customers or payment rails.

## 4. Product surface map

The experiences are distinct products over shared business records and services. A shared login or backend must not collapse their permissions.

| Surface | Audience and purpose | Core journeys | Sensitive data | Forbidden capabilities |
|---|---|---|---|---|
| Public website & discovery | Visitors; explain service, trust model, eligible categories and signup | Home, How it works, Work categories, For clients, eligibility, terms/privacy, support, sign in/up | Public policy and approved campaign summaries only | Fake live counts, private instructions, member data, unverified logos or fabricated testimonials |
| Member workspace | Members; discover and complete work, manage account and earnings | Dashboard, Find work, Task details, My tasks, submissions/corrections, earnings, withdrawals, notifications, support, profile | Own identity, assigned task details/evidence, own ledger and payout destination | Other members' records; internal fraud signals; unnecessary client confidential data; staff controls |
| Client organization workspace | Verified client users; create/manage campaigns and view delivery | Organization, team access, campaign brief, proposal/quote, funding/invoices, progress, reports/exports, support/disputes | Client's own commercial terms, funding and campaign data; aggregate participant spend | Member names/emails, individual earnings/destinations, private evidence, internal moderation/risk notes, other clients, staff operations |
| Partner/provider boundary | Contracted provider systems or partner users; exchange scoped tasks/status/evidence | Approved API or controlled manual exchange, event status, reconciliation, incident support | Only fields required by agreement and approved integration | Implicit access to all members, client balances, admin console or unrelated campaigns |
| Staff/admin command center | Authorized specialists, heads and platform admins; operate queues and controls | Department workspaces, assigned queues, campaign/task operations, reviews, finance, risk, support, audit and reports by permission | Role-scoped member/client data and internal records | Blanket access by role label; bypass of maker-checker, conflict controls or server authorization |
| Support & dispute centre | Members, clients and partners raise and track issues; staff route/resolve | New case, related task/campaign/payment, messages/evidence, status, escalation and outcome | Case-specific context; sensitive attachments restricted to participants | Cross-account access; support agents changing balances, approving payouts or unilaterally overturning moderation |
| Owner/governance tools | Owner and specifically authorized delegates; oversight and reserved decisions | Decision register, executive metrics, approvals, access governance, incidents, emergency controls and release approval | High-sensitivity operational and financial summaries; detailed records only where justified | Unlogged actions; permanent emergency bypass; self-approval of restricted actions |

### Shared navigation and access rules
- A user may hold more than one legitimate relationship (for example, member and client contact), but each context must be explicit and separately authorized.
- Switching between personal and organization contexts must not silently widen access.
- Client dashboards are organization-scoped; staff workspaces are not merely hidden menu items. Every protected read and mutation requires server-side authorization.
- Public campaign discovery exposes only approved summaries and real availability. Confidential instructions appear only after a valid claim/assignment.

## 5. Core user journeys

### Member journey
1. Discover TaskHarbor and review country eligibility, account requirements and platform terms.
2. Register and complete proportionate account verification required for the service.
3. Browse real campaigns and filter by category, skills, reward unit, region, availability and deadline.
4. Open task details and review eligibility, instructions summary, evidence, reward, expiry, correction/review rules and privacy conditions.
5. Accept/claim only when eligible and capacity is available; record the exact accepted terms.
6. Complete work in the appropriate workspace and submit evidence.
7. Receive a reasoned approval, correction request or rejection; use support/appeal where appropriate.
8. On approval, see the resulting earning/hold state and conditions for becoming withdrawable.
9. Request a withdrawal when eligible and track processing, provider confirmation or failure.
10. Access history and support without losing prior task, decision or financial records.

### Client journey
1. Submit an inquiry describing organization, purpose, work required, geography and expected outcome.
2. Complete proportionate identity, authority, rights, risk and funding-source checks.
3. Collaborate with Client Success/Account Management on a structured campaign brief and measurable acceptance criteria.
4. Receive a proposal/quote, fee schedule, reward budget, funding terms, timeline and applicable agreement.
5. Accept the agreement and provide required verified funding/deposit.
6. Work with Campaign Management/Task Operations to configure task units, eligibility, evidence and QA.
7. Campaign is approved and published only after required checks and funded-capacity controls pass.
8. Monitor status, progress and aggregate financial reporting in the scoped client workspace.
9. Raise amendments, billing/service disputes or support cases through recorded channels.
10. Close the campaign with accepted deliverables, settlement, reconciliation and any approved refund/credit.

### Partner/provider journey
1. Identify the proposed provider relationship and business purpose.
2. Verify authority, service capability, data rights, commercial terms and security requirements.
3. Approve a written agreement and define the exact integration or manual exchange contract.
4. Test event authenticity, status semantics, retry/idempotency, settlement and reconciliation using isolated synthetic data.
5. Operate within approved scope, monitor failures and escalate discrepancies.
6. Reconcile provider outcomes to campaign work and financial records; suspend safely if necessary.

### Staff journey
1. Staff member is appointed, trained and granted least-privilege access by an authorized grantor.
2. Opens only the relevant department queue and assigned records.
3. Completes the permitted action using documented criteria and records evidence, reason, timestamp and outcome.
4. Escalates ambiguity, conflict, risk or authority-limit exceptions.
5. A different authorized person performs independent approval for designated sensitive actions.
6. Department head monitors quality, backlog and service levels; access is reviewed and removed promptly when no longer needed.

## 6. End-to-end operating model

### Campaign-to-member-payment lifecycle

| Stage | Accountable owner | Supporting roles | Required record/evidence | Blockers/control |
|---|---|---|---|---|
| Lead and inquiry | Client Success / Account Management | Support, Owner for strategic leads | Lead source, contact, purpose, requested outcome | Unclear buyer, prohibited purpose or no capacity |
| Client due diligence | Client Success (process owner) | Trust & Safety, Finance, legal adviser | Identity/authority, rights, risk and funding-source checks | Unverified authority, rights gap, suspicious or unlawful purpose |
| Campaign brief and feasibility | Client Success | Task Operations, QA, Finance, client | Scope, units, acceptance criteria, geography, deadline, data handling | Vague deliverables, infeasible timing, unreviewable quality |
| Pricing and agreement | Client Success (commercial coordination) | Finance, Owner for reserved pricing, counsel | Quote, fee basis, reward budget, agreement version and acceptance | Unapproved fee/terms, missing legal review, unclear tax/currency |
| Funding and solvency | Finance & Treasury | Client, provider, Task Operations | Verified receipts, funding allocation, obligations/reservations, reconciliation | Funds unverified/insufficient, disputed payment, custody uncertainty |
| Task design and configuration | Task Operations | Client Success, QA, client | Task template/version, eligibility, reward unit, evidence, claim and expiry rules | Conflicts with brief, unsupported category or unsafe instructions |
| Quality, risk and publication approval | Trust & Safety for risk; Task Operations for readiness | QA, Finance, Client Success | QA sign-off, risk review, funded capacity and publication decision | Unlawful content, unresolved risk, inadequate evidence or funding |
| Publication and discovery | Task Operations | Engineering support | Published campaign/task version, public summary, available capacity | No approval, paused campaign, no funded claim capacity |
| Claim allocation | Task Operations (policy owner) | Platform controls; Finance supplies verified capacity | Eligibility result, accepted terms, claim and expiry timestamps, reservation/allocation | Ineligible member, exhausted capacity, active restriction |
| Work and submission | Member | Support when needed | Accepted terms, work events, evidence, submission version/time | Missed terms/deadline, technical issue, prohibited conduct |
| Review and correction | Trust & Safety / Moderation | QA, Task Operations for clarification | Reviewer, rubric, evidence, decision, reason, correction history | Conflict of interest, missing evidence, unclear criteria |
| Appeal | Trust & Safety / designated independent reviewer | Support, department head | Appeal, evidence, reviewer independence, reasoned outcome | Original reviewer conflict or insufficient evidence |
| Reward liability and hold | Finance & Treasury (financial record owner) | Moderation supplies approved decision | Approved work, reward basis, hold/release state, ledger reference | Approval absent, duplicate event, unresolved permitted hold |
| Withdrawal and payout | Finance & Treasury | Risk reviewer, independent approver, payment provider | Request, destination snapshot, checks, approvals, provider reference/status | Ineligible balance, risk hold, missing approval, provider failure |
| Client reporting and support | Client Success | Finance, Task Operations, Support | Scoped report snapshot, metric definitions, case history | Privacy breach, unreconciled metric, unresolved dispute |
| Campaign closeout | Client Success (coordination) | Finance, Task Operations, Moderation, client | Final accepted output, outstanding member obligations, final account | Pending submissions/appeals, unresolved liabilities or funding |
| Refund/credit/reconciliation | Finance & Treasury | Client Success, Owner for exceptions | Reconciliation, refund/credit instruction, provider evidence, audit trail | Member obligations unsettled, insufficient refundable balance, legal/custody blocker |

**Operating rule:** no stage silently assumes the next stage has occurred. A payment receipt uploaded by a client is not verified funding; a provider callback is not necessarily final settlement; a submitted task is not an approved task; and a withdrawal request is not proof of payout.

### State boundaries
- Campaign state (draft, due diligence, proposed, awaiting agreement/funding, ready, active, paused/held, closing, closed/cancelled) is separate from task state.
- Task/work-unit state (draft, published, claimable, fully allocated, in progress, submitted, under review, correction, approved, rejected, appealed, expired/cancelled) is separate from member earning state.
- Member earning state (pending review, approved/held, available, reserved for withdrawal, paid/settled, reversed/compensated by linked event) is separate from campaign funding and provider settlement.
- A valid submitted task remains in review/settlement; it must not be treated as an unsubmitted expired claim.
- A campaign hidden from public discovery because no claim capacity remains is not cancelled or closed.
- Client amendments apply prospectively after approval and do not reduce terms already accepted by members.
- Claim restrictions and eligibility are Operations-managed and campaign-specific; member standing remains 100.

## 7. Governance and decision rights

### Authority levels
1. **Owner / governance authority:** approves strategy, legal entity, reserved policy and commercial decisions, senior appointments, authority ceilings, high-risk exceptions, emergency governance and production release.
2. **Platform administration:** coordinates platform-wide operations and incidents under delegated authority; does not automatically inherit unrestricted Finance or Moderation powers.
3. **Department head:** manages people, queues, quality and delegated exceptions within the department's permission ceiling.
4. **Specialist staff:** executes defined operational actions within assigned permissions and scopes.
5. **Client organization roles:** manage only the client's organization and campaigns, with no platform staff authority.
6. **Members:** accept work, submit evidence, manage their account, request support/appeal and exercise applicable data/contractual rights.
7. **Partners/providers:** perform only contracted services and data exchanges.

### Department boundaries
- **Client Success / Account Management:** lead qualification, client onboarding coordination, campaign brief, commercial communication, client reporting, renewals and client support. It cannot approve member evidence, alter member balances or access private payout destinations.
- **Task Operations:** campaign/task configuration, eligibility, claim limits, claim expiry, capacity, publication, pause requests and task readiness. It cannot approve its own test submissions, process payouts or alter member ledger records.
- **Trust & Safety / Moderation:** evidence review, quality decisions, corrections, appeals, conduct and risk investigations. It cannot execute payouts or directly edit financial balances.
- **Finance & Treasury:** funding verification, financial records, reward liability, withdrawal review/approval, payout execution, refunds and reconciliation. It cannot approve task evidence or silently alter campaign acceptance criteria.
- **Support:** member/client/partner enquiries, case intake, status explanation and routing. It cannot change balances, approve payouts or independently overturn moderation.
- **Engineering / Security:** system integrity, access security, technical operations and incident remediation under change control. It does not decide commercial acceptance, task quality or member reward entitlement.
- **Platform administration:** cross-team coordination, incident escalation and delegated approvals. It cannot bypass department separation or Owner-reserved decisions.

A small team may have people holding multiple roles, but the system must still enforce separation of duties for sensitive actions. If staffing makes independent approval impossible, escalate to an authorized independent approver rather than self-approve.

### RACI matrix
**R = Responsible; A = Accountable; C = Consulted; I = Informed.** This is an operating proposal; Owner approval and a final permission matrix are required before implementation.

| Decision/activity | Owner | Platform Admin | Client Success | Task Ops | Trust & Safety | Finance | Support | Engineering/Security |
|---|---|---|---|---|---|---|---|---|
| Product strategy and reserved policy | A/R | C | C | C | C | C | I | C |
| Client due diligence | I | I | A/R | C | C | C | I | I |
| Campaign brief and commercial proposal | I* | I | A/R | C | C | C | I | I |
| Fee schedule / exceptional pricing | A* | C | R | I | I | C | I | I |
| Agreement/legal approval | A* | I | R | C | C | C | I | I |
| Funding verification and reconciliation | I | I | C | I | I | A/R | I | C |
| Task configuration and eligibility | I | I | C | A/R | C | C | I | C |
| Publication readiness | I | I | C | A/R | C | C | I | C |
| Submission evidence review | I | I | I | C | A/R | I | I | I |
| Moderation appeal | I | I | I | C | A/R (independent reviewer) | I | C | I |
| Member claim restrictions | I | I | I | A/R | C | I | C | I |
| Member fraud/risk investigation | I | I | I | C | A/R | C | C | C |
| Reward/ledger entry controls | I | I | I | I | C | A/R | I | C |
| Withdrawal/payout approval and execution | A* | I | I | I | C | R** | I | C |
| Refund / client credit | A* | I | C | I | I | R** | I | C |
| Client reporting and support | I | I | A/R | C | I | C | R | C |
| Staff permission grant/revocation | A* | R* | I | I | I | I | I | C |
| Emergency pause / resume | A* | R* | C | R (campaign) | R (safety) | R (payout) | I | C |
| Security incident response | I/A* | C | I | I | C | C | I | A/R (technical response) |
| Production release approval | A | R | I | I | C | C | I | R (technical execution) |

* Owner approval applies to reserved thresholds, exceptions or authority ceilings; routine work may be delegated in writing.  
** Finance initiates/processes within authority; maker-checker approval is performed by a separate authorized person where required. RACI does not authorize self-approval.

### Mandatory governance controls
- Deny by default; permissions are action- and scope-specific, not inferred from job title.
- Server-side authorization on every protected operation.
- Staff access is time-bound where appropriate and promptly reviewed/offboarded.
- Maker-checker for designated sensitive financial, permission and exceptional actions.
- No moderator can execute payouts; no Finance officer can approve task evidence.
- No staff member approves their own test work or a disputed decision where they were the sole original decision-maker.
- Client roles cannot reach staff workspaces or member private data.
- Material decisions record actor, role, timestamp, target, reason, evidence, before/after state and approval chain.
- Errors are corrected with linked compensating events; normal interfaces do not erase audit history.
- Emergency controls are scoped, time-bound, authorized, alerted and reviewed after use.

## 8. Product scope and priority register

Priorities describe product sequencing, not implementation authorization. “Launch-critical” means required for a safe limited launch of the relevant capability; it does not mean the capability is currently operational.

| Capability | Priority | Dependency / gate | Notes |
|---|---|---|---|
| Public product explanation, truthful eligibility and policy access | Launch-critical | Approved copy, legal review before public terms | No invented activity or universal availability |
| Member registration, secure account and profile | Launch-critical | Security/privacy requirements; legal terms | Verification proportional to actual risk |
| Task discovery, eligibility and detail-before-claim | Launch-critical | Real approved tasks and campaign rules | No private instruction leakage |
| Task-specific claim, work, submission and correction lifecycle | Launch-critical | Operations rules, review ownership, concurrency and evidence controls | Expiry per task/campaign; submitted work leaves expiry path |
| Staff moderation, rejection reasons and appeals | Launch-critical | Staff roles, independent review and audit | Human decision path required |
| Member earnings history and controlled withdrawal request | Launch-critical | Finance policy, reconciled ledger, legal/payment review | Request does not equal paid |
| Support and dispute intake | Launch-critical | Ownership, case routing and realistic capacity | Separate member/client/partner case scopes |
| Funding verification and campaign solvency controls | Launch-critical before client-funded campaigns | Approved custody model, finance controls, legal advice | No claims beyond verified funded capacity |
| Client inquiry, due diligence and campaign brief | Launch-critical for client onboarding | Legal entity/rights checks, Client Success ownership | May initially be manual |
| Client organization portal and aggregate campaign reporting | Launch-later (required product capability) | Client identity/seat access, metric definitions, privacy/security | Must be built; no individual member data |
| Partner/provider integrations | Launch-later, case-by-case | Signed agreement, documented API, security/reconciliation tests | Leads are not integrations or approvals |
| Category-specific workspaces (survey, AI evaluation, annotation, transcription, skilled projects) | Launch-later, staged by verified demand | Real clients/data rights, QA, storage and unit economics | No generic-form assumption |
| Monthly member honors | Optional | Published criteria, fairness review and funded recognition if any | Recognition only; not a standing score or permanent tier |
| Advanced recommendation/matching | Optional | Reliable eligibility/skills data, privacy/fairness review | No opaque exclusion |
| Client export formats, scheduled reports and advanced analytics | Launch-later | Accurate metric source, privacy and client demand | No SLA before capacity is known |
| Fully automated payout execution | Unresolved / gated | Provider contract, legal review, maker-checker, reconciliation | Manual controlled processing may remain |
| Exact pricing, commission rates, minimums and caps | Unresolved | Owner commercial decision, cost model and legal/tax review | No rate invented here |
| Exact deposit percentage and installment intervals | Unresolved | Funding/risk calculation, Owner and legal review | No unsecured credit assumption |
| Campaign cancellation-fee and late-payment final terms | Unresolved / legal gate | Owner decision and Ugandan advocate review | Draft policy inconsistencies require resolution |
| Permanent membership tiers / standing deductions | Rejected | Confirmed Owner decision | Displayed standing remains 100 |
| Unverified provider/client claims, fake tasks or fabricated metrics | Rejected | Truthfulness principle | No marketing exception |
| Unauthorized account creation, fake reviews/engagement, spam or credential misuse | Rejected | Prohibited-campaign policy | Any legitimate account-related work requires explicit rights, lawful purpose and Owner-approved review |

## 9. KPI dictionary and proposed targets

No verified operational baseline is available in Phase One materials. All targets below are **proposals for Owner approval**, not measured performance or promises. Baselines must be measured from reliable event data before numeric targets are adopted.

| KPI | Definition / formula | Segmentation and guardrails | Proposed target |
|---|---|---|---|
| Discovery-to-claim conversion | Eligible member sessions resulting in a valid claim ÷ eligible sessions viewing task details | Segment by task type, country and source; exclude ineligible views and bot traffic | Establish baseline; propose 15–30% after 30 days of valid data |
| Claim completion rate | Claims with valid submission before applicable deadline ÷ claims whose claim window ended | Segment by task/campaign; distinguish member cancellation, outage and expiry | Propose ≥80% after category baseline |
| Submission acceptance rate | Submissions approved without correction ÷ submissions receiving a final review decision | Report correction-resubmission acceptance separately; never weaken quality to improve rate | Propose 80–95%, adjusted by rubric/category |
| Review turnaround | Median and P90 elapsed time from submission to first substantive staff decision | Define treatment of member waiting time; show backlog age | Propose median ≤24h and P90 ≤72h for staffed categories |
| Appeal resolution time | Median and P90 from valid appeal receipt to reasoned final outcome | Report upheld, overturned, withdrawn and pending; ensure reviewer independence | Propose median ≤5 business days, capacity permitting |
| Client activation rate | Qualified proposals reaching signed agreement and verified initial funding ÷ qualified proposals issued | Segment by client type and acquisition source; report sample size | Establish baseline; no conversion promise |
| Client repeat rate | Clients starting a subsequent funded campaign within 90 days ÷ clients whose first campaign closed at least 90 days earlier | Cohort by first close date; exclude test/internal clients | Propose ≥25% after enough mature cohorts |
| Funding sufficiency | Campaigns whose verified available funds cover authorized obligations at every claim/publication check ÷ campaigns checked | Track any unauthorized overcommitment as a critical incident | Target 100% |
| Reconciliation accuracy | Financial records reconciled without unexplained variance ÷ records due for reconciliation | Report amount and count variance; do not net away exceptions | Target 100% of due records reconciled; zero unexplained material variance |
| Support first response | Median and P90 from case creation to first human response | Segment by severity/customer type; auto-acknowledgement is not a human response | Propose median ≤1 business day |
| Support resolution | Median and P90 from case creation to final resolution | Separate waits on user/provider/client; show aged open cases | Establish baseline; propose median ≤5 business days for routine cases |
| Fraud false-positive rate | Risk cases closed as no violation or overturned ÷ risk cases with final investigation outcome | Report by signal/severity; no automatic punishment from a signal | Establish baseline; proposed ≤5% after reliable labels/sample |
| Overturned decision rate | Consequential decisions reversed on appeal ÷ consequential decisions appealed and decided | Segment by decision type/reviewer; interpret with appeal access | Monitor; no numeric target before baseline |
| Platform availability | Successful eligible service minutes ÷ scheduled service minutes | Define announced maintenance; monitor dependencies separately | Proposed 99.5% for later production; not a current claim |
| Accessibility conformance | Critical user journeys meeting agreed WCAG 2.2 AA checks ÷ critical journeys tested | Manual keyboard/screen-reader plus automated checks | Target 100% critical journeys pass before broad release |
| Error rate | Failed eligible user/API requests ÷ total eligible requests | Exclude expected validation errors; segment endpoint/severity | Establish baseline; propose <1% server-error rate |
| Member reward settlement | Approved rewards settled/available according to published terms ÷ approved rewards due | Report holds, provider delays and exceptions separately | Target 100% handled within disclosed policy or exception process |

### Measurement rules
- Each KPI needs an event definition, source of truth, owner, time window, exclusions and data-quality check before dashboard implementation.
- Do not use denominators that hide abandoned, failed or ineligible journeys.
- Report cohort size and uncertainty for small samples; do not over-interpret small percentages.
- Client dashboards show client-scoped campaign aggregates only. Internal metrics may include sensitive details under staff permissions.
- A target is not a contractual service level until Owner approval, staffing/capacity validation and publication through the correct agreement/policy.

## 10. Open decisions and contradiction register

| ID | Decision / conflict | Current safe position | Owner / dependency |
|---|---|---|---|
| D-01 | Contracting legal entity, registration and tax identity | Unresolved; do not name an assumed entity in agreements | Owner + Ugandan advocate/accountant |
| D-02 | Launch countries, member eligibility and country-specific payment methods | Uganda-first focus; expansion only after verification | Owner + Finance + legal |
| D-03 | Client pricing, fixed fees, commission base, minimums, caps and tax | Model may combine fixed and percentage fees; exact values unset | Owner + Finance + legal/tax |
| D-04 | Campaign deposit calculation and installment intervals | No arbitrary universal percentage; calculate against early obligations and risk | Owner + Finance + legal |
| D-05 | Funding custody, payment-provider flow, refunds, chargebacks and reserve | Hybrid funding is policy direction, not proof of custody/escrow | Owner + Finance + legal/regulatory adviser |
| D-06 | Final cancellation fee and late-payment/default schedule | Source documents contain differing legacy formulations; do not publish disputed rates | Owner + Ugandan advocate |
| D-07 | Client portal authentication, seat roles, report cadence and service levels | Scoped client experience required; exact controls/SLAs need validation | Owner + Client Success + Security |
| D-08 | Partner/provider commercial and technical agreements | No provider active without signed terms and verified capabilities | Owner + Client Success + Engineering |
| D-09 | Staff role templates, permission keys, thresholds and acting-admin powers | Department boundaries defined; exact grants and ceilings need approval | Owner + department heads |
| D-10 | Emergency pause scopes and activation/resumption authority | Must be scoped and audited; exact matrix needs approval | Owner + Platform Admin + departments |
| D-11 | KPI numeric targets and service-level commitments | Definitions proposed; numeric targets provisional pending baseline/capacity | Owner + department heads |
| D-12 | Task category launch sequence and acceptance/QA standards | Support categories only with real briefs, lawful data, qualified review and feasible economics | Owner + Task Ops + QA |
| D-13 | Client disclosure of provider identity and work source | Disclose as contract/privacy rules permit; balance transparency and confidentiality | Owner + Client Success + legal |
| D-14 | Existing campaign/task history and compatibility expectations | Preserve existing records; migration/compatibility decisions deferred to later phases | Owner + Phase Ten discovery |
| D-15 | Exact label/context for member standing value 100 | Keep 100; it is not a risk/quality score and does not drive restrictions | Owner if label semantics change |
| D-16 | Whether any account-creation task family is ever allowed | Prohibited by default when unauthorized/deceptive/credential-risky; exceptional lawful use needs explicit rights and review | Owner + Trust & Safety + legal |

### Known source conflicts and precedence
1. **Old incremental roadmap vs current phase queue:** earlier TaskHarborplan and implementation roadmap refer to a prior hosted-stack-first sequence. The 11 December rebuild strategy and PHASES/README.md supersede those sequences. Technical discovery and architecture selection remain in Phase Ten.
2. **Old stack recommendations vs local-first rebuild:** references to Catalyst/Neon, SQLite or reuse are historical/current-state evidence, not a Phase One architecture decision. Phase Ten must inspect the local baseline and decide from evidence.
3. **Member concurrency and claim expiry:** legacy handoff describes one active task and a 30-minute expiry; product blueprint describes task-specific concurrency and deadlines. Governing requirement: task/campaign-specific configuration by Operations, preserving submitted work and accepted terms. Implementation belongs to later phases.
4. **Old task template examples vs legitimate work policy:** historical account-creation examples are not a default product category. Any such campaign must pass explicit rights, lawfulness, security and Owner review; unauthorized account creation and credential misuse are prohibited.
5. **Client portal vs old admin-centric MVP:** client organization workspace and aggregate reporting are required capabilities, not a reason to expose staff tools or member identities.
6. **Funding and finance descriptions:** hybrid funding and separate accounting categories are policy direction only. They do not establish escrow, segregated custody, a licensed payment service or verified payout integration.
7. **Late-payment/cancellation policy:** sources contain older and newer rate/threshold descriptions. This phase does not choose between them; Owner and Ugandan advocate resolution is mandatory before publication/enforcement.
8. **Historical implementation status vs rebuild scope:** code, tests and branches are evidence of prior work only. They do not prove the rebuilt product is operational, production-safe, legally cleared or currently serving users.

### Decision log
| Date | Decision / interpretation | Status |
|---|---|---|
| 2026-12-11 | Local-first rebuild is the working assumption; do not assume old hosted architecture is retained | Confirmed in phase queue |
| 2026-12-11 | Technical discovery and architecture selection are deferred to Phase Ten | Confirmed in phase queue |
| 2026-12-11 | Member standing remains 100; no deduction/recovery algorithm | Confirmed |
| 2026-12-11 | Task eligibility is campaign/client-specific; Operations owns claim restrictions; expiry is task/campaign-specific | Confirmed |
| 2026-12-11 | Client dashboard/reporting is required and must hide member identities and individual financial details | Confirmed |
| 2026-12-11 | Legal verification by qualified Ugandan advocate is a mandatory release gate | Confirmed |
| 2026-12-11 | KPI definitions and numeric target proposals are not Owner-approved | Proposed |

## 11. Release stages and launch boundaries

### Stage A — Controlled internal foundation
Establish governance, privacy, security, support, financial and task-review procedures. Use synthetic data for workflow validation. Do not represent prototypes as live marketplace capacity.

### Stage B — Limited member pilot
Invite eligible members and publish only reviewed, funded, supportable tasks. Operate human review, support, appeal and finance controls within measured capacity. Publish truthful geographic and payment availability. Pause expansion if controls are overloaded.

### Stage C — Client campaign pilot
Onboard a small number of verified clients with signed, legally reviewed terms. Require approved briefs, funded capacity, quality rubrics and client reporting definitions. Reconcile all campaign and member obligations before closing or expanding.

### Stage D — Regional expansion
Add countries, currencies, payment methods and work categories only after country-specific legal, tax, privacy, payment and operational checks. Add partner integrations only after written agreements and technical verification. Expand staffing based on observed demand and service capacity.

**No stage is declared achieved by this plan.** Each requires evidence, Owner approval and relevant phase/release gates.

## 12. Journey and accountability diagrams

~~~mermaid
flowchart TD
  A[Client inquiry] --> B[Due diligence and rights review]
  B --> C[Campaign brief and feasibility]
  C --> D[Quote and agreement]
  D --> E[Funding verification]
  E --> F[Task configuration and QA]
  F --> G[Approved publication]
  G --> H[Member eligibility and claim]
  H --> I[Work and submission]
  I --> J[Staff review]
  J -->|Correction| I
  J -->|Appeal| K[Independent staff appeal]
  K --> J
  J -->|Approved| L[Reward liability and hold]
  L --> M[Withdrawal request]
  M --> N[Finance checks and approval]
  N --> O[Provider execution and reconciliation]
  O --> P[Client reporting and campaign close]
  P --> Q[Final reconciliation and refund/credit if due]
~~~

~~~mermaid
flowchart LR
  O[Owner / governance] --> PA[Platform administration]
  PA --> CS[Client Success]
  PA --> TO[Task Operations]
  PA --> TS[Trust and Safety]
  PA --> FI[Finance and Treasury]
  PA --> SU[Support]
  PA --> EN[Engineering and Security]
  CS -. no evidence approval .-> TS
  TO -. no payout authority .-> FI
  TS -. no ledger editing .-> FI
  FI -. no task moderation .-> TS
~~~

## 13. Dependencies and handover to later phases

- **Phase Two:** reconcile policies, draft agreements and obtain authoritative legal review; this document is not legal clearance.
- **Phase Three:** turn client segments, campaign catalogue, onboarding, pricing and lifecycle into the commercial operating specification.
- **Phase Four:** define member-facing discovery, eligibility, claim, work, submission, correction and appeal journeys.
- **Phase Five:** translate department boundaries and RACI into staff roles, queues, authorization and workflows.
- **Phase Six:** define funding, treasury, reward liabilities, withdrawals, reconciliation and accounting controls.
- **Phase Seven:** define client organization access, dashboard metrics, reporting, billing visibility and support.
- **Phase Eight:** detail prevention, detection, investigation, human review and appeals.
- **Phase Nine:** define security, privacy, audit, emergency controls, monitoring and reliability.
- **Phase Ten:** inspect the local code/data baseline, perform technical discovery and select architecture from evidence.
- **Phase Eleven:** integrate, test, migrate only with approval, verify hosting/rehosting and complete release gates.

## 14. Phase One acceptance checklist

- [x] Purpose and positioning.
- [x] Personas, needs, value and boundaries.
- [x] Differentiators, non-goals, geographic approach and trust proposition.
- [x] Public, member, client, partner, staff, support and owner surface map.
- [x] Member, client, partner and staff journeys.
- [x] Campaign-to-member-payment lifecycle with owners, evidence and blockers.
- [x] Governance hierarchy, department boundaries and RACI.
- [x] Product scope and priority register.
- [x] KPI dictionary with definitions and proposed targets; no fabricated baselines.
- [x] Open decisions and contradictions.
- [x] Confirmed Owner decisions preserved.
- [x] Dependencies and later-phase handover.

**Verification note:** This is a planning artifact. Verification consists of source reconciliation, consistency review against Phase One requirements and confirmation that the document is committed and retrievable. No product code, database, production environment, external provider or live financial workflow was changed or tested by Phase One.

## 15. Change history

| Date | Change | Evidence |
|---|---|---|
| 2026-12-11 | Initial product vision, operating model, surface map, governance/RACI, KPI dictionary, scope and decision register | Phase One execution commit; reconciled against phase queue, policy, project blueprint, admin architecture, roadmap and handoff |
