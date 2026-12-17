This File is under use
Claimant: ChatGPT GPT-6 (TaskHarbor parallel execution session) | Claimed at: 2026-12-11T05:32:12Z
# Phase Four — Member Experience, Task Engine and Work Lifecycle

## Purpose
Design the member product around legitimate work rather than a generic click-task feed. The task type determines the member workspace, submission method, evidence and reward unit.

## Goals
- Define the end-to-end member journey.
- Specify a flexible task engine and category-specific workspaces.
- Make eligibility, reward, deadlines and acceptance criteria clear before claim.
- Protect member work, time, privacy and earned rewards.
- Keep the experience mobile-first, accessible and usable on low bandwidth.

## Milestones

### 1 — Member journey and information architecture
Map registration, verification, profile, skills, browse, search, task detail, claim, work, autosave, submit, correction, review, appeal, earnings, withdrawal, referrals, notifications and support.

### 2 — Marketplace and task cards
Specify search/filter/sort by type, skill, region, reward unit, estimate, deadline, client/provider where disclosure is permitted, availability and campaign. Cards must show truthful reward/currency/unit, eligibility, prerequisites, estimated duration only when known, claim deadline and review/payment conditions.

### 3 — Task type framework
Define reusable schema/version contracts for quick microtasks, surveys/offerwalls, AI evaluation, transcription, data annotation, testing/research and skilled projects. Specify task workspace, submission schema, evidence, review rubric, reward unit, privacy and version migration.

### 4 — Claim and reservation rules
Operations configures simultaneous claim limits by task/campaign and member circumstances. Do not hard-code a universal score matrix. Claim availability must be checked atomically against task capacity, campaign funding, member eligibility and existing commitments. Task-specific expiry is configured per task/campaign and shown clearly before claim. A submitted task must not expire as an unsubmitted claim.

### 5 — Member standing and recognition
Displayed member standing remains 100; do not implement score deductions, recovery arithmetic or automatic score-band restrictions. Keep factual history of accepted work, expiry, appeals, quality and staff decisions. Consider monthly honors based on published, verified and fair criteria; recognition does not silently change task access or reward.

### 6 — Submission and quality lifecycle
Specify draft/autosave, submit, evidence storage, review, correction, resubmit, approve, reject, hold, appeal and settlement. Use objective pre-disclosed acceptance criteria. Preserve versions and timestamps. No rejection without a reason linked to the rubric.

### 7 — Earnings and member transparency
Design pending review, held, approved, available, withdrawn and lifetime earned views with exact definitions. Explain payment holds and provider-dependent status. Do not display a balance as withdrawable unless it is eligible.

### 8 — Member trust, support and accessibility
Design support, task disputes, appeals, notifications, privacy settings, account recovery, accessible components, low-data behavior, empty/error states and responsive navigation.

## Deliverables
Member product requirements; navigation and journey maps; task schema/workspace contracts; claim and expiry specification; submission/review lifecycle; member wallet information architecture; accessibility and low-bandwidth requirements; test scenarios.

## Acceptance criteria
A member can understand the task, reward, eligibility, expiry and acceptance criteria before accepting it. Existing commitments and earned rewards remain protected. All task types have defined work/submission/review behavior. No invented marketplace data. Operations owns claim restrictions and expiry settings.

## Development instruction
This phase may create UI prototypes/specifications but should not build payment rails or client portal. Record any proposed change to business policies for Phase Two/Three review.

## Execution record — 11 December 2026

**Status: COMPLETE — all Phase Four specification deliverables and acceptance criteria are committed.**

### Work completed
- Created `PHASES/DELIVERABLES/MEMBER_EXPERIENCE_AND_TASK_LIFECYCLE.md`.
- Defined member personas, access boundaries, navigation and dashboard information architecture.
- Specified discovery/search/filter, truthful task cards and pre-claim disclosure.
- Defined a versioned task/workspace contract and behaviors for quick tasks, surveys/offerwalls, AI evaluation, transcription, annotation, testing/research and skilled projects.
- Specified atomic claims, Operations-managed concurrency/expiry, capacity checks, reassignment access revocation and protection of submitted work.
- Defined submission, review, correction, resubmission, rejection, appeal and reward-state lifecycle.
- Defined pending/held/available/withdrawn/lifetime-earned wallet labels and safe withdrawal visibility.
- Added support, notification, privacy, account recovery, mobile, accessibility and low-bandwidth requirements.
- Added journey diagrams, 30 acceptance scenarios and a dependency/decision register.
- Inspected the current repository's member UI, task logic, schema and existing regression tests as reference evidence. No implementation was changed.

### Verification and limitations
- Cross-checked the specification against the Phase Four milestones, Phase One product vision and confirmed standing/claim/expiry/member-protection policies.
- Existing repository tests were inspected but not run: this phase work is specification-only and the available GitHub connector does not provide a safe local checkout/test runtime. No test pass is claimed.
- No UI prototype was created or browser/accessibility test run.
- No application code, database, member/client/financial records, payment rails, production service or deployment configuration was changed.

### Handover dependencies (not blockers to this specification phase)
1. Owner must resolve M-01 through M-12 before the corresponding values or policy promises are implemented or published.
2. Ugandan advocate review of Phase Two's legal pack remains a mandatory release gate; no legal clearance is claimed.
3. Phase Five must define staff permissions/queues for claim exceptions and review; Phase Six must finalize wallet/withdrawal policy; Phases Eight/Nine must finalize investigations and security/privacy controls.
4. UI prototype/usability review remains a design validation step before implementation is accepted.
5. Technical implementation and automated QA remain deferred until Phase Ten selects the architecture.

### Completion and handover
The member experience and task lifecycle specification is available at `PHASES/DELIVERABLES/MEMBER_EXPERIENCE_AND_TASK_LIFECYCLE.md`. All Phase Four deliverables and acceptance criteria are complete. The ownership marker remains in place until the Owner/phase coordinator clears it. Do not begin payment rails, client portal work, technical discovery or production deployment in this phase.

**Deliverable commit:** `c252231c2f2b3ea7ac8c01ec7a602f4f39053dd0`  
**Phase progress record commit:** recorded in the repository execution history.

## Owner decision incorporation — 17 December 2026

This dated supplement incorporates central Owner Decision Register O-13–O-15 into Phase Four. It supplements the 11 December execution record; the existing ownership marker remains.

- **Eligibility (O-13):** minimum age 18. Workers may be based in Uganda or other countries, subject to destination-country law, sanctions/KYC where applicable, task eligibility and a verified feasible withdrawal route. “Global” is not a promise that every country or payment route is supported.
- **Account safety (O-14):** Gmail is the primary registration, verification and communication account. Members use their own Gmail and never share passwords or one-time codes. Do not require personal social-media credentials. Campaign-specific social-account use requires advance disclosure, member agreement and platform-policy review.
- **Review modes (O-19 interface):** every task declares one of two modes before acceptance: TaskHarbor-reviewed against a disclosed rubric, or client-reviewed/intermediary. In the latter, clients see only pseudonymous submissions/evidence necessary for assessment. Require rejection reasons, correction/appeal, review deadline and client-inactivity/default handling. TaskHarbor retains workflow, evidence, privacy and approved-reward administration duties.
- **Identity/privacy:** use pseudonymous client-facing member IDs. Never expose phone, email, address, payout destination or unrelated private records. Future professional/hiring profiles are optional and member-controlled.
- **Work ownership (O-15):** member-created work belongs to the member by default. Client ownership requires campaign-specific conditions disclosed before acceptance and member agreement; otherwise use a defined limited licence for hosting, display, evaluation, administration and delivery. TaskHarbor retains platform/software/templates/internal tools.
- No client-review rejection or dispute may silently erase an already earned/approved reward.

**Acceptance evidence:** update member lifecycle requirements/tests for age/country/payment eligibility, Gmail credential safety, both review modes, pseudonymous client views, rejection/appeal/inactivity and pre-acceptance IP terms. Legal/country review remains a release gate.
