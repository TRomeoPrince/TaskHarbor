This File is under use
Claimed by: ChatGPT GPT-6 (TaskHarbor parallel execution session) | Claimed at: 2026-12-11T05:35:05Z
# Phase Eight — Trust, Safety, Fraud Prevention, Investigations and Appeals

## Purpose
Create a proportionate, human-led trust framework that protects members, clients, partners and platform integrity while minimizing false positives and unjustified restrictions.

## Goals
- Prevent common abuse without invasive default surveillance.
- Detect unusual behavior using lawful, actually available signals.
- Provide structured investigations and evidence handling.
- Ensure fair notice, review and appeals.
- Protect legitimate member rewards and client rights during investigations.

## Milestones

### 1 — Threat and abuse taxonomy
Catalogue risks: duplicate/fabricated evidence, task farming, collusion, referral abuse, multiple-account abuse, client fraud, fake campaigns, chargeback abuse, payout destination manipulation, partner callback spoofing, staff collusion, data exfiltration and account takeover. Define assets, threat actors, impact and mitigations.

### 2 — Prevention controls
Define account verification, task-specific qualifications, rate limits, claim concurrency, idempotency, evidence integrity, funding reservations, client due diligence, provider signature checks, payout destination change controls and staff separation of duties.

### 3 — Detection signals
Define duplicate similarity, unusual claim/submit velocity, implausible task durations, repeated identical outputs, referral loops, unusual payout changes, high dispute/chargeback rates, staff approval anomalies and export spikes. For each signal record source, lawful purpose, accuracy, false-positive risk, retention and access.

### 4 — Risk case management
Specify case ID, subject/resource, severity, reason, evidence references, confidence, investigator, access scope, timeline, action, decision, reviewer, appeal and closure. Preserve evidence with integrity and access logging.

### 5 — Human review and proportionate controls
Possible actions: request verification, temporary claim hold, task-specific eligibility restriction, payout review, campaign pause, partner integration hold or account suspension. Define thresholds and decision authority. A shared IP/device/payment destination is a signal, not proof. No automated permanent ban or accusation from a single signal.

### 6 — Appeals and correction
Define member and client appeal paths, deadlines, evidence, independent reviewer for serious matters, response targets, correction of inaccurate records, restoration of access and compensation/settlement where appropriate.

### 7 — Measurement and governance
Define false-positive rate, overturned decision rate, average investigation time, appeal backlog, loss prevented and staff access anomalies. Review thresholds periodically and record changes.

## Deliverables
Threat model; signal catalogue; case lifecycle; investigation SOP; action matrix; appeal process; evidence access/retention rules; false-positive KPI dictionary; red-team scenarios.

## Acceptance criteria
Every risk action has evidence, authority, reason, proportionality and review route. Signals are not proof. Personal data collection is justified and documented. Earned member rewards are not arbitrarily confiscated. False positives and appeals are measured.

## Development instruction
Do not implement invasive fingerprinting or automatic punitive scoring. Align data processing with Phase Two legal review and Phase Nine security controls.


## Execution record — 11 December 2026

**Status: IN PROGRESS — trust and safety operating specification prepared; Owner, legal/privacy and cross-phase reviews remain.**

### Work completed
- Reviewed the phase queue and confirmed Phases One through Three are recorded complete; Phases Four through Seven were already claimed by parallel execution sessions. The Owner explicitly authorized parallel execution before Phase Eight was claimed.
- Claimed Phase Eight before implementation. Claim commit: `bb16e891c0f636ddfa22de341c506253f6f25e89`.
- Read the Phase Eight brief, repository instructions and handoff, Phase One product model, Phase Two policy/legal review pack and canonical policies, Phase Three commercial model, Phase Four member lifecycle specification, master TODO and admin architecture.
- Created `PHASES/DELIVERABLES/TRUST_SAFETY_AND_INVESTIGATIONS_FRAMEWORK.md` with threat taxonomy, prevention controls, detection signal catalogue and false-positive cautions, case record/lifecycle, evidence handling, human decision/action matrix, appeal and correction process, privacy/access/retention requirements, role boundaries, governance metrics, 30 red-team scenarios, dependencies and Owner decisions.
- Preserved the member standing value of 100, prohibited automatic score deductions and permanent bans, member reward protections, Operations-owned task restrictions, Finance-owned payout/ledger controls and client aggregate-only visibility.
- Explicitly prohibited invasive fingerprinting, covert surveillance and unsupported personal-data collection. Marked legal basis, PDPO, cross-border processing, retention and breach requirements pending qualified Ugandan advocate/PDPO review.

### Files changed
- `PHASES/Phase_Eight.md` — claim marker retained; execution record and handover added.
- `PHASES/DELIVERABLES/TRUST_SAFETY_AND_INVESTIGATIONS_FRAMEWORK.md` — new marked Phase Eight deliverable.
- `TODO.md` — Phase Eight in-progress status and execution log added.
- `UPDATES.md` — Phase Eight specification update recorded.

### Verification and limitations
- Claim was committed before implementation and the deliverable was created on `main`.
- Documentation/specification work only. No application code, database, live member/client/financial data, provider integration, paid service, production environment, domain or deployment was changed.
- No application tests, automated fraud simulations or browser tests were run; this phase deliverable defines future acceptance scenarios and does not implement executable controls.
- Phase Five, Six and Seven are actively owned by other sessions; their final deliverables were not yet available during this review. Their interfaces remain explicit dependencies.
- Phase Nine security/audit implementation alignment and qualified legal/privacy review remain mandatory before operational enforcement.
- This work is not legal advice, legal clearance, PDPO registration or a claim that TaskHarbor has implemented fraud detection.

### Remaining gates
1. Owner approves delegated restriction authority, severity levels, review deadlines, appeal windows and privacy owner.
2. Coordinate role matrix and case queues with Phase Five, finance holds/reconciliation with Phase Six, and client reporting/support isolation with Phase Seven.
3. Align audit events, access enforcement, incident response, evidence integrity and retention implementation with Phase Nine.
4. Obtain qualified Ugandan advocate/PDPO review of lawful bases, data transfers, retention, data subject workflows and breach response.
5. Technical implementation and automated/red-team QA remain deferred to the later technical/security phases.

### Next phase
Phase Nine — Security Architecture, Audit Logs, Emergency Controls and Reliability — is the next unclaimed phase in sequence, but it must coordinate with the active Phase Five through Phase Eight work and satisfy its own dependency checks. Phase Eight remains active pending review; retain its ownership marker until the Owner/phase coordinator clears it.

## Owner decision incorporation — 17 December 2026

This supplement incorporates O-14, O-15 and O-19 into Trust & Safety and investigations. The existing ownership marker and prior in-progress record remain.

- Task categories may include suitable categories already described by Phase Four, subject to law, safety, rights, privacy, campaign disclosures and feasible payment. Phase Eight must define prohibited/restricted categories and escalation rules before launch; “all suitable categories” does not mean unrestricted acceptance.
- Client-reviewed/intermediary campaigns are a distinct review mode. Clients assess only pseudonymous submissions/evidence necessary for the rubric. Record decision, timestamp, rubric/reason, evidence version and reviewer identity/role; exclude member contact, identity and payout details.
- Rejections require a reason tied to pre-disclosed criteria, correction/appeal path, review deadline, client inactivity/default handling and escalation for late/disputed review. Client inactivity must not silently erase an otherwise earned reward; preserve obligations and route contested outcomes to human review.
- Member work belongs to the member by default. Client ownership transfer requires campaign-specific conditions disclosed before acceptance, member agreement and legal review. Otherwise use a defined limited licence. Respect third-party rights/attribution.
- Investigations use proportionate, purpose-limited evidence access. Risk signals are not proof; no automatic punitive scoring, arbitrary reward confiscation, invasive fingerprinting or covert surveillance.

**Acceptance evidence:** update Trust & Safety deliverable with prohibited/restricted categories, client-review evidence/dispute flow, member privacy, IP and reward-protection scenarios. Legal/privacy review remains open; this is not a finding every category is lawful.
