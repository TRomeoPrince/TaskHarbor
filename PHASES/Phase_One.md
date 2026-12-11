This File is under use
Claimant: ChatGPT GPT-6 (TaskHarbor execution session), 2026-12-11 08:24 EAT
# Phase One — Product Vision, Operating Model and Governance

## Purpose
Define what TaskHarbor is becoming before implementation decisions lock us into a weak design. Treat the project as a transformation/rebuild. The local development environment is the working baseline. The old hosted version is not assumed to be the product to preserve.

## Goals
- Establish one coherent product vision for members, clients, partners and staff.
- Define the operating model and how value moves through TaskHarbor.
- Resolve product scope, target users, service boundaries and launch stages.
- Establish decision rights, governance, principles and measurable success criteria.
- Reconcile this phase with existing product notes without blindly preserving outdated assumptions.

## Non-negotiable principles
- Real work and honest claims; never fabricate tasks, openings, earnings, reviews, client activity or success metrics.
- Protect members, clients, partners and TaskHarbor fairly.
- A member's accepted task terms and legitimately earned rewards are protected.
- Client requirements determine task-specific eligibility; avoid unnecessary hard-coded universal eligibility.
- Operations configures claim restrictions; task/campaign configuration determines expiry.
- Member displayed standing remains at 100; no deduction/recovery score algorithm. Monthly honors may recognize strong verified work.
- Staff teams handle moderation, appeals, finance and operational exceptions through defined permissions.
- Member, client and staff experiences are separate products even if they share domain services.
- Product should be accessible on low-bandwidth mobile devices and capable on desktop.
- No feature is considered operational because it exists in a mockup or local prototype.

## Workstreams and milestones

### Milestone 1 — Vision and positioning
Produce:
- One-sentence purpose and concise positioning statement.
- Primary and secondary user personas: member/worker, client/business, partner/provider, staff/specialist, department head, platform admin and owner.
- Core problems solved for each persona.
- Differentiators and explicit non-goals.
- Geographic launch strategy and how Uganda/East Africa and global use are handled without unsupported promises.
- Trust proposition: what TaskHarbor guarantees, what depends on clients/providers, and what is not guaranteed.

### Milestone 2 — Product surfaces
Define the complete surface map:
- Public website and discovery.
- Member workspace.
- Client organization workspace.
- Partner/provider workspace or integration boundary.
- Staff/admin command center.
- Support and dispute centre.
- Internal owner/governance tools.
For each surface specify users, purpose, navigation, core journeys, sensitive data and forbidden capabilities.

### Milestone 3 — Business operating model
Map the complete lifecycle:
Lead/client inquiry → client due diligence → campaign brief → pricing/contract → funding → task design → quality/eligibility checks → publication → claim allocation → work → submission → review/appeal → member reward liability → payout → client reporting → campaign close → refund/credit/reconciliation.
Identify who owns every transition, what evidence is recorded, and what can block it.

### Milestone 4 — Governance and decision rights
Define Owner authority, platform administration, department leadership, specialists, client roles and member rights. Produce a RACI matrix for campaign approval, task publication, evidence review, appeals, member restrictions, funding, refunds, withdrawals, risk holds, permissions, emergency pause and release approval.

### Milestone 5 — Product requirements and success measures
Create measurable targets for:
- Member task discovery-to-claim conversion.
- Task completion and quality.
- Submission review time.
- Member appeal resolution.
- Client campaign activation and repeat use.
- Funding sufficiency and reconciliation.
- Support response/resolution.
- Fraud false-positive and overturned-decision rates.
- Platform availability, accessibility and error rate.
Do not invent baseline values. Mark targets as proposed until owner-approved.

### Milestone 6 — Scope and decision register
Classify every requested feature as launch-critical, launch-later, optional, rejected or unresolved. Record dependencies, owner, rationale and decision date. Identify contradictions in existing documents and propose a single resolution for Owner review.

## Deliverables
1. Product Vision and Operating Model document.
2. Surface map and user journey diagrams.
3. Governance/RACI matrix.
4. Product scope and priority register.
5. KPI dictionary with definitions and proposed targets.
6. Open decisions register.
7. Updated project to-do list and change log.

## Acceptance criteria
- All product surfaces and actors are defined.
- The full campaign-to-member-payment lifecycle has accountable owners.
- Staff/member/client boundaries are explicit.
- Success measures have precise definitions and no fabricated baselines.
- All unresolved decisions are visible.
- The Owner's confirmed member-standing and task-operations decisions are reflected consistently.
- Related planning files link to this phase's deliverables.

## Development instruction
Do not start coding product features in this phase. This is the product definition and governance foundation. Create/modify planning artifacts only.

## Completion report
Report only after every deliverable and acceptance criterion is complete. Include changed files, commit, evidence, unresolved decisions and next phase dependencies.


## Execution record — 11 December 2026

**Status: COMPLETE — planning deliverables committed and verified.**

### Work completed
- Reconciled the phase queue, complete Phase One brief, repository instructions, project handoff, master TODO, product blueprint, policy framework, implementation roadmap and administration architecture.
- Created `PHASES/DELIVERABLES/PRODUCT_VISION_AND_OPERATING_MODEL.md` containing the purpose and positioning, personas, geographic approach, trust proposition, product principles/non-goals, product surface map, user journeys, campaign-to-member-payment operating lifecycle, governance hierarchy, department boundaries, RACI, product scope priorities, KPI dictionary, proposed targets, contradiction register, open decisions, release stages and handover dependencies.
- Preserved the local-first rebuild decision and deferred all technical discovery/architecture selection to Phase Ten.
- Preserved member standing at 100, task/campaign-specific eligibility and expiry, Operations-owned claim restrictions, staff-handled moderation/appeals, Finance ownership of financial operations, client reporting, member privacy and the Ugandan advocate legal release gate.
- Recorded legacy policy and architecture contradictions instead of silently selecting disputed financial or legal terms.

### Files changed
- `PHASES/Phase_One.md` — ownership marker retained; execution record added.
- `PHASES/DELIVERABLES/PRODUCT_VISION_AND_OPERATING_MODEL.md` — new Phase One deliverable; begins with the required file marker.
- `TODO.md` — Phase One status and completion log updated.
- `TaskHarborplan.md` — canonical link to the Phase One product definition and precedence note added.

### Verification
- Confirmed the new deliverable exists on `main`, begins with the required marker, and is retrievable from GitHub.
- Reviewed its acceptance checklist against every Phase One milestone and deliverable.
- Cross-checked core decisions against the policy and admin architecture documents.
- No application code, database, production service, live member/client/financial data, external provider or deployment configuration was changed.
- No automated application tests were run because this phase explicitly prohibits product feature coding and changes planning artifacts only. Documentation verification was performed instead.

### Remaining owner decisions
See the deliverable's D-01 through D-16 decision register. The critical unresolved gates include legal entity and Ugandan legal review; country/payment eligibility; pricing and fee values; funding custody and deposit policy; final cancellation/late-payment terms; client portal access/SLAs; provider agreements; staff permission ceilings; emergency authority; and KPI targets.

### Next phase
**Phase Two — Policy Consolidation, Legal Verification and Agreements.** Phase Two must resolve policy contradictions, prepare the agreement pack and obtain qualified Ugandan advocate review. Legal verification remains pending and is a mandatory release gate.

**Completion commit:** recorded in the GitHub execution history; see final handover report.
