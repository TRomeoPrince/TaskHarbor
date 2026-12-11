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
