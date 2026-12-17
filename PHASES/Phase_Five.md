This File is under use
Claimant: ChatGPT GPT-6 (TaskHarbor parallel execution session) | Claimed at: 2026-12-11T05:32:01.231Z
# Phase Five — Staff Organization, Admin Workspace and Department Operations

## Purpose
Define the people, departments, responsibilities, queues and admin workspace needed to operate TaskHarbor safely at scale.

## Authority model
- Owner/Super Admin: governance, appointment/removal, permission ceilings, security and emergency authority, ultimate financial oversight.
- Platform Admin: cross-department leadership, incidents, escalations and delegated approvals.
- Department Head: team, queue, SLA and delegated exceptions within scope.
- Specialist: assigned daily execution.
- Members and clients are outside staff authority and use separate experiences.

## Departments
1. Finance & Treasury — payouts, reconciliation, client billing/refunds and financial cases.
2. Trust & Safety / Moderation — submission reviews, appeals, conduct and risk cases.
3. Support — member/client tickets and read-only context.
4. Task Operations — campaign/task setup, eligibility, claim rules, expiry, capacity and publication.
5. Client Success — onboarding, campaign coordination, reporting and client support.
6. Engineering & Security — infrastructure, deployment, security and incident remediation.

Management is an authority tier, not a department.

## Milestones

### 1 — Organization and staffing model
Define team structure, roles, headcount assumptions, hiring profiles, onboarding, training, offboarding, leave/acting coverage, conflict declarations and escalation paths. Do not assume a named person or staff count.

### 2 — Permission catalogue
Define granular permissions by resource/action: view, create, edit, approve, publish, execute, export, delegate, configure and emergency actions. Add resource scope, monetary/volume caps, expiry and delegation ceiling. Deny by default.

### 3 — Separation of duties
Define incompatible role combinations and approval chains. A moderator cannot execute payouts; Finance cannot approve evidence; a person cannot approve their own sensitive action; Task Operations cannot grant staff permissions. Define emergency exceptions and post-review.

### 4 — Department procedures
Write SOPs for moderation, appeals, withdrawals, funding verification, campaign publication, client support, staff permissions, refunds, risk escalation, data export and incidents. Each SOP must include intake, evidence, decision authority, SLA, escalation, audit event and closure.

### 5 — Admin information architecture
Define role-aware navigation and workspaces: Owner overview, Platform Admin, Finance desk, Moderation queue, Support inbox, Task Operations, Client Success and Engineering/Security. Define dashboard metrics with formulas, sources and as-of timestamps.

### 6 — Operational queues and workload
Specify priority, assignment, reassignment, due time, escalation, aging, duplicate handling, bulk action controls and quality review. Avoid unrestricted bulk financial/moderation actions.

### 7 — Staff performance and accountability
Define fair quality and service measures: accuracy, review time, appeal overturn rate, reconciliation errors, support resolution, security compliance and audit completeness. Avoid incentivizing arbitrary rejection or rushing.

## Deliverables
Org chart; staff role catalogue; permission matrix; separation-of-duties matrix; department SOPs; admin sitemap/wireframes; queue and dashboard KPI dictionary; escalation/RACI matrix; staff lifecycle requirements.

## Acceptance criteria
Every sensitive operation has an authorized role, scope, limit, audit requirement and escalation route. Department responsibilities do not conflict. Staff cannot access unrelated client/member financial or private data. Admin navigation and KPIs are defined without invented data.

## Development instruction
Do not implement the RBAC system yet; this phase defines the operating requirements. Coordinate with Phase Nine security design and Phase Six financial approvals.


## Execution record — 11 December 2026

**Status:** Completed — specification and operating-requirements scope only.

### Milestone outcomes
1. **Organization and staffing model:** Defined Owner, Platform Admin, Department Head and Specialist tiers; six departments; Risk & Anti-Fraud as a restricted Trust & Safety function initially; role competencies, training, leave/acting coverage, conflicts and offboarding. No people or headcount were invented.
2. **Permission catalogue:** Added a granular permission-key catalogue with intended role, resource scope, limits, expiry, delegation, step-up, approval and audit requirements. All keys remain proposed until implementation/security review.
3. **Separation of duties:** Defined maker-checker and incompatible combinations for moderation, appeals, withdrawals, payouts, funding verification, refunds, ledger corrections, campaign publication, staff permissions, exports and emergency actions.
4. **Department procedures:** Specified 11 SOPs, each covering intake, evidence, decision authority, service-target handling, escalation, audit and closure.
5. **Admin information architecture:** Defined Owner, Platform Admin, Finance, Trust & Safety, Support, Task Operations, Client Success and Engineering/Security workspaces, navigation and low-fidelity queue/approval/staff wireframes.
6. **Operational queues and workload:** Defined priority, assignment, reassignment, due-time policy, escalation, aging, duplicate handling, bulk-action safeguards, quality sampling and workload balancing.
7. **Staff performance and accountability:** Defined KPI formulas, ownership and guardrails for queue, review, appeals, finance, publication, access, audit and incident performance without fabricating baselines or targets.

### Deliverables and evidence
- Created `PHASES/DELIVERABLES/STAFF_ORGANIZATION_AND_OPERATIONS.md`.
- Updated `TODO.md` to record Phase Five completion and link the deliverable.
- Reviewed `ADMIN_ARCHITECTURE_AND_IMPLEMENTATION_PLAN.md`, `Admin_UI.md`, `TASKHARBOR_POLICIES.md`, `TaskHarborplan.md`, `IMPLEMENTATION_ROADMAP_AND_CHAT_PROMPTS.md`, `CODEX_CLOUD_HANDOFF.md`, `AGENTS.md`, and the Phase One Product Vision and Operating Model.
- Reconciled role boundaries and staff RACI with Phase One; kept finance-specific thresholds with Phase Six, risk workflows with Phase Eight, and technical authorization/audit enforcement with Phase Nine.
- Verified the deliverable is a specification, not an implementation claim. No application code, database, member/client/financial records, secrets, deployment settings or production services were changed.

### Verification
- All seven milestones and listed deliverables are addressed in the specification.
- Acceptance checklist is included in the deliverable.
- Documentation-only validation performed by checking the committed file contents and cross-referencing the source planning documents.
- No application tests, build, browser tests or security tests were run because this phase explicitly prohibits RBAC implementation and is specification-only.

### Outstanding Owner decisions and dependencies
- Approve final department names/reporting lines, staffing and appointments.
- Set numerical approval thresholds, batch/daily limits, maker-checker coverage and delegation ceilings with Phase Six.
- Approve support hours, service targets and quality-sampling policy after a real operating baseline exists.
- Confirm staff agreements, screening and employment arrangements with a qualified Ugandan advocate.
- Finalize appeal/correction windows and privacy/retention terms through Phase Two.
- Phase Nine must define enforceable RBAC, session security, audit and emergency controls; Phase Ten owns technical discovery and architecture selection.
- This completion does not mean a staff permission system, admin workspaces, queues or SOP automation are implemented or operational.

### Handover
Phase Five's operating requirements are ready for Owner review and downstream use by Phases Six, Eight, Nine and Ten. The phase ownership marker remains in place for coordinator review; do not remove it automatically.

### Git commit references
- Phase claim lock: `1a3883a6980db4a10e1fc34c6e3551389103d755`.
- Staff operating specification: `18b60348922e5d15e6f7727e7b26e19662bebadc`.
- Master TODO completion entry: `a8fecbf78bb7ea2438616a8e3607aca2449c034d`.
- Initial phase completion/handover record: `54cdc7356f68f7230c94b38ef2eba63cd752158f`.

## Owner decision incorporation — 17 December 2026

This supplement incorporates O-16 and staff-facing O-19 dispute routing. The existing ownership marker and prior execution record remain.

- Apply deny-by-default role permissions scoped by resource, tenant/client, campaign, action, value/volume ceiling and expiry. Access is limited to assigned responsibilities; staff queue access does not imply unrestricted member/client data access.
- Sensitive actions require independent maker-checker approval. No person approves their own request, ledger correction, refund, payout, access grant or controlled evidence decision. Separate initiation, approval, execution and reconciliation; define incompatible role combinations.
- Owner/Super Admin retains governance/emergency authority. Other roles act only within delegated ceilings; no staff member may self-elevate or grant beyond their delegation.
- Emergency powers are narrow pause/containment controls (e.g. new claims, campaign publication, queued-not-dispatched payouts). They do not authorize reversal of provider-accepted payments, deletion of member obligations or unilateral ledger rewriting. Require reason, timestamp, alert, audit event and independent post-event review.
- Member reward complaints use evidence-led investigation: submission versions, rubric, reviewer/client decision, approval history and ledger events. Trust & Safety/Support investigate within scope; Finance handles financial reconciliation/correction through independent approval. Do not expose member payout/contact details to clients.
- Numerical thresholds, staffing appointments and delegation limits remain Owner decisions; do not invent values.

**Acceptance evidence:** staff deliverable must include explicit permission/approval matrix and RACI for reward disputes, emergency pause/resume, client data access and financial corrections. Operating specification only; RBAC implementation remains Phase Nine/Eleven.
