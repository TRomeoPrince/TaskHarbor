This File is under use
# TaskHarbor — Member Experience, Task Engine and Work Lifecycle

**Phase:** Four — Member Experience, Task Engine and Work Lifecycle  
**Status:** COMPLETE — Phase Four product specification and handover committed; not an implementation or production-readiness claim.  
**Date:** 11 December 2026  
**Authority:** This document operationalizes Phase One's product vision and confirmed policies. Phase Two policy/legal decisions and Phase Three commercial definitions remain authoritative where they later resolve a dependency. Any proposed policy change is explicitly flagged for their review.

## 1. Product outcome and design principles

TaskHarbor's member product is a place to find and complete legitimate work, not a generic feed of identical click-and-screenshot jobs. A member should understand the work, eligibility, reward unit, deadline, evidence, review conditions and payment status before committing.

1. **Clarity before claim:** disclose all non-confidential terms before a member accepts a task. Never conceal a condition that changes eligibility, effort, reward or acceptance.
2. **No invented opportunity:** only show verified, published, capacity-backed work as available. Empty states are honest; demo content is visibly labelled and never counted as real work.
3. **Protect accepted terms:** snapshot the task terms/template version at claim. Later edits apply prospectively unless a member accepts a clearly explained change. Preserve existing commitments and legitimately earned rewards.
4. **Task-type-specific workspaces:** the task type determines the instructions, editor, evidence, autosave, validation and review rubric.
5. **Privacy by authorization:** public/member discovery never exposes private instructions, credentials, client datasets, other members' evidence or staff-only risk notes.
6. **Mobile-first and low-data:** core journeys work on narrow screens and unstable connections without requiring heavy media or a desktop-only layout.
7. **Accessible by default:** keyboard-operable controls, visible focus, semantic labels, status text that is not colour-only, scalable text and screen-reader announcements.
8. **Auditable lifecycle:** claims, submissions, corrections, decisions, appeals and reward events have durable timestamps and actor attribution.
9. **Human accountability:** staff review and appeals remain staff-owned; automated signals may assist triage but do not make irreversible accusations or silently remove earned rewards.

## 2. Member personas and access boundaries

| Persona | Main needs | Member-facing capabilities | Must not access |
|---|---|---|---|
| New member | Understand platform, verify account, learn available work | Registration, verification, profile basics, public task previews, support | Private task instructions before authorized claim; other accounts |
| Active member | Find suitable work and manage commitments | Search, filters, task details, claim, workspace, autosave, submission, corrections, history | Client confidential data beyond assigned brief; staff-only decisions |
| Skilled member | Complete longer or specialized assignments | Skills/profile, qualification gates, milestones, project workspace, deliverable versions | Other project teams' files or client records |
| Member with a case | Understand a review, correction, hold or appeal | Decision reason, evidence history, correction/appeal route, case status | Internal fraud rules, staff private notes, other parties' personal data |

Account standing is displayed as **100**. It is not a quality/risk score and must not drive automatic score-band restrictions, deductions or recovery arithmetic. Task eligibility is based on client/campaign-specific requirements disclosed before claim. Operations configures claim restrictions and task/campaign expiry.

## 3. Member information architecture

### Primary navigation

- **Dashboard** — next best action, active commitments, pending review, available balance, notices and support.
- **Find Work** — searchable/filterable marketplace and honest availability states.
- **My Tasks** — active, submitted, correction requested, under review, completed, expired/cancelled and disputed work.
- **Earnings** — pending review, held, available, withdrawn and lifetime earned, plus transaction history.
- **Referrals** — referral link, qualifying activity and approved awards under the confirmed referral policy.
- **Support** — private support cases and task/payment-linked conversations.
- **Profile** — account/security, skills, qualifications, preferences, accessibility and privacy settings.

Desktop may show the full navigation. Mobile should prioritize Dashboard, Find Work and My Tasks, with the remaining destinations available through an explicit, accessible More/navigation control. Navigation must preserve authenticated state and must not route a signed-in member to sign-in merely because they open Dashboard.

### Dashboard hierarchy

Above the fold:
1. Member identity and a concise next action.
2. Active/reserved commitments and their nearest deadline.
3. Pending review and correction-required counts.
4. Available balance (not total earnings) and withdrawal eligibility.
5. Clear actions: Find work, Continue task, View earnings; Withdraw only when eligible.

Below the fold:
- Work matched to declared skills/eligibility, without claiming recommendation certainty.
- Recent task decisions and correction requests.
- Hold/payment status and recent payout events.
- Notifications, support cases and referral summary.
- Empty/error/loading states with a useful next action.

Do not mix staff operational metrics into the member dashboard. Do not display client spend, other member performance or internal risk scores.

## 4. Marketplace discovery and task-card contract

### Search, filter and sort

Support progressively enhanced search/filter/sort for:
- Task family/category and required skill.
- Region/country eligibility and language where applicable.
- Reward amount, currency and reward unit.
- Estimated duration only where a defensible estimate exists.
- Deadline/claim expiry and schedule.
- Availability/capacity based on verified remaining work units.
- Prerequisites/qualification and supported device/tools.
- Client/provider identity only where disclosure is permitted by policy/contract.

Filters must not imply that a member is eligible until server-side eligibility is checked. Search results must distinguish unavailable, full, paused, scheduled and eligible work. No fabricated slot counts, earning examples, reviews, client logos or acceptance rates.

### Required task-card fields

Every published card should show:
- Exact task title and category/type.
- Plain-language outcome and skill level.
- Reward amount, currency and unit (for example, per accepted item, task, clip, verified minute, batch or milestone).
- Estimated time only if sourced and labelled as an estimate.
- Verified availability or a truthful “availability not specified” state.
- Eligibility summary and required prerequisites.
- Relevant deadline or claim-expiry rule.
- Review/approval and payment/hold conditions in concise language.
- A **View details** action; do not allow ambiguous one-tap claiming from a teaser.

### Task detail — pre-claim disclosure

Before the claim action, present:
1. Complete non-confidential brief and expected deliverable.
2. Reward amount/currency/unit and what event earns it.
3. Eligibility, qualifications, region, tools/device and prerequisites.
4. Acceptance rubric, required evidence and examples where authorized.
5. Workflow steps, dependencies and whether work is external/provider-hosted.
6. Claim deadline, work deadline, extension process and task-specific expiry.
7. Correction, review, appeal and cancellation rules.
8. Payment state definitions, applicable holds and provider/client dependencies.
9. Privacy/data-handling requirements, prohibited sharing and retention notice.
10. Capacity/availability and a final confirmation of the terms to be accepted.

Confidential instructions, personal data, account details, datasets and private attachments are revealed only after an authorized claim and only to the assigned member and permitted staff. Do not put secrets or client data in public card metadata, URLs, browser storage or analytics events.

## 5. Extensible task and workspace contract

A task is a versioned work contract, not a one-size-fits-all form. The proposed logical contract is:

| Contract area | Required meaning |
|---|---|
| Identity | Task ID, campaign/project ID, task type, category and published version |
| Brief | Title, outcome, instructions, disclosure level, language and reference materials |
| Eligibility | Country/region, skills, prerequisites, account requirements and client-specific conditions |
| Capacity | Work units/slots, funded capacity reference, reservation limits and availability state |
| Reward | Amount, currency, unit, earning event, rounding/minor-unit rule and applicable hold |
| Claim | Who may claim, concurrency limits, reservation timestamp, expiry and extension policy |
| Workspace | Renderer/type, schema version, fields, steps, media/editor capabilities and autosave behavior |
| Submission | Required payload, attachments, evidence rules, timestamps and revision/version |
| Review | Acceptance rubric, reason codes, reviewer authority, correction allowance and appeal route |
| Deadline | Claim expiry, work deadline, milestone schedule, timezone and extension record |
| Provider | Provider/source, external reference, callback/verification requirements and reconciliation state |
| Privacy | Data classification, permitted use, retention, redaction and access scope |

This is a conceptual schema contract, not a final database schema. Phase Ten must inspect the actual local baseline and map legacy records before architecture or migration decisions. Do not create six unrelated hard-coded task tables or force a database migration in Phase Four.

### Workspace families

| Work family | Workspace behavior | Submission/evidence | Reward/quality unit |
|---|---|---|---|
| Quick microtask | Clear numbered steps, copyable values only when safe, configured timer, compact form | Structured answers, text and authorized attachments | Fixed amount per accepted task |
| Survey / offerwall | Explain external redirect, eligibility and provider identity; preserve return state | Verified provider callback/status and reconciliation evidence; click-through alone is not completion | Partner-defined accepted event/unit |
| AI evaluation | Present prompt/output/media with structured ratings, comparisons or rubric questions | Typed structured response and required rationale | Accepted response/item/batch |
| Transcription | Secure audio player, accessible playback controls, editor, timestamps/speaker labels when required, autosave | Transcript and required metadata; upload only if the brief requires it | Clip, verified recorded minute or accepted batch |
| Data annotation | Image/text/video viewer with task-specific labels and validation | Schema-validated labels and permitted evidence | Accepted item/batch |
| Testing / research | Device/browser instructions, test scenarios and privacy-safe evidence capture | Findings, reproducible steps, structured responses and optional redacted screenshots | Accepted test/session/finding |
| Skilled project | Scope, milestones, files, discussions, version history, deadlines and revision checkpoints | Deliverable versions and milestone acceptance | Contracted milestone or accepted deliverable |

Every workspace must support a shared shell: task summary, accepted terms/version, deadline, save status, help, submission status, and a way to leave safely without losing saved work. Type-specific fields are validated against the versioned schema. Unknown or retired workspace versions must not silently render as a different form.

## 6. Claim, reservation and expiry rules

### Claim eligibility

A claim is allowed only after server-side validation of:
- Task is published and accepting work.
- Member is authenticated and not blocked by an applicable, documented restriction.
- Member meets task/campaign-specific eligibility and prerequisites.
- Work capacity and funded campaign capacity remain available.
- Member's existing commitments fit the Operations-configured concurrency limits.
- No duplicate/overlapping claim exists for the same member and work unit.
- Task version and claim terms are still current.

The claim must be atomic under concurrency. Two simultaneous requests for the last unit cannot both succeed. A failed claim must not create a partial reservation or debit member funds.

### Reservation behavior

- Claim restrictions and concurrency limits are configured by Task Operations at task/campaign level; do not hard-code a universal member score matrix or arbitrary global one-task maximum.
- Expiry is configured per task/campaign and shown before claim. A legacy 30-minute lease is not a universal rule for every new work type.
- Store claim time, expiry, accepted terms/version, work unit, member, status and any extension with actor/reason.
- Submitted work must not expire as an unsubmitted claim. A member should never lose a submitted deliverable because a timer elapsed.
- Expiry/release applies only to an unsubmitted reservation and must respect the stated task rules and any applicable extension/exception.
- Reassignment must revoke the previous claimant's access to private task instructions and submission endpoints.
- Longer projects may have multi-day deadlines and milestones; never impose a short microtask lease on a project assignment.
- A task/campaign pause or cancellation must preserve submitted work and earned obligations. Communicate the effect on active claims and provide a documented staff path for exceptions.

### Claim confirmation

Immediately after a successful claim, show a durable confirmation: task name, accepted reward/unit, deadline/expiry, task version, work area and support route. If the claim fails due to capacity or eligibility, explain the safe reason and return the member to discovery without exposing private eligibility/risk signals.

## 7. Submission, quality review, corrections and appeals

### Submission lifecycle

| State | Meaning | Member action | Authorized transition |
|---|---|---|---|
| Draft / in progress | Work has not been submitted | Edit, autosave, resume | Member saves or submits |
| Submitted | A version is delivered and timestamped | View receipt; no silent replacement | System records submission |
| Under review | Reviewer is assessing against published rubric | View status; respond if requested | Authorized reviewer |
| Correction requested | Specific rubric-linked gap needs repair | Correct only the requested scope and resubmit | Authorized reviewer |
| Resubmitted | New version is delivered; history retained | View receipt/history | System records revision |
| Approved / awaiting hold or verification | Rubric accepted; reward may remain held pending stated conditions | View reason and expected next event | Authorized reviewer/system policy |
| Available | Reward is eligible for withdrawal under published terms | Request withdrawal | Finance workflow |
| Rejected | Submission did not meet disclosed criteria | Read reason and appeal if eligible | Authorized reviewer; appeal independent of original decision where practicable |
| Appealed | Member challenges a consequential decision | Add relevant evidence/context | Staff appeal reviewer |
| Cancelled / expired | Work ended under disclosed policy | View reason and any preserved rights | Authorized operations/staff |
| Completed | Work and applicable reward workflow are terminal | View history | System after required gates |

State transitions must be explicit and authorized. Keep submission versions, evidence metadata, decision reason codes, actor, timestamp and references. Never overwrite an earlier submission or silently change the accepted task rubric.

### Acceptance and review

- Review only against acceptance criteria disclosed before claim.
- Every rejection/correction reason links to a criterion or published rule; free-text explanation supplements, not replaces, the reason.
- Record reviewer identity and any QA/second-review requirement.
- A correction request identifies the exact missing/invalid portion, what a valid correction looks like and the due date if one applies.
- Correction cycles preserve prior evidence and history. A new submission version is immutable; the current version is a pointer, not destructive replacement.
- A reviewer cannot approve their own test work or bypass role/authority boundaries.
- Partner/client acceptance may be an additional condition only if disclosed before claim. A provider click or callback without verified approval is not an earning event.
- If an applicable existing policy requires a 72-hour hold from an admin action and final approval, preserve it for that task class; do not apply it as a universal rule to all task types without Phase Two/Finance confirmation.

### Appeals and fairness

- Give members a clear appeal action, reason categories, evidence upload/text, case reference, status and expected next update when a real SLA is approved.
- Route appeals to authorized staff and, where practicable, someone other than the original reviewer.
- Preserve the original decision and record the appeal outcome as a linked event.
- A risk signal alone is not proof. No automatic score deduction, permanent restriction or forfeiture of earned rewards.
- Do not expose internal fraud thresholds, private reporter details or staff-only notes to the member.
- Appeals, moderation and final case decisions remain staff-owned; detailed operational queues belong to Phase Five and fraud investigations to Phase Eight.

## 8. Earnings and wallet information architecture

### Member-visible balances

| Label | Definition | Withdrawal behavior |
|---|---|---|
| Pending review | Submitted work not yet approved | Not withdrawable |
| Held / unreleased | Approved or provisionally accepted reward subject to a disclosed hold or outstanding verification | Not withdrawable |
| Available | Approved, settled/eligible reward not reserved for another action | May be used for an eligible withdrawal request |
| Withdrawn | Amount recorded as paid/settled under the confirmed payout status definition | Historical, not available |
| Lifetime earned | Cumulative rewards credited under the ledger definition; show reversals/adjustments transparently | Informational, not a spendable balance |

Do not merge pending review and held. Do not show a sum of pending/held as withdrawable. Display the selected currency and distinguish ledger currency from local-currency estimates. Estimates must show rate/source and timestamp where available; they are not a guaranteed settlement amount.

### Transaction history

Each row should show date/time, task/reference, event type (earned, hold, release, withdrawal requested, reserved, paid, reversed, adjusted), amount/currency, status and a plain-language explanation. Members must not see another member's transactions, internal finance notes, payment destination of another account or staff-only reconciliation evidence.

Withdrawal is a separate Finance-governed workflow. Member UI may show available amount, minimum/fee/method rules only after Owner/Finance approval and actual provider verification. Never represent a requested or dispatched payout as settled without provider confirmation/reconciliation. Do not add payment rails or change payout logic in this phase.

## 9. Notifications, support, privacy and account recovery

Notify members of meaningful events: claim confirmation/expiry warning, deadline changes, submission receipt, review status, correction request, approval/hold/release, rejection/appeal outcome, withdrawal status and support reply. Notifications contain minimal safe context and link to authenticated pages; never include private evidence, credentials or sensitive payout details in email/push previews.

Support cases should carry a reference and optional task/submission/payment association. Members can view their own messages and status; support staff see only the authorized context. Do not use generic support threads to collect passwords, full payment credentials or unrelated identity documents.

Account recovery must be secure and usable on mobile. Session expiry/revocation, password changes and verification states need clear feedback. Privacy controls explain what profile/skill data is visible and why it is used. Do not infer or expose sensitive personal characteristics for task matching.

## 10. Accessibility, mobile and low-bandwidth acceptance

- Responsive layouts at narrow mobile, tablet and desktop widths; no horizontal page scrolling for core workflows.
- Touch targets and form controls comfortably operable; no critical action dependent on hover.
- Semantic headings, landmarks, labels, field descriptions and error associations.
- Keyboard-only completion for discovery, task detail, workspace, submission, wallet and support.
- Visible focus indicator and logical focus order, including dialogs/drawers.
- Status and validation announced to assistive technology; colour never the sole status signal.
- Contrast and text resizing support; do not lock zoom or use tiny low-contrast helper text.
- Reduced-motion preference respected; avoid auto-playing audio/video.
- Lazy-load and compress optional images/media; defer heavy assets until needed; provide text-first fallback and clear offline/retry state.
- Autosave must expose saved/saving/failed state and preserve drafts across ordinary navigation/reload when the server confirms persistence.
- Uploads show type/size limits, progress, retry and safe failure; never silently discard evidence.
- External task providers must be identified and opened with clear exit/return behavior; no deceptive redirects.

## 11. Journey maps

### A. Find and claim work

```mermaid
flowchart TD
  A[Dashboard] --> B[Find Work]
  B --> C[Search and filter]
  C --> D[Task card]
  D --> E[Full task details]
  E --> F{Eligible and capacity available?}
  F -->|No| G[Explain safe reason and return to discovery]
  F -->|Yes| H[Review terms and confirm claim]
  H --> I[Atomic server-side reservation]
  I --> J[Claim receipt and versioned workspace]
```

### B. Work, submit and resolve

```mermaid
flowchart TD
  A[Open assigned workspace] --> B[Read instructions and rubric]
  B --> C[Work and autosave]
  C --> D{Ready to submit?}
  D -->|No| C
  D -->|Yes| E[Submit immutable version]
  E --> F[Review against published rubric]
  F -->|Correction| G[Specific correction request]
  G --> H[Correct and resubmit]
  H --> F
  F -->|Reject| I[Reason and appeal route]
  I --> J[Staff appeal review]
  F -->|Approve| K[Applicable hold / verification]
  K --> L[Eligible reward state]
```

### C. Earnings visibility

```mermaid
flowchart LR
  A[Submitted] --> B[Pending review]
  B -->|Approved with hold| C[Held / unreleased]
  B -->|Approved and no hold applies| D[Available when policy gates pass]
  C -->|Hold and verification complete| D
  B -->|Correction / rejection| E[Correction or appeal path]
  D --> F[Withdrawal request]
  F --> G[Finance review and provider processing]
  G --> H[Paid only after confirmed settlement]
```

## 12. Test scenario catalogue

These are acceptance scenarios for later implementation/QA; no automated test result is claimed by this specification.

### Discovery and disclosure
1. Only published, verified, capacity-backed tasks appear as available.
2. Empty marketplace, no-match filters, full, paused and scheduled states are honest and actionable.
3. Every card shows reward currency/unit and does not fabricate estimate, availability or client identity.
4. Task detail exposes all pre-claim terms but no private instructions, credentials or confidential client data.
5. A member outside a task's region/prerequisites cannot claim; the response does not reveal private risk signals.

### Claim and capacity
6. Two members concurrently claim the last work unit; exactly one succeeds.
7. A member reaches the Operations-configured concurrency limit; the next claim fails safely without creating a reservation.
8. Eligibility or funding changes between page render and claim; server rechecks and prevents stale acceptance.
9. Duplicate/replayed claim request is idempotent and does not create a second reservation.
10. Expired unsubmitted claim releases capacity according to task rules; submitted work is never expired/recycled as an unsubmitted claim.
11. A multi-day project respects its configured deadline and milestones rather than a generic microtask timer.
12. Reassignment revokes the previous claimant's access to private instructions, attachments and submission endpoints.

### Workspace and submission
13. Each task type renders the correct versioned workspace and validates its submission schema.
14. Unknown schema version fails safely with preserved draft and support path.
15. Autosave failure is visible; retry does not duplicate or lose a confirmed submission.
16. Submission receipt includes task/version/time and the submitted evidence version.
17. Evidence attachment access is limited to the assigned member and authorized staff; unauthorized direct URL access fails.
18. Correction requests identify rubric-linked issues and preserve previous evidence/version.
19. Resubmission reopens only the permitted scope and retains history.
20. A reviewer cannot approve their own work or use a client/member role to perform staff review.
21. A provider click or unverified callback never credits a reward.
22. Rejection includes a reason and appeal route; appeal is recorded separately from original decision.

### Wallet, privacy and usability
23. Pending, held, available, withdrawn and lifetime earned values use consistent definitions and cannot be confused.
24. Held/pending balances cannot be withdrawn; only eligible available balance is offered.
25. A withdrawal request does not display as paid before provider settlement confirmation.
26. Member A cannot access Member B's tasks, evidence, wallet, support cases or profile-private data.
27. Keyboard-only and screen-reader journeys cover search, task detail, workspace, submission and wallet.
28. Mobile layout works at narrow widths without horizontal scrolling or hover-only controls.
29. Slow/offline conditions preserve server-confirmed drafts and provide retry feedback.
30. Notifications contain no private evidence, credentials, other-member data or internal risk details.

## 13. Open decisions and dependency register

| ID | Open item | Safe interim specification | Owner / phase |
|---|---|---|---|
| M-01 | Exact task categories at first pilot | Catalogue is extensible; launch only categories with real briefs, QA capacity and lawful data | Owner + Phase Three |
| M-02 | Reward currency/unit, minimums and task-specific payment conditions | Show exact campaign-approved values before claim; no global default invented | Phase Three + Phase Six |
| M-03 | Claim concurrency caps and exception process | Operations-configured by task/campaign/member circumstances; numeric caps not invented | Phase Five |
| M-04 | Expiry defaults, extensions and cancellation treatment | Per task/campaign; preserve submitted work and accepted obligations | Phase Two + Phase Three |
| M-05 | Correction count/windows and review SLAs | Use rubric-specific settings; publish only after Operations capacity validated | Phase Two + Phase Five |
| M-06 | Which task types use 72-hour hold and what upstream/client approval means | Apply only to task classes where confirmed; no universal extension | Phase Two + Phase Six |
| M-07 | Withdrawal methods, minimums, fees, local currency and settlement statuses | Member UI reflects only verified, approved methods and current Finance policy | Phase Six |
| M-08 | Qualification evidence, reassessment and appeal | Task-specific and proportionate; avoid collecting unnecessary sensitive data | Phase Two + Phase Eight |
| M-09 | Privacy/retention periods and data subject workflows | Data minimization and restricted access; final schedule awaits legal review | Phase Two + Phase Nine |
| M-10 | Final visual design tokens and UI prototypes | Follow Phase One warm, professional, accessible identity; prototype review later | Owner + design review |
| M-11 | Whether longer projects allow concurrent milestones/tasks | Permit only where task/campaign rules and Operations caps explicitly allow | Phase Three + Phase Five |
| M-12 | Member-visible client/provider attribution | Show only contractually and legally permitted attribution | Phase Two + Phase Three |

### Policy and commercial reconciliation with Phase Two and Phase Three — 11 December 2026

The Phase Four specification was cross-checked against the completed Phase Two policy/legal review pack and Phase Three commercial operating specification.

- Phase Two requires the exact task-term version, reward, eligibility, evidence, deadline/expiry, correction route and material restrictions to be disclosed before claim; accepted terms and earned rewards are protected from retroactive changes or client cancellation.
- Phase Two requires reasoned decisions linked to pre-disclosed criteria, a correction route where reasonable and a separate appeal path. Fraud signals are not proof.
- Phase Three's campaign order form supplies the member-facing contract inputs: task type/work unit, accepted deliverable and rubric, evidence, eligibility, reward per accepted unit/currency, maximum member reward allocation, concurrency, expiry, work deadline, correction window, review/hold conditions, privacy notice, support and appeal route.
- Phase Three requires funding/capacity verification, Task Operations readiness and publication approval before real campaign work is published. Member-visible capacity must never exceed verified funded capacity.
- Task-specific eligibility, Operations-owned claim restrictions, task/campaign expiry, standing 100 and protection of accepted rewards are preserved.
- The legacy 30-minute lease and single-active-task implementation are historical behavior, not a universal new-product requirement. Any migration/compatibility impact belongs to Phase Ten.
- The older handoff's manual approval and 72-hour hold remain task-specific where applicable; they are not silently generalized to every task category.
- Ugandan advocate review remains pending. No draft agreement or policy is cleared for publication or signature by Phases Two or Four. The member UI must not present unresolved legal/commercial terms as approved.
- Any later Owner-approved policy change must update this specification and the relevant Phase Two/Three records before implementation.

## 14. Phase Four acceptance checklist

- [x] Member journey and information architecture mapped across registration, profile, discovery, claim, work, submission, correction, review, appeal, earnings, withdrawal, referrals, notifications and support.
- [x] Marketplace search/filter/sort and task-card disclosure contract defined.
- [x] Pre-claim task detail and private-information boundaries specified.
- [x] Extensible task type/workspace schema contract and category-specific behaviors defined.
- [x] Atomic claim, capacity, concurrency, expiry and reassignment requirements defined.
- [x] Submission/review/correction/resubmission/rejection/appeal lifecycle defined.
- [x] Member wallet labels, definitions and withdrawal visibility rules defined.
- [x] Privacy, support, account recovery, mobile, accessibility and low-bandwidth requirements defined.
- [x] Test scenarios cover normal paths, concurrency, stale state, privacy, evidence, wallet and accessibility.
- [x] Owner/legal/commercial decisions that are not yet approved are recorded as explicit placeholders; no values or approvals are invented.
- [x] Phase Two and Phase Three outputs reconciled against the member-facing task contract and protection requirements.
- [x] UI prototype/usability review is identified as a later design validation gate; Phase Four's required product specification and journey maps are complete.
- [x] Technical implementation and automated/browser QA are explicitly deferred until after Phase Ten architecture selection.

## 15. Verification limits

This deliverable is a product specification. It was checked for coverage against every Phase Four milestone, Phase One confirmed principles, Phase Two member-protection/legal issue-spotting outputs and Phase Three campaign/order-form inputs. Repository source files and existing tests were inspected as reference evidence, but no application code, database, production service, payment integration, member data or deployment configuration was changed. The repository's automated tests were not run because this phase creates requirements/specifications rather than changing executable behavior, and the available GitHub connector does not provide a safe local checkout/test runtime. No visual prototype or browser/accessibility test is claimed.

## 16. Handover

**Phase Four output:** completed member experience and task lifecycle specification.  
**Primary deliverable:** `PHASES/DELIVERABLES/MEMBER_EXPERIENCE_AND_TASK_LIFECYCLE.md`.  
**Cross-phase alignment:** Phase Two policy pack and Phase Three commercial specification reviewed and reconciled; advocate approval remains pending.  
**Next phase:** Phase Five — Staff Organization, Admin Workspace and Department Operations. It must operationalize the role, permission, queue and SOP requirements while coordinating with Phase Six financial controls and Phase Nine security architecture.  
**Technical work:** schema/API/UI implementation remains deferred until Phase Ten technical discovery and architecture selection.  
**Release status:** no deployment or production-readiness claim.

## Owner decision alignment — 17 December 2026 (O-13–O-15, O-19)

This addendum is the controlling Owner-policy overlay where earlier text is broader or inconsistent.

1. **Age and geography:** member minimum age is 18. International participation is intended, but country eligibility is conditional on local law, sanctions/KYC where applicable, task eligibility and a verified feasible withdrawal route. Do not advertise universal country/payment coverage.
2. **Account security:** Gmail is the primary registration, verification and communication account. Members use their own account; never request passwords or OTPs. Personal social-media account use is not a default requirement. Any campaign exception must be disclosed and accepted before work, and reviewed against platform terms.
3. **Two review modes:** every campaign/task declares TaskHarbor-reviewed or client-reviewed/intermediary mode before claim. Client review exposes only pseudonymous submission/evidence required by the rubric. Require reasoned rejection, correction/appeal, review deadlines and client-inactivity/default handling. Preserve approved/earned reward obligations during disputes.
4. **Pseudonymity:** clients do not receive member phone, email, address, payout destination or unrelated private data. Optional future hiring profiles are member-controlled and opt-in.
5. **IP:** member work remains member-owned by default. Any client ownership transfer must be specific, disclosed before acceptance, accepted by the member and legally reviewed. Otherwise specify the limited licence required for campaign operation. TaskHarbor platform/software/templates/internal tools remain TaskHarbor property.

Update acceptance scenarios accordingly. Country, age-verification, employment and IP legal treatment remain external review gates; this addendum is not legal clearance.
