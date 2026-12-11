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
