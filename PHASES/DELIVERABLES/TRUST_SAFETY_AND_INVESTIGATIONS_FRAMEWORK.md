# This File is under use
# TaskHarbor — Trust, Safety, Fraud Prevention and Appeals Framework

**Phase:** Eight — Trust, Safety, Fraud Prevention, Investigations and Appeals  
**Prepared:** 11 December 2026 (Africa/Kampala)  
**Status:** Working operating specification; Owner review and Phase Nine security alignment required  
**Authority:** Phase One Product Vision and Operating Model; Phase Two policy/legal review pack and canonical policies; Phase Three commercial model; Phase Four member experience and task lifecycle; Admin Architecture. This document does not create legal clearance, PDPO registration, a payment licence, provider approval or a production capability.

## 1. Executive position and guardrails

TaskHarbor needs a proportionate, evidence-led trust operation. It must protect members, clients, partners and the platform without treating unusual behavior as proof of misconduct or turning ordinary task administration into surveillance.

The operating rule is:

**Prevent where possible; detect with minimum necessary data; investigate with restricted access; decide through accountable human review; apply the least restrictive effective action; explain and allow appeal; correct errors and measure false positives.**

### Non-negotiable controls

1. A signal, score, shared IP address, shared device indicator, shared payout destination, referral relationship or similarity match is not proof by itself.
2. No automated permanent ban, accusation, public warning, confiscation or forfeiture of earned rewards.
3. No member-standing deductions, recovery arithmetic, score bands or risk scoring based on the displayed standing value. Member standing remains 100 and is not a risk metric.
4. Risk signals may prioritize a queue or request proportionate verification. A human with the correct authority must decide consequential restrictions.
5. A risk hold must have a case, reason, scope, owner, start time, review deadline, evidence and release/escalation condition. It must not become an indefinite silent hold.
6. Accepted task terms, submitted work and legitimate reward obligations remain protected during investigations, client disputes, campaign pauses and provider failures. Any exceptional restriction on a specific payment must be evidence-based, lawful, narrowly scoped, reviewed and recorded; the Trust & Safety team cannot edit the ledger or execute payouts.
7. Task Operations owns task/campaign claim restrictions, concurrency and expiry configuration. Trust & Safety may recommend a restriction or request an authorized case-specific hold, but cannot silently change global task settings.
8. Client views remain campaign-scoped and aggregate. Never expose member identities, individual earnings/payouts, evidence, case existence, risk signals, staff notes or another client's records.
9. Do not implement invasive device fingerprinting, covert tracking, scraping, keystroke capture, biometric inference, social graph harvesting or collection of unrelated browsing/location data.
10. Legal and privacy questions remain pending qualified Ugandan advocate review. This framework is not a claim of compliance or permission to process a new category of personal data.

## 2. Threat and abuse taxonomy

The taxonomy is a planning catalogue, not a statement that these incidents have occurred. Every case must identify the affected asset, plausible harm, evidence source, confidence, affected party and accountable owner.

| Threat family | Examples | Primary assets at risk | Initial control owner |
|---|---|---|---|
| Fabricated or duplicate work | Reused screenshots, copied answers, synthetic evidence, duplicate records or outputs | Client deliverables, reward budget, member fairness | Task Operations / QA |
| Task farming and low-quality automation | Repeated identical outputs, implausible completion patterns, prohibited scripts or bots | Quality, client trust, fair allocation | Task Operations / QA |
| Collusion | Members coordinating to bypass independent work or manipulate review | Work integrity, reward pool | Trust & Safety |
| Referral abuse | Self-referral patterns, referral loops, duplicate qualifying events | Referral budget, member fairness | Trust & Safety + Finance |
| Multiple-account abuse | Accounts created to evade a documented restriction or obtain duplicate benefits | Access integrity, campaign capacity | Trust & Safety |
| Client fraud or campaign abuse | False identity/authority, deceptive brief, unlawful purpose, non-payment, misuse of member data | Members, platform, third parties | Client Success + Trust & Safety + Finance |
| Fake or prohibited campaigns | Fake reviews, spam, ranking manipulation, impersonation, unauthorized account access/creation, credential theft | Public, clients, members, platform | Client Success + Trust & Safety |
| Payment and payout manipulation | Destination changes near payout, duplicate requests, disputed chargebacks, unauthorized payout instructions | Member liabilities, campaign funds | Finance + Trust & Safety |
| Partner/provider abuse or failure | Forged callbacks, replayed events, false approvals, settlement mismatch, data misuse | Member rewards, client deliverables, platform | Partner owner + Engineering + Finance |
| Staff misconduct or collusion | Self-approval, unauthorized data access/export, conflict concealment, record tampering | All platform assets and users | Department Head + Platform Admin / Owner |
| Data exfiltration and privacy misuse | Unnecessary browsing, bulk export, credential exposure, sharing private evidence | Personal and confidential data | Security + Privacy owner |
| Account takeover | Credential stuffing, phishing, session theft, unauthorized profile or payout changes | Accounts, private data, balances | Security + Support |
| Appeal or process abuse | Repeated bad-faith submissions, evidence tampering, retaliation or conflict in review | Fair process, staff capacity | Trust & Safety lead |

Threat actors may include external individuals, organized groups, compromised accounts, dishonest clients/partners, insiders or accidental operators. Do not assume an actor's identity from a technical signal.

### Asset and harm classification

- **Member assets:** account access, accepted task terms, submitted work, evidence, private profile data, earned rewards, withdrawal instructions and appeal rights.
- **Client assets:** campaign funds and deliverables, confidential materials, organization access, accurate reports and contractual rights.
- **Partner assets:** authorized data exchange, service credentials, intellectual property, settlement records and contractual rights.
- **Platform assets:** availability, integrity of tasks and records, lawful processing, funds reconciliation, reputation, staff safety and audit evidence.
- **Third-party assets:** personal data, accounts, content, systems and rights that a client or member may be asked to interact with.

Severity is based on plausible impact and urgency, not on the social status, nationality, location or perceived character of a person.

## 3. Prevention control catalogue

Controls should be implemented at the point where risk is created. Use the existing approved product and policy definitions; do not invent universal limits.

| Control | Required behavior | Evidence / record | Boundary |
|---|---|---|---|
| Client and campaign due diligence | Verify client identity/authority proportionately; review purpose, rights, funding source, data categories, task feasibility and prohibited-use risks before activation | Diligence checklist, reviewer, evidence references, decision and conditions | A lead or uploaded document is not proof of verified identity or settled funds |
| Task-specific eligibility | Apply the disclosed campaign/client prerequisites before claim | Eligibility rule version, decision outcome and reason category | Do not expose internal risk signals; do not create a rigid universal eligibility matrix |
| Claim capacity and concurrency | Enforce server-side capacity and Operations-configured restrictions atomically | Claim event, task/campaign version, capacity reservation, actor and timestamp | Numeric limits and expiry are task/campaign decisions, not invented global defaults |
| Accepted terms snapshot | Store the exact task terms, reward, unit, rubric, expiry and version accepted by the member | Immutable acceptance event and timestamp | Later changes are prospective; do not silently alter accepted work |
| Submission integrity | Preserve original evidence versions, metadata, receipt and reviewer history | Evidence reference, hash/integrity metadata where justified, timestamps and access history | Do not expose evidence publicly; client-reviewed campaigns may expose only the pseudonymous submission and minimum evidence required by the disclosed rubric through a scoped reviewer workspace |
| Review quality | Use a disclosed rubric, reviewer calibration, reason codes and second review for defined consequential cases | Rubric version, reviewer, reason and decision | Reviewer cannot approve own work or bypass delegated authority |
| Funding reservation | Publish only verified capacity-backed work and reserve the correct campaign capacity | Finance verification and reservation reference | No unpaid installment or unverified receipt is available funding |
| Referral controls | Validate qualifying event once; use idempotent award records and human review of suspicious loops | Referrer/referee linkage, qualifying task, approval and award event | The approved flat USD 0.01 reward remains governed by the handoff; historical awards remain unchanged |
| Payout change controls | Re-authenticate and notify on sensitive destination changes; apply Finance approval and delay only if an approved policy requires it | Before/after destination reference (masked in general views), actor, approval and notification | Trust & Safety cannot change ledger entries or independently dispatch payouts |
| Partner event validation | Verify signature/authenticity, event identity, timestamp/replay window, idempotency and reconciliation before treating callback as evidence | Raw/normalized event reference, verification outcome and settlement state | A callback or provider click is not itself an earning event |
| Staff separation of duties | Deny by default; scope access; require maker-checker for sensitive actions; log temporary grants and conflicts | Permission grant, access, action, approver and audit event | Job title alone does not confer permissions |
| Account protection | Use approved authentication, session revocation, recovery and rate-limit controls | Authentication/security events and support recovery case | Do not ask users to disclose passwords or full payment credentials to support |
| Data minimization | Collect only fields needed for a stated purpose; document source, lawful basis, recipients, retention and access | Data inventory and purpose record | New personal-data collection requires privacy/legal review first |

## 4. Detection signal catalogue

Signals are for triage, not guilt. A signal may be wrong because of shared households, workplaces, mobile networks, public Wi-Fi, accessibility tools, legitimate teamwork, task design, provider retries, poor connectivity or ordinary human similarity.

Before enabling any signal, record: (a) exact source and field; (b) why the data is already available or may lawfully be collected; (c) purpose; (d) expected accuracy and known confounders; (e) false-positive impact; (f) access roles; (g) retention; (h) threshold owner; (i) validation method; and (j) appeal/correction route. If any of these is unknown, keep the signal disabled or use manual review of existing records only.

| Signal | Minimum evidence source | Possible benign explanation / false-positive risk | Permitted initial use |
|---|---|---|---|
| Repeated identical or near-identical submissions | Submitted content/evidence for the same rubric and task family | Template-driven tasks, common correct answers, shared source material, small answer space | QA sampling and human comparison; do not auto-reject |
| Duplicate evidence across unrelated tasks | Evidence already submitted to TaskHarbor, with task scope and access authorization | Reusable legitimate material, reference images, repeated client instructions | Restricted case review; verify rights and context |
| Unusual claim/submit velocity | Timestamped claim and submission events | Very short tasks, time-zone or clock issues, batch imports, delayed synchronization | Queue prioritization; compare against task-specific expected duration |
| Implausible task duration | Claim/submission timestamps and disclosed task type | Work completed offline, saved drafts, clock drift, shared device or late submission | Ask for clarification or sample review; never use a universal minimum duration |
| Repeated invalid or inconsistent fields | Task-specific validation results | Ambiguous instructions, translation, UI defects, poor connectivity | Improve task design or request correction before suspecting intent |
| Referral loops or concentrated referral patterns | Existing referral attribution and qualifying approved task events | Clubs, classrooms, households, workplaces or legitimate community introductions | Finance/T&S reconciliation and human review; do not infer identity |
| Multiple accounts sharing a limited operational attribute | Only an attribute already collected for a documented purpose, such as an existing payout destination reference | Shared family account, employer payout, household, agent-assisted access | Verify context; shared attribute alone never justifies restriction |
| Payout destination changed shortly before a request | Authorized account-change and withdrawal events | Legitimate phone loss, new account, correction or provider migration | Re-authentication and Finance review under approved policy |
| Repeated chargebacks or funding reversals | Provider/bank settlement events and campaign ledger references | Provider error, unauthorized transaction, genuine client dispute | Finance-led case review; preserve member obligations and separate disputed client balance |
| Callback signature/replay anomaly | Partner webhook verification metadata | Provider clock drift, retry behavior, key rotation or integration defect | Quarantine the event, not the member; Engineering/provider investigation |
| Staff access/export anomaly | Permission, access and export audit events | Assigned incident work, reporting cycle, approved investigation | Security/department-head review with purpose and authorization check |
| Unusual support/account recovery pattern | Authentication and recovery events already collected for account security | Travel, shared device, accessibility need, repeated failed UX | Support/security verification; avoid profiling or unnecessary identity collection |
| Client brief or content risk | Client-submitted brief, materials, rights declarations and campaign history | Unclear wording, incomplete documents or innocent mistake | Request clarification, hold campaign setup or decline under published policy |
| Appeal overturn pattern | Linked original decisions and appeal outcomes | Ambiguous policy, reviewer training gap, inconsistent rubric | Quality coaching and policy correction; not a member penalty |

### Signal design prohibitions

- No covert device fingerprinting, canvas/audio fingerprinting, keystroke dynamics, contact-list access, private-message scraping or unrelated browsing history.
- No collection of precise GPS, biometric, health, political, religious, ethnicity or other sensitive attributes for fraud scoring.
- No broad IP reputation or geolocation inference used as proof. If security logs contain an IP address for a separately justified security purpose, access and retention must be restricted and counsel must review the purpose and notice.
- No cross-site tracking or purchase of opaque risk scores from data brokers.
- No automated facial recognition, voice identity matching or inferred real-world identity.
- No model-generated accusations or irreversible enforcement. If statistical tools are later evaluated, they require documented validation, bias/false-positive testing, explainability, human override and Phase Nine security/privacy approval.

## 5. Risk case management lifecycle

Every investigation must exist as a durable, access-controlled case. A spreadsheet, private chat or informal note is not the system of record.

### 5.1 Required case record

| Field | Requirement |
|---|---|
| Case ID | Unique, non-meaningful identifier; never encode a public accusation in the ID |
| Case type | Member work, client/campaign, partner/provider, payment, staff, privacy/security or other approved category |
| Subject/resource | Minimum necessary account, task, campaign, transaction or event reference |
| Severity and urgency | Defined level with objective rationale and review deadline |
| Trigger | Signal or report source, event reference and time detected |
| Allegation / question | Neutral factual wording; distinguish allegation from established fact |
| Evidence index | Immutable references, source, collection time, integrity metadata and access history |
| Confidence | Low / medium / high with written basis; not a probability unless calibrated |
| Investigator | Named authorized staff member and department |
| Conflict check | Relationship to subject, campaign, reviewer or financial action; reassignment if conflicted |
| Access scope | Specific fields/resources and approved case participants |
| Timeline | Append-only events, requests, responses, decisions and changes |
| Interim action | Exact scope, reason, authorizer, start, expiry/review time and member/client impact |
| Decision | Findings by allegation, evidence relied on, evidence not relied on, rationale and policy clause |
| Reviewer | Independent reviewer for serious or contested outcomes where practicable |
| Notice | What was communicated, when, delivery result and safe explanation |
| Appeal | Eligibility, deadline (only if approved/published), reviewer, evidence and outcome |
| Closure | Resolution, correction/removal of inaccurate flag, outstanding obligations and retention category |

Do not place passwords, authentication secrets, full card/bank/mobile-money credentials or unnecessary identity documents in case notes. Link to the restricted authoritative record instead.

### 5.2 Lifecycle states

1. **Received** — report or signal is recorded; no adverse conclusion.
2. **Triage** — check scope, urgency, source reliability, duplicate case and immediate safety.
3. **Accepted / assigned** — an authorized investigator accepts ownership and completes conflict check.
4. **Evidence preservation** — preserve only relevant records; document source, integrity, access and reason.
5. **Investigation** — compare evidence to published terms and policy; request clarification when appropriate.
6. **Interim review** — if an immediate narrow control is necessary, authorize it separately with expiry/review.
7. **Decision pending** — investigator documents findings; required independent reviewer checks serious cases.
8. **Decision communicated** — provide the affected party a reasoned, safe explanation and available review route.
9. **Appeal / reconsideration** — separate reviewer assesses new evidence, process fairness and proportionality.
10. **Resolved / closed** — record outcome, restore access or correct data where appropriate, settle obligations and assign retention.
11. **Reopened** — only for material new evidence, a demonstrable process defect or an approved reason; retain the prior closure record.

### 5.3 Evidence handling

- Prefer original, task-linked records and authoritative provider/ledger events over screenshots or hearsay.
- Preserve original evidence and create a new annotated copy for analysis; never overwrite the source.
- Record who accessed, exported, transformed or shared evidence and why.
- Keep evidence relevant to the allegation. Do not copy an entire account or unrelated campaign history merely because it is convenient.
- Record chain-of-custody gaps and source uncertainty. Do not describe a screenshot as provider settlement or legal identity verification.
- If a signal depends on a technical defect, reproduce it in an isolated test environment before attributing behavior to a person.
- Preserve an audit trail of correction/deletion requests and the lawful basis for retaining evidence during a dispute.

## 6. Human review and proportionate action matrix

The table defines possible actions and authority boundaries. It does not grant a role permissions that have not been approved in the Admin Architecture permission matrix.

| Action | When proportionate | Decision authority | Required safeguards |
|---|---|---|---|
| No action / close as benign | Signal explained, unreliable or not material | Investigator within delegated closure authority | Record benign explanation and suppress repeated false alert |
| Request clarification | Missing or conflicting information can be resolved without restriction | Assigned investigator or relevant operations specialist | Neutral question, reasonable response path, no presumption of guilt |
| Request re-verification | Specific account-security or eligibility concern | Support/authorized verification function; T&S may refer | State what is needed and why; collect minimum data; secure upload and deletion schedule |
| Enhanced QA sample | Work quality pattern needs validation | Task Operations / QA | Apply rubric consistently; avoid selective or discriminatory treatment |
| Temporary task-specific claim hold | Credible, current risk to a specific task/campaign or evidence preservation | Task Operations under delegated authority, or authorized T&S lead within a documented emergency delegation | Exact scope, reason, expiry/review time, member notice where safe, preserve accepted work and submitted evidence |
| Payout review / temporary payment restriction | Credible transaction-specific fraud, account compromise or legal/provider requirement | Finance under its own policy and authorization; T&S supplies case evidence | No ledger editing by T&S; preserve undisputed earnings; reason, amount/scope, review deadline and appeal |
| Campaign publication/claim pause | Credible client/campaign safety, funding, rights or provider-integrity concern | Authorized Task Operations / Platform Admin; Finance for funding risk | Stop new exposure only; protect existing accepted work; client notice and review |
| Partner integration event quarantine | Signature/replay/settlement anomaly or suspected compromise | Engineering/Security and partner owner | Quarantine event/integration path, not member balances by default; verify out-of-band |
| Temporary account security restriction | Credible account takeover or active compromise | Security/Support under approved access policy | Protect account; notify safely; preserve records; prompt recovery route |
| Account suspension or termination | Substantiated serious or repeated violation under approved terms | Authorized Trust & Safety decision-maker with independent review for serious cases; Owner reserved matters as specified | Evidence, published rule, proportionality, written reasons, appeal and review of outstanding rewards |
| External/legal escalation | Credible immediate threat, mandatory reporting duty or formal lawful request | Owner/legal counsel with designated authority | Verify request, preserve scope, document disclosure basis and notify where lawful |

### Interim action requirements

Every interim action must answer: What exact harm is being prevented? Why is a less restrictive action insufficient? Which resources are affected? Who authorized it? When will it expire or be reviewed? What can the member/client still do? What happens to submitted work and earned rewards? How can the affected party challenge a factual error?

Default to the narrowest scope. A campaign issue does not automatically justify restricting every member; one task issue does not automatically justify suspending an entire account; an account security concern does not automatically justify freezing unrelated earned rewards.

### Prohibited actions

- Automatic permanent bans or automatic accusations from a single signal.
- Deducting member standing, using score bands or applying an automatic recovery score.
- Confiscating or silently reducing earned rewards as a disciplinary measure.
- Making a client responsible for deciding a member fraud case or exposing a member's private case to the client.
- Allowing the investigator to approve their own payout, change ledger records or bypass Finance.
- Indefinite holds without a review date and escalation.
- Retaliation for a good-faith complaint, correction request or appeal.
- Publishing a suspect list or sharing case allegations with other members/clients.
- Using a hidden rule that materially changes accepted task eligibility, reward or acceptance criteria.

## 7. Appeals, correction and fair treatment

Appeals are a core control, not an optional customer-service feature. Members, clients and partners need a route appropriate to the decision and the data they are entitled to see.

### 7.1 Minimum appeal process

1. Provide a case/reference ID and identify the decision being challenged.
2. Explain the relevant rule or task criterion and the material reason in language the affected party can understand. Do not reveal confidential detection thresholds, another person's identity or protected security details.
3. State how to submit an appeal and any response window only after Owner approval and publication of a realistic deadline.
4. Accept relevant evidence and corrections through a private authenticated route.
5. Assign a reviewer who did not make the original decision where practicable; mandatory for serious suspension/termination and material payment restrictions unless a documented emergency exception applies.
6. Review the original evidence, new evidence, policy version, process compliance, proportionality, conflicts and impact on accepted work/rewards.
7. Record an outcome: uphold, vary, reverse, remand for further review, correct data or close as unsupported.
8. Communicate the result and any restoration, correction, payment or campaign action to the extent authorized.
9. Preserve the original decision and append the appeal outcome; never erase history to make the case appear error-free.

### 7.2 Party-specific protections

**Members**
- May challenge a rejection, task restriction, account action, evidence finding, payout-related hold affecting them or inaccurate personal record.
- Receive the task rubric/version, reason category, relevant evidence summary and correction opportunity where the issue is remediable.
- Keep access to unrelated account functions where safe and feasible.
- Submitted work is not treated as an expired unsubmitted claim.
- Legitimately earned rewards remain protected. A disputed or held amount must be identified separately from available funds and reviewed by Finance under its authority.

**Clients**
- May challenge campaign due diligence, publication pause, delivery-quality findings, billing/report inaccuracies or service decisions.
- Receive the campaign-specific reason and a route to supply missing documents or correct a factual error.
- Cannot use an appeal to obtain another member's identity, individual payouts, unrelated/private evidence, internal risk signals or staff notes. The member may access evidence relating to their own submission through the authenticated appeal process, subject to third-party privacy and safety redactions.
- Must not unilaterally reverse an accepted member reward or rewrite acceptance criteria after delivery.

**Partners/providers**
- May challenge integration holds, callback/settlement disputes, data-processing concerns or termination decisions under the relevant agreement.
- Receive event references and reconciliation facts within their contractual data access.
- Cannot directly alter member accounts, decisions or ledger entries.

**Staff**
- May report conflicts, challenge access decisions or raise process concerns through a restricted management route.
- A staff member under investigation must not access, alter or delete the case evidence or audit history.

### 7.3 Correction and restoration

When a flag or decision is wrong:
- mark the signal/case outcome as false positive or unsupported with a reason;
- correct inaccurate personal data and downstream derived records where legally appropriate;
- remove the restriction promptly through the authorized owner;
- restore access and task eligibility where safe and consistent with the task/campaign state;
- refer any delayed reward or settlement issue to Finance for independent reconciliation;
- notify affected parties of the correction;
- assess whether the rule, task instructions, reviewer training or signal threshold caused the error; and
- record the incident for false-positive measurement and periodic governance review.

Do not promise compensation automatically. Any compensation, fee credit or settlement must follow the relevant agreement, law and authorized Finance/Owner process.

## 8. Privacy, evidence access and retention

Phase Two's legal review pack records that privacy roles, PDPO registration, cross-border transfers, retention, DPO requirements and breach workflows remain unverified and require counsel/PDPO confirmation. The following are design requirements, not a claim that these obligations have been completed.

### 8.1 Data classification and access

| Data class | Examples | Access |
|---|---|---|
| Public campaign information | Approved task title, public brief, disclosed reward/unit and deadline | Public/member access according to publication state |
| Member private operational data | Account identifiers, eligibility evidence, submissions, task messages, support case | Member for own record; only assigned staff with a defined purpose |
| Client confidential data | Campaign source files, datasets, acceptance rubric and client contacts | Authorized client team and assigned staff; assigned members only to the specific content required for their work |
| Restricted investigation data | Signal details, allegations, evidence index, investigator notes, risk decisions and appeals | Named case participants and approved independent reviewer only |
| Financial restricted data | Full payout destination, transaction references, ledger details and settlement evidence | Finance and specifically authorized Owner/auditor; T&S only the minimum case-linked view needed |
| Security restricted data | Authentication/security events, session metadata, access logs, incident evidence | Security function and authorized incident participants |
| Legal hold / disclosure data | Counsel advice, lawful requests, preservation notices | Owner/legal counsel and explicitly authorized recipients |

Access must be role- and case-scoped, time-limited where practicable, logged, revocable and reviewed. Search and export must enforce the same server-side authorization as page views. Do not place restricted evidence in client/member dashboards, broad staff queues, notification payloads or public URLs.

### 8.2 Purpose and minimization record

For every signal/evidence field, maintain a data inventory entry with:
- field and source system;
- specific fraud/security purpose;
- lawful basis to be confirmed by counsel;
- data subject categories;
- recipient roles and processors;
- whether cross-border processing/storage occurs;
- necessity and less intrusive alternative considered;
- accuracy/false-positive limitations;
- retention trigger and deletion/anonymization method;
- rights-request and correction process; and
- owner and review date.

No new signal may be enabled solely because a data point is technically available.

### 8.3 Retention and deletion

Do not invent a universal retention period. Define a schedule with the Owner, privacy lead and Ugandan advocate that distinguishes:
- routine security events;
- task submissions and evidence;
- campaign/client records;
- risk alerts not escalated to a case;
- active investigation evidence;
- closed cases and appeal records;
- financial/audit records subject to statutory or contractual requirements;
- legal holds and lawful disclosure records; and
- backups and derived analytics.

Retain only what is necessary for the stated purpose and applicable legal/contractual obligations. A legal hold must identify the authority, scope, start, review date and release condition. On expiry, delete or anonymize through a controlled process and record completion; do not silently erase immutable financial/audit records where retention is required. The final schedule and data-subject workflow remain pending legal review.

### 8.4 Breach and incident response

Suspected exposure, loss, alteration or unauthorized access to personal/confidential evidence must be routed to the Phase Nine incident process. Preserve the minimum relevant logs, contain access, notify the security/privacy owner and Owner, assess affected data and processors, and follow the legally approved notification timetable. Phase Two's desk review flags Data Protection and Privacy Regulations 2021 breach-notification requirements; the actual legal trigger, recipient and timing must be confirmed by counsel against current law. Do not promise a notification timeline from this draft.

## 9. Roles, authority and separation of duties

This framework uses the existing Admin Architecture hierarchy and policy department boundaries. Exact permissions and thresholds remain subject to Phase Five and Owner approval.

| Function | Trust responsibility | Must not do |
|---|---|---|
| Owner / Super Admin | Approve policy, reserved high-impact decisions, emergency governance and external legal escalation | Silently rewrite historical records or bypass audit |
| Platform Admin | Coordinate cross-department response and escalate incidents | Assume unrestricted access to every evidence or financial field |
| Trust & Safety lead | Own case standards, investigator assignment, serious case review and quality metrics | Execute payouts, edit ledger, or unilaterally change task-wide Operations settings |
| Investigator / specialist | Gather minimum necessary evidence, document findings, request clarification and recommend actions | Decide a case with undisclosed conflict or access unrelated records |
| Task Operations | Configure campaign/task eligibility, capacity, concurrency and expiry; apply authorized claim controls | Change accepted rewards or make fraud findings outside delegated authority |
| QA / reviewer | Assess submissions against published rubric and provide correction/rejection reasons | Approve own work or treat similarity alone as proof |
| Finance & Treasury | Review transaction-specific payment risk, holds, payout changes, reversals and reconciliation | Allow T&S or clients to alter ledger or dispatch payments without Finance controls |
| Client Success | Conduct client intake, gather client explanations and coordinate campaign communications | Expose member-level cases or decide member sanctions |
| Support | Route reports, assist access recovery and provide status within scope | Collect passwords, investigate beyond permission or alter balances |
| Engineering / Security | Preserve system evidence, validate technical anomalies, contain vulnerabilities and implement approved controls | Decide contractual misconduct or edit member earnings |
| Independent appeal reviewer | Review serious decisions, process fairness and new evidence | Be the original decision-maker or have an unmanaged conflict |

### Maker-checker and conflict rules

- The investigator and appeal reviewer must be different for serious suspension, termination, material payment restriction or staff-misconduct cases, except a narrowly documented emergency where no alternative exists; a retrospective independent review is then mandatory.
- The person who creates or changes a payout destination must not be the sole approver of a resulting sensitive payout.
- Staff must declare personal, family, financial, referral, client or other material relationships that could affect impartiality.
- A conflict triggers reassignment or independent oversight; it is recorded, not informally waived.
- Emergency access is time-limited, narrowly scoped, strongly authenticated, reason-coded and reviewed after use in accordance with Phase Nine.

## 10. Measurement and governance

Metrics measure the process and its fairness; they are not member scores. Do not publish a number until its data source, denominator, exclusions and calculation are defined and actual data exist.

| Metric | Definition | Interpretation / guardrail |
|---|---|---|
| Signal precision | Signals that lead to a substantiated policy finding ÷ signals reviewed to a final outcome | Report by signal family; a low value triggers threshold/design review, not broader surveillance |
| False-positive rate | Cases closed as benign/unsupported due to an incorrect signal ÷ reviewed cases where the signal was assessed | Define labels and denominators; do not mix unresolved cases |
| Appeal overturn rate | Appeals that reverse or materially vary the original decision ÷ appeals decided | High rate may indicate poor evidence, unclear policy or reviewer training gaps |
| Median time to triage | Median elapsed time from report/alert to first documented triage | Separate business hours and urgent safety cases; no SLA until resourced |
| Median time to resolution | Median elapsed time from accepted case to final decision/closure | Segment by severity and case type; do not reward rushed decisions |
| Appeal backlog | Open appeals by age and severity at a reporting cut-off | Report actual count and age bands; no invented baseline |
| Repeat signal rate | Repeated alerts later linked to the same benign cause or known defect | Use to suppress noisy alerts and fix task design |
| Restriction review compliance | Interim restrictions reviewed by their due time ÷ restrictions due for review | Target and escalation policy require Owner approval |
| Evidence access anomalies | Unauthorized or unexplained restricted-record accesses confirmed after review | Distinguish alerts from confirmed incidents |
| Member obligation impact | Cases where a valid reward obligation was delayed by an investigation and duration/reason | Review separately with Finance; minimize and resolve quickly |
| Loss prevented / exposure contained | Verified amount or impact avoided under a documented counterfactual | Do not count speculative estimates as realized savings |
| Data minimization compliance | Active signal types with complete purpose/access/retention review ÷ active signal types | Any unreviewed signal should be disabled pending review |

Governance review should examine signal quality, demographic/region/task-type disparities where lawful and statistically meaningful, appeals, restriction duration, member reward impact, staff access, data retention and policy changes. Do not collect sensitive demographic data solely to create a fairness dashboard; obtain legal advice and use privacy-preserving alternatives.

## 11. Red-team and acceptance scenario catalogue

These scenarios are requirements for later QA, not tests already run.

### Evidence and task integrity
1. Two legitimate members submit the same correct short answer; similarity alone does not automatically reject either submission.
2. A member reuses evidence that is explicitly reusable under the task instructions; the system records the context and does not mislabel it as fraud.
3. A client changes its acceptance rubric after members accepted the task; the original rubric remains authoritative for those claims.
4. A duplicate submission event is replayed; the event is idempotent and does not create duplicate rewards or duplicate cases.
5. A task-specific minimum-duration signal fires for a legitimate short task; the signal is suppressed or reconfigured for that task family.
6. A member submits work before expiry but the review occurs after expiry; the submission and its rights remain intact.

### Identity, referrals and payment
7. Members sharing a household/public IP are not automatically linked as one person or restricted.
8. Multiple accounts share a legitimate family payout destination; the signal triggers context review only.
9. A referral loop is suspected; historical awards and balances are preserved while qualifying future events are reviewed under approved policy.
10. A payout destination change follows a documented lost-phone recovery; re-verification is available and no automatic accusation is made.
11. A provider retries a callback with the same event ID; idempotency prevents duplicate earning or payout.
12. A client chargeback occurs after members completed valid work; the campaign dispute does not silently erase member obligations.

### Client, partner and staff
13. A client uploads an apparently suspicious campaign brief; setup is paused for clarification and the client receives an appropriate reason, not internal risk rules.
14. A provider signature fails after key rotation; the event is quarantined and Engineering verifies the integration rather than accusing a member.
15. A staff member attempts to view a case outside their assigned scope; access is denied and the attempt is auditable.
16. A staff member investigates a relative or their own referral; conflict check blocks assignment or requires independent oversight.
17. A staff user attempts to edit a ledger entry from a Trust & Safety screen; the operation is unavailable and Finance controls remain separate.
18. A bulk export spike is authorized for a specific task; approval and scope are checked before treating it as an incident.

### Appeals, privacy and restoration
19. A member is flagged incorrectly by a shared network; the case is closed benign, the restriction is removed and the false-positive record informs signal review.
20. A serious account suspension is appealed; an independent reviewer sees the original evidence and records a separate outcome.
21. A client requests the identity of a member under investigation; the request is refused unless a valid legal/contractual basis and authorized disclosure process exist.
22. A member requests correction of inaccurate personal data in a case; the correction and downstream propagation are recorded.
23. A case reaches its review deadline with no new evidence; the interim action is reconsidered and cannot silently continue forever.
24. A security incident exposes evidence; the incident is routed to the security/privacy process and legal notification assessment is recorded.
25. A case closes with no finding; the system records what happens to the alert and evidence under the approved retention schedule.
26. A member's reward was delayed by a justified transaction review; Finance reconciles and communicates the outcome without T&S changing the ledger.

### Operational and fairness
27. A surge in alerts is caused by a broken task template; the team pauses or fixes the template instead of mass-restricting members.
28. An appeal overturn pattern identifies inconsistent reviewers; the policy/rubric and training are corrected.
29. A signal has no documented lawful purpose, retention or false-positive assessment; it remains disabled.
30. A proposed new signal relies on precise location, biometrics or covert fingerprinting; it is rejected from this framework and requires a separate lawful, necessary, proportionate Owner/legal decision before any reconsideration.

## 12. Dependencies, unresolved decisions and coordination

| ID | Dependency / decision | Safe interim rule | Owner / phase |
|---|---|---|---|
| TS-01 | Phase Five final role/permission matrix and case queue ownership | Use least privilege and the role boundaries in §9; do not invent grants | Phase Five |
| TS-02 | Phase Six financial hold, payout-change and reconciliation workflow | Finance alone owns financial state and settlement; preserve earned obligations | Phase Six |
| TS-03 | Phase Seven client portal and support data model | Client access is aggregate and campaign-scoped; no case/risk data | Phase Seven |
| TS-04 | Phase Nine audit schema, identity/session controls, evidence integrity, incident response and retention implementation | This document defines required events and access; Phase Nine must select enforceable controls | Phase Nine |
| TS-05 | Phase Two advocate review, PDPO registration, lawful bases, retention, cross-border transfer and breach procedure | No new personal-data collection or public compliance claim; legal gate remains pending | Owner + Phase Two |
| TS-06 | Phase Four task evidence, review, correction and appeal data model | Use the existing member lifecycle specification; coordinate reason codes and evidence references | Phase Four |
| TS-07 | Phase Three client diligence, prohibited campaign and campaign lifecycle | Apply campaign intake and publication gates; do not invent client-risk thresholds | Phase Three |
| TS-08 | Approved appeal windows, response targets, severity definitions and restriction review deadlines | Define process now; publish numeric SLA/deadline only after capacity and Owner approval | Owner + Phase Five |
| TS-09 | Approved retention periods and data subject workflows | No universal period invented; counsel/privacy lead to approve schedule | Owner + Phase Two/Nine |
| TS-10 | Whether any statistical/ML risk triage is justified | No ML-based adverse decision; begin with explainable rule-based queue triage and manual QA | Owner + Phase Nine |

### Open Owner decisions

1. Confirm the final Trust & Safety team lead and delegated authority for temporary task/account restrictions.
2. Approve severity definitions and maximum review intervals for each type of interim action.
3. Approve appeal submission windows and service targets only after staffing and support capacity are measured.
4. Confirm whether a separate privacy lead/DPO is required and who owns data-subject requests.
5. Approve the final evidence-retention schedule after counsel and PDPO requirements are checked.
6. Decide whether any external identity-verification provider is necessary, lawful, proportionate and affordable; no provider is assumed.
7. Approve thresholds for task-specific QA and risk triage only after baseline data and false-positive review exist.
8. Confirm who may authorize disclosure to law enforcement/regulators and the process for validating legal requests.
9. Confirm whether independent appeal review is internal, external or mixed for serious cases.
10. Approve any future model-assisted triage only after Phase Nine security/privacy assessment and documented validation.

## 13. Phase Eight acceptance checklist

- [x] Threat and abuse taxonomy covers member, client, partner, provider, payment, staff, privacy and account-security risks.
- [x] Prevention controls have owners, records and explicit boundaries.
- [x] Detection signal catalogue includes source, benign explanations, false-positive risk and permitted initial use.
- [x] Case record, lifecycle, evidence handling and restricted access requirements defined.
- [x] Human decision/action matrix defines authority boundaries and safeguards.
- [x] Member, client, partner and staff appeal/correction paths specified.
- [x] Earned reward, accepted task and member-standing protections preserved.
- [x] Privacy classification, purpose minimization, retention and breach dependencies recorded without inventing legal compliance.
- [x] Roles, separation of duties, governance metrics and red-team scenarios defined.
- [ ] Owner review of authority, severity, review deadlines, appeal windows and privacy owner.
- [ ] Phase Five/Six/Seven coordination on roles, finance holds and client support/access.
- [ ] Phase Nine alignment on audit, security, incident response, access enforcement and retention implementation.
- [ ] Qualified Ugandan advocate/PDPO review of lawful bases, retention, data transfers and breach procedures.
- [ ] Technical implementation, automated tests and red-team execution deferred to Phase Nine/Ten/Eleven as applicable.

## 14. Verification limits and handover

This is a policy and operating specification. It does not implement detection, case management, permissions, audit storage, payment holds, client portal changes or account restrictions. No application code, database, live member/client/financial record, provider connection, paid service, production environment or deployment was changed. No automated application tests or live fraud simulations were run. The scenarios in §11 are proposed acceptance tests, not passed tests.

**Primary deliverable:** `PHASES/DELIVERABLES/TRUST_SAFETY_AND_INVESTIGATIONS_FRAMEWORK.md`.

**Phase status:** specification prepared; Owner, legal/privacy and cross-phase reviews remain. Keep the Phase Eight ownership marker until the Owner/phase coordinator reviews and clears it.

**Next prerequisites:** align role/permission details with Phase Five; financial restrictions and reconciliation with Phase Six; client reporting/support isolation with Phase Seven; audit, security, evidence integrity and incident response with Phase Nine. Do not begin technical implementation or production enforcement from this document alone.

## Owner decision alignment — 17 December 2026 (O-14, O-15, O-19)

- Define allowed, restricted and prohibited task categories. Category acceptance is conditional on law, safety, rights, privacy, campaign disclosure and payment feasibility; broad product scope is not unrestricted permission.
- Model client-reviewed/intermediary campaigns separately from TaskHarbor-reviewed campaigns. Store client reviewer role, decision timestamp, rubric/reason, submission/evidence version and status. Client sees only pseudonymous evidence necessary to assess work; exclude member contact, direct identity and payout details.
- Require rejection reasons tied to pre-disclosed criteria, correction/appeal route, review deadline, client inactivity/default handling and escalation. Client inactivity or a dispute must not silently extinguish an otherwise earned reward; preserve liabilities and provide human review.
- Member work remains member-owned by default. Any client ownership assignment must be campaign-specific, disclosed before acceptance, accepted by member and legally reviewed; otherwise use a limited licence. Respect third-party rights and attribution.
- Investigations are proportionate and purpose-limited. Signals are not proof. No automatic punitive scoring, arbitrary reward confiscation, invasive fingerprinting or covert surveillance.

Add explicit scenarios for category restrictions, client review delays, false rejection, appeal, evidence access, pseudonymity, IP and reward protection. Legal/privacy review remains open.
