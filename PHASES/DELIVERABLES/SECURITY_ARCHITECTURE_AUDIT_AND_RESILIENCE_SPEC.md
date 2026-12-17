# This File is under use
# TaskHarbor Security Architecture, Audit and Resilience Specification

**Phase:** Nine — Security Architecture, Audit Logs, Emergency Controls and Reliability  
**Status:** Working architecture specification; review and implementation gates remain open  
**Date:** 11 December 2026  
**Scope:** Logical security architecture and operational controls for the planned rebuild. This is not evidence that controls are implemented or legally approved.

## 1. Executive position

TaskHarbor must enforce security at trusted server and data boundaries, not through UI visibility. Member, client, staff and service identities are distinct security principals. Tenant and campaign scope must be checked on every protected request and data operation. Privileged actions require least privilege, explicit reasons, step-up authentication where appropriate, and attributable audit events.

The security architecture is technology-neutral. Phase Ten owns the actual local source inventory and selection of framework, database, hosting, queue, identity provider and deployment model. This phase defines requirements those choices must satisfy; it does not pre-empt that discovery.

### Non-negotiable invariants

1. A client can access only its own organization and authorized campaigns; it never sees member identity, individual earnings/payouts, private evidence, staff notes or internal risk signals.
2. A member can access only their own profile, assigned work, submissions, messages, earnings and withdrawal information.
3. Staff access is role-, permission-, scope- and time-bounded. Job title alone grants no authority.
4. A UI-hidden action is not authorization. Every operation is authorized server-side against actor, resource, scope, state and current permission.
5. Financial ledger records and security audit events are separate, append-only records with different purposes and access policies. Corrections use linked compensating events, not silent edits/deletes.
6. Emergency pauses are scoped and preserve accepted work, earned obligations and payments already accepted by an external provider.
7. No destructive data operation, live migration, paid-service activation or production deployment is authorized by this specification.
8. No secrets, passwords, authentication tokens, full payout destinations or unnecessary personal data may be written to logs.
9. Member standing remains a display value of 100; it is not a security score or risk input.
10. Phase Eight risk signals are triage indicators, not proof. Consequential actions require documented human review and an appeal/review route.

## 2. Trust boundaries and principal model

| Principal | Owns / may access | Must not access by default |
|---|---|---|
| Member | Own profile, assigned tasks and submissions, support conversations, earnings and withdrawal history | Other members' records, client confidential data, staff tools, risk cases, other payout destinations |
| Client organization user | Organization profile, assigned campaigns, own invoices/funding status, aggregate campaign performance, own support cases | Member identities, individual payouts, private evidence, moderation/risk notes, staff-only comments, other organizations |
| Staff | Assigned department queue and permissions/scopes granted for work | Unrelated departments, unrestricted member/client data, secrets, self-approval, broad export without grant |
| Owner / Super Admin | Governance, permission ceilings, oversight, emergency authority as configured | Silent rewriting/deletion of historical financial or audit records |
| Service identity | Only service-to-service actions and data scopes required for its workload | Interactive login, broad human permissions, unrelated tenant data |
| External provider | Explicitly shared request/response data needed for a transaction or integration | Internal database access, other provider data, staff credentials or unrelated personal data |

### 2.1 Authentication and session requirements

- Use unique identities; do not share staff accounts or service credentials.
- Require MFA for staff and privileged accounts. Require step-up authentication for permission grants, credential changes, sensitive exports, emergency controls and high-risk financial approvals.
- Store passwords with a modern adaptive password hash and per-user salt; never log or return raw passwords.
- Session cookies, where used, must be Secure, HttpOnly and SameSite according to the selected flow. Mutating browser requests must have CSRF/origin protection appropriate to the architecture.
- Rotate session identifiers after authentication and privilege changes. Support per-session and account-wide revocation, including offboarding and suspected compromise.
- Set idle and absolute session lifetimes by risk class. High-risk actions re-authenticate rather than relying only on a long-lived session.
- Recovery must verify control of an approved recovery channel, rate-limit attempts, notify the account owner, revoke suspicious sessions and avoid revealing whether an account exists.
- Service identities use separate credentials, narrow scopes, rotation and revocation. No service identity may impersonate a human without a recorded delegated workflow.
- Do not assume email verification, MFA, device trust, IP intelligence or identity verification exists in the current product. Phase Ten must inspect actual implementation and classify each capability as implemented, partial, absent or unknown.

## 3. Authorization architecture

Use deny-by-default RBAC with resource attributes (ABAC) and explicit scope. Each authorization decision must consider authenticated principal/session; permission grant and denial including expiry/delegation ceiling; department/function and resource ownership; organization, campaign and task scope; requested action and current resource state; amount/limit where relevant; separation-of-duties constraints; and emergency state.

### 3.1 Permission evaluation sequence

1. Reject unauthenticated or revoked sessions.
2. Resolve the resource from trusted server-side identifiers; never trust a client-supplied owner or organization ID without checking it.
3. Verify tenant and campaign ownership.
4. Resolve active grants, denials, scope, amount limits and expiry.
5. Enforce state transition and workflow preconditions.
6. Enforce maker-checker / independent approval where required.
7. Write an audit event for the decision and outcome; fail closed for sensitive operations if the required audit write cannot be committed.
8. Execute transactionally with idempotency where retries are possible.

### 3.2 Core permission domains

| Domain | Example permissions | Scope constraints |
|---|---|---|
| Identity & staff | staff.invite, staff.suspend, role.grant, role.revoke | Department, grant ceiling, expiry; high-risk changes independently reviewed |
| Task Operations | campaign.draft, campaign.publish, campaign.pause, task.configure, eligibility.configure | Assigned campaign/portfolio; no self-approval of test work; no ledger edit |
| Moderation / Trust & Safety | submission.review, appeal.review, risk.case.read, risk.case.assign, risk.hold.recommend | Assigned cases; sensitive signals purpose-bound; no payout execution |
| Finance & Treasury | withdrawal.review, payout.prepare, payout.approve, payout.dispatch, ledger.adjust.propose, reconciliation.close | Amount ceilings, dual control, no task-evidence approval; initiator cannot approve own action |
| Support | ticket.read, ticket.reply, account.recovery.initiate | Case-linked, minimum necessary context; no balance or moderation mutation |
| Client Success | client.read, campaign.brief.manage, client.support | Organization/campaign scope; pseudonymous submission/evidence for client-reviewed campaigns, with no direct identifiers or payout/contact details |
| Engineering / Security | deployment.prepare, secret.rotate, audit.security.read, incident.contain | Environment scope, change approval, no routine earnings or payout authority |
| Owner governance | permission.template.manage, emergency.control.activate, policy.approve | High-assurance authentication and immutable attribution |

Exact role templates and ceilings remain aligned with the Admin Architecture and Implementation Plan and Phase Five. Do not create a competing job-title hierarchy.

### 3.3 Separation of duties

- A person must not initiate and approve the same high-risk payout, refund, ledger adjustment, permission escalation or production release.
- Task Operations cannot approve its own test submissions or modify member balances.
- Moderation/Trust & Safety cannot execute payouts or edit ledger entries.
- Finance cannot approve task evidence or silently change reward rules.
- Support is read-only for balances and transaction history; it routes corrections to Finance.
- Engineers cannot approve their own production change where independent review is required.
- Break-glass access is time-limited, narrowly scoped and reviewed after use.

## 4. Data classification and handling

| Class | Examples | Minimum handling |
|---|---|---|
| Public | Published task summaries, public policies, campaign descriptions | Integrity controls; no confidential fields |
| Member-private | Profile, contact details, task assignment, evidence, messages | Owner-scoped access; encryption in transit/at rest; retention schedule |
| Client-confidential | Organization details, briefs, invoices, campaign reports | Organization tenant isolation; scoped exports; no cross-client access |
| Staff-only | Internal notes, queue assignments, SOP records | Department/role scope; audit sensitive reads and exports |
| Financial | Ledger, balances, payout destinations, payment references | Restricted Finance access; encryption; immutable history; redaction in logs |
| Risk-sensitive | Investigation cases, signals, evidence references, appeal decisions | Restricted Trust & Safety access; case-based access and access logging |
| Secrets | Password hashes, session tokens, API keys, signing keys, provider credentials | Protected runtime/secret store; never log/export |
| Audit | Security events, approvals, access records, change history | Append-only, integrity-protected, restricted read access and retention |

### 4.1 Collection and privacy controls

- Collect only fields required for a stated product or security purpose. Record purpose, lawful basis, owner, recipients, retention and deletion/anonymization rule before adding a new data field or signal.
- Do not implement covert fingerprinting, keystroke capture, contact-list access, biometric inference, unrelated browsing/GPS surveillance, or opaque data-broker scoring.
- IP/device/payment-destination similarity, if actually collected lawfully, is a limited risk signal and never proof of abuse.
- Encrypt transport and sensitive stored data using selected platform controls. Separate encryption keys from encrypted data and define rotation/revocation.
- Restrict exports by purpose, scope, volume and expiry. Record requester, approver, filters, fields, destination and completion.
- Define retention separately for operational records, evidence, financial records, security logs and investigation cases. Do not invent a universal retention period; obtain Ugandan counsel/accountant advice and document statutory/contractual obligations.
- Support data-subject access/correction/deletion workflows subject to legal retention and third-party rights. Preserve immutable financial/audit obligations through controlled anonymization or linked correction where legally appropriate.
- Establish processor inventory, data-location map, cross-border transfer assessment and breach-notification workflow with qualified Ugandan counsel / PDPO review before launch.

## 5. Audit event architecture

The audit log is a security/accountability record, not the accounting ledger and not a general application debug log.

### 5.1 Event envelope

Required fields: unique event ID; UTC timestamp from trusted server clock; actor type/ID/role snapshot; action; resource type/ID; tenant/organization and campaign scope where relevant; reason code and short human-readable reason for privileged or consequential actions; request/correlation ID and originating service; outcome (allowed, denied, succeeded, failed, partially completed); redacted before/after summaries; approval chain and linked request/decision identifiers; privacy-minimized session reference; and integrity metadata such as sequence, hash/checkpoint or storage-native immutability evidence.

Do not place passwords, tokens, secret values, full bank/mobile-money destinations, full identity documents, raw private evidence or unnecessary free-text personal data in the event payload.

### 5.2 Event catalogue

At minimum record:
- Authentication success/failure, MFA enrollment/challenge/recovery, session creation/revocation.
- Permission grants/denials, role changes, staff invitation/offboarding and break-glass use.
- Cross-tenant authorization denials and repeated access failures.
- Member/client record exports, bulk downloads and sensitive evidence reads.
- Campaign creation, publication, configuration changes, pause/resume and cancellation.
- Task eligibility/claim-limit/expiry changes and privileged overrides.
- Moderation, appeals, risk-case access/assignment/decision and restrictions.
- Funding verification, ledger posting/reversal, withdrawal request/approval/dispatch/result, refund and reconciliation close.
- Provider webhook verification failures, replay/idempotency conflicts and callback state changes.
- Secret rotation, configuration change, deployment approval, migration and rollback.
- Emergency control activation/deactivation and post-incident review.
- Audit write failures, backup/restore operations and retention/deletion jobs.

### 5.3 Integrity, availability and access

- Use append-only write semantics for ordinary application roles. Corrections are additional linked events.
- Store audit events separately from financial ledger entries. A financial transaction references related audit event IDs and vice versa where appropriate.
- Restrict audit reads to approved security, compliance and Owner roles; log searches, exports and administrative access to the audit system itself.
- Alert on audit write failure, sequence gaps, unexpected volume drops, integrity-check failure and privileged access anomalies.
- For high-risk state changes, commit the state transition and required audit event atomically or use a durable transactional outbox with a fail-closed policy. Never silently continue a sensitive action with no durable audit record.
- Define retention and archival with legal review; protect backups and test retrieval.

## 6. Emergency control matrix

Controls must be independent and scoped. A single global switch is insufficient.

| Control | Stops | Must preserve | Activation / resumption |
|---|---|---|---|
| New claims pause | New task claims/reservations | Existing claims, submitted work, earned rewards | Authorized Operations / incident authority; resume after capacity/integrity check |
| Campaign publication pause | New campaign publication | Existing campaign terms and valid work | Operations lead / Owner escalation |
| Withdrawal request pause | New withdrawal requests | Existing requests, balances and member visibility | Finance lead / Owner; communicate reason and review time |
| Queued payout dispatch pause | Dispatches not yet accepted by provider | Provider-accepted payments and reconciliation | Finance + independent approval; verify provider state before resume |
| External integration pause | Selected partner/webhook/API traffic | Durable inbound events and accepted transactions | Engineering/Security with service owner; replay safely after verification |
| Scoped account/session containment | Selected account sessions or access | Evidence, account data and valid obligations | Security/Trust & Safety; notify and provide appeal/recovery path as appropriate |
| Global operational pause | Selected critical write paths | Historical records, accepted payments, submitted work and member liabilities | Owner / incident commander; documented recovery checklist |

Every activation requires authenticated actor, step-up auth where feasible, control scope, reason, incident/ticket reference, timestamp, expected review time, notification/alert, audit event and confirmation. Every resume requires named approver, verification checks, unresolved-work review and audit event. Do not reverse an external provider-accepted payment or silently cancel a valid task/reward as a side effect of pausing.

## 7. Reliability, backup and recovery

### 7.1 Recovery objectives

Phase Ten must propose service-specific RPO/RTO values based on cost, platform capability and business impact; Owner must approve them. This phase does not invent targets.

| Service/data | Recovery priority | Required recovery proof |
|---|---|---|
| Identity and authorization | Critical | Restore users/roles safely; revoke sessions if integrity uncertain |
| Financial ledger and withdrawal state | Critical | Reconcile totals and provider outcomes before reopening financial actions |
| Accepted tasks, submissions and evidence | Critical | Restore ownership, deadlines, evidence references and member obligations |
| Client campaigns and funding state | Critical | Reconcile funded/reserved/committed capacity and client-visible state |
| Audit events | Critical | Verify continuity/integrity; identify any unrecoverable gap |
| Notifications and derived dashboards | High | Rebuild from source records; avoid duplicate notifications |
| Static assets and noncritical analytics | Normal | Re-deploy/recompute from versioned source |

### 7.2 Backup requirements

- Document backup owner, scope, frequency, encryption, key management, storage isolation, retention, monitoring and restore authority for each datastore and object store.
- Back up database, uploaded evidence/files, configuration metadata and required key material under separate access controls. Secrets must be re-provisioned securely, not copied into general backups.
- Use consistent snapshots or database-native backup methods; do not copy only a live database file while omitting transaction logs/WAL.
- Maintain a protected copy isolated from routine production credentials and deletion privileges.
- Record backup completion, size/checksum, source revision/schema version, timestamp and failure status without exposing private data.
- A backup is not proven until a restore rehearsal verifies data integrity, access boundaries and application compatibility.
- Before destructive migrations: verified backup, restore test, record-category retention assessment, reconciliation baseline, rollback plan and explicit Owner approval naming environment and affected records.

### 7.3 Jobs, retries and external events

- Use durable job records/leases with bounded retries, backoff, dead-letter/failed state and operator replay controls.
- Use idempotency keys for claims, reward posting, withdrawal reservation, provider dispatch, refunds and webhook processing.
- Verify provider webhook signatures over exact raw request bytes; validate timestamp/replay window, event identity and expected account/resource. Reject unsigned, invalid, stale or duplicate events safely.
- Persist webhook receipt before asynchronous processing. Acknowledge only according to provider contract and durable acceptance semantics.
- Use a transactional outbox for state changes that must publish notifications/events; consumers must be idempotent.
- Treat payment timeout as unknown, not failed or paid. Query/reconcile provider state before retrying dispatch. Never issue a second payment solely because the first response timed out.
- Separate provider-accepted, settled, failed, reversed and unknown states. Preserve provider reference securely and expose only appropriately masked values.
- Monitor queue age, lease expiry, retry count, dead-letter volume, callback verification failures, reconciliation breaks and delayed notifications.

### 7.4 Incident response

1. Detect and declare; assign incident commander and severity.
2. Contain with the narrowest safe pause/revocation; preserve logs and evidence.
3. Assess affected principals, data, campaigns, financial records and provider transactions.
4. Eradicate cause and rotate/revoke compromised credentials.
5. Recover from verified source/backup; reconcile ledger, tasks and provider state.
6. Validate tenant isolation, authorization, audit continuity and user journeys.
7. Communicate to affected parties and authorities within legally required timelines, after counsel/privacy review.
8. Complete post-incident review, corrective actions, owners and due dates.

Maintain contact/escalation roster, evidence handling procedure, incident timeline, decision log, user communications templates and regulator/provider notification checklist. Specific statutory notification timing and threshold must be confirmed by Ugandan counsel / PDPO.

## 8. Secure development and supply chain

- Protect main with reviewed pull requests, required checks, restricted direct pushes, no force-push and documented emergency exceptions.
- Require an independent reviewer for security-sensitive changes; require Owner approval for production deployment, data migration and destructive actions.
- CI must run unit/integration tests, lint/type checks where applicable, dependency vulnerability scanning, secret scanning and static analysis appropriate to the selected stack.
- Pin dependencies/lockfiles, review update provenance and remove unused packages. Generate an SBOM if supported by selected tooling.
- Separate development, test, staging and production credentials/data. Synthetic fixtures only in CI; never point automated tests at live private data.
- Use short-lived CI credentials and environment-scoped secrets. Never print secrets in build logs or include them in artifacts.
- Sign or attest release artifacts where supported; record source commit, workflow, reviewer and deployment target.
- Deployment requires approved change record, tested artifact, migration plan, backup/restore evidence, rollback trigger and named operator.
- Keep production deployment out of Phase Nine; Phase Eleven owns consolidated release and requires explicit Owner approval.

## 9. Security verification catalogue

These are proposed tests, not tests executed by this specification.

| ID | Scenario | Expected result |
|---|---|---|
| SEC-001 | Member changes another member ID in profile/task API | Denied; no data leakage; denial logged |
| SEC-002 | Client requests another organization or campaign ID | Denied at server/data boundary |
| SEC-003 | Client queries member identity, payout or private evidence fields | Fields unavailable; access denied and monitored |
| SEC-004 | Staff member calls endpoint outside department scope | Denied |
| SEC-005 | Expired/revoked staff grant is reused | Denied immediately |
| SEC-006 | UI hides action but direct API call is attempted | Server rejects without permission |
| SEC-007 | User changes organization/campaign ID in request body | Server resolves and verifies ownership independently |
| SEC-008 | Staff elevates own permission or grants above ceiling | Denied; high-risk attempt logged |
| SEC-009 | Same person initiates and approves sensitive payout | Second action blocked |
| SEC-010 | CSRF/cross-origin mutation attempted | Rejected under approved origin/CSRF policy |
| SEC-011 | Session fixation/replay after password reset | Old session invalidated |
| SEC-012 | Rate-limited authentication/recovery brute force | Throttled; safe user response; alert threshold |
| SEC-013 | Invalid/unsigned webhook or stale replay | Rejected; no financial/task state mutation |
| SEC-014 | Duplicate webhook delivered | One logical state transition |
| SEC-015 | Provider timeout followed by retry | State remains unknown until reconciliation; no duplicate dispatch |
| SEC-016 | Concurrent claim requests exceed capacity | Atomic reservation; no oversell |
| SEC-017 | Duplicate reward posting on retry | One ledger credit |
| SEC-018 | Audit storage unavailable during privileged change | Sensitive change fails closed or durable outbox guarantees audit |
| SEC-019 | Attempt to edit/delete audit event via ordinary role | Denied; integrity alert |
| SEC-020 | Export exceeds scope/volume or missing approval | Denied; export attempt logged |
| SEC-021 | Secret accidentally included in application log | Automated scan/test catches; log redaction verified |
| SEC-022 | Backup restore with inconsistent DB/files | Restore rejected or flagged; no unsafe reopening |
| SEC-023 | Migration fails halfway | Rollback/recovery preserves data and reconciles state |
| SEC-024 | Emergency claims pause activated | New claims stop; existing work/rewards unchanged |
| SEC-025 | Payout dispatch pause while provider has accepted payment | Accepted payment continues reconciliation; no duplicate retry |
| SEC-026 | Break-glass grant expires | Privilege revoked; use reviewed and logged |
| SEC-027 | Cross-tenant search/export through filters or pagination | No cross-tenant records or counts leak |
| SEC-028 | Audit export/read by unauthorized staff | Denied and itself audited |
| SEC-029 | Background job lease expires and another worker retries | Idempotent outcome; no duplicate payment/notification |
| SEC-030 | Data deletion request intersects legal financial retention | Routed for review; lawful retention preserved; response documented |
| SEC-031 | Risk flag raised from shared IP/device signal only | No automatic ban, accusation or reward confiscation |
| SEC-032 | Member standing field inspected/used by risk engine | Remains 100; never used as risk score |
| SEC-033 | Staff accesses a risk case outside assignment | Denied; sensitive access logged |
| SEC-034 | Client report export includes individual payout fields | Schema/query policy prevents inclusion |
| SEC-035 | Emergency global pause resumes without checks | Resume denied until approvals and reconciliation checks complete |

## 10. Monitoring and security operations

Define alert ownership, severity, thresholds and response windows during implementation. Monitor authentication/MFA/recovery spikes; cross-tenant and privilege escalation attempts; unusual staff reads/exports and break-glass activity; audit write failures/integrity gaps; webhook signature failures/replay conflicts/queue age; payment unknown/failed/reversed states and reconciliation breaks; backup failures/restore-test age/storage health; emergency-control activations and failed resume checks; security patch age, dependency alerts and deployment policy exceptions.

Do not set numerical alert thresholds without baseline data and operational staffing. Review thresholds after synthetic load tests and real, lawfully collected operational telemetry.

## 11. Cross-phase contracts and unresolved decisions

### Phase Five — staff and operations
Consume the Phase Five role catalogue, department boundaries, delegation ceilings and escalation procedures. Phase Nine defines enforcement requirements; it must not invent a competing job-title hierarchy. Confirm exact permission identifiers and approver limits with the Phase Five owner.

### Phase Six — finance
Consume the Phase Six financial state model and maker-checker rules. Security audit references link to ledger/withdrawal records without copying sensitive financial details into logs. Payment-unknown handling, idempotency and dispatch pause must align with Finance workflow. Phase Six is active; this specification records interfaces and awaits its final approval/reconciliation.

### Phase Seven — client portal
Enforce organization and campaign scope on every query, mutation, export and background job. Standard financial/reporting views expose aggregate participant spend and never direct member identity or individual payout data. For expressly client-reviewed campaigns, expose only pseudonymous submission/evidence necessary for the rubric; exclude contact details, payout data, risk signals and internal notes. Phase Seven specification is marked complete; implementation remains deferred.

### Phase Eight — Trust & Safety
Use case-scoped access, evidence integrity, human review, appeal and proportionality requirements. Risk signals are not proof; no automatic permanent ban or punitive standing score. Phase Eight is active; align exact case schema, evidence references, retention and hold authority with its final handover.

### Phase Ten — technical discovery
Select actual implementation mechanisms only after inspecting the current repository and local environment. The architecture decision record must map each requirement to a chosen control, implementation owner, test and operational evidence. Reassess costs, region availability, data residency, vendor lock-in, skills and restore capability.

### Owner / adviser decisions

1. Approve staff MFA and step-up policy, recovery methods and session lifetime classes.
2. Approve high-risk action list, amount ceilings and independent approver requirements.
3. Confirm legal basis, data-controller/processor roles, PDPO registration, cross-border transfer and retention schedules with qualified Ugandan counsel.
4. Approve data classification owners and sensitive export policy.
5. Approve service-specific RPO/RTO after Phase Ten provider and cost comparison.
6. Approve backup retention, isolated storage and restore-test cadence.
7. Name incident commander, security contact, Finance escalation and legal/privacy contact.
8. Approve emergency-control authority and notification expectations.
9. Approve CI branch protections and release sign-off policy.
10. Confirm whether existing email/MFA/security capabilities are available or require future service selection; no provider is assumed.

## 12. Phase Nine acceptance checklist and status

- [x] Logical trust boundaries and principal categories defined.
- [x] Authentication/session requirements and service identity constraints specified.
- [x] Deny-by-default RBAC/ABAC authorization and server-side enforcement sequence specified.
- [x] Permission domains and separation-of-duties interfaces defined.
- [x] Data classification and privacy handling requirements defined.
- [x] Audit event envelope, catalogue, integrity and access requirements defined.
- [x] Scoped emergency control matrix and preservation invariants defined.
- [x] Backup, restore, retry, webhook, payment uncertainty and incident runbooks specified.
- [x] Secure development / supply-chain requirements specified.
- [x] Security verification catalogue prepared (proposed, not executed).
- [ ] Phase Five–Eight interface review and conflict reconciliation signed off by their phase owners/coordinator.
- [ ] Owner decisions recorded for security policy, emergency authority, recovery objectives and incident roster.
- [ ] Ugandan advocate / PDPO review completed for privacy, retention, transfer and breach processes.
- [ ] Phase Ten maps these logical controls to selected technologies and a verified local implementation baseline.
- [ ] Security tests executed against selected architecture and evidence recorded.

**Current status:** Specification drafted; Phase Nine remains IN PROGRESS. No security controls are represented as implemented solely because they appear here.

## 13. Verification limits and handover

- This deliverable is a design artifact. No application code, schema, credentials, database, live member/client/financial records, provider integration, paid service, hosting configuration, domain or production deployment was changed.
- No automated application, penetration, browser, restore or load tests were run. The 35 scenarios above are proposed acceptance tests only.
- No claim is made that current Catalyst, Neon, Railway preview or legacy SQLite environments implement these requirements. Phase Ten must inspect actual source and environments before architecture decisions.
- The Phase Nine design does not authorize production security changes, secret rotation, live audit backfill, migration or emergency-control operation.
- Next: reconcile with Phase Five through Eight owners; obtain Owner and legal/privacy decisions; carry architecture requirements into Phase Ten technical discovery and map every control to implementation and verification evidence.

## Owner decision alignment — 17 December 2026 (O-11, O-12, O-16, O-20)

- Enforce tenant/campaign isolation server-side for unlimited client seats, separate logins, customizable grants, persistent history and permission-aware PDF/CSV exports. Seven-day invites are single-use, scoped, revocable, expiring and audited. Client 2FA is optional; baseline authentication/session protections remain mandatory.
- Client review exposes only pseudonymous submission/evidence needed for rubric assessment; never direct worker identifiers, contact or payout details. Staff/service identities follow least privilege and separation of duties.
- Treat Neon PostgreSQL in Frankfurt as provisional project context only. Inventory app host, DB, object/file storage, email, logs, monitoring, backups, replicas, subprocessors and onward transfers; record region, data classes, contracts and lawful transfer basis. Owner infrastructure preference is not data-subject consent.
- Define retention/deletion by data class, preserving legally required financial/audit records and obligations while supporting lawful minimization/anonymization, requests, backup expiry and legal holds.
- Staff authorization includes deny-by-default scope, maker-checker, independent approval, delegation ceilings, emergency pause/resume and append-only audit. Emergency actions need reason, alert and post-event review; cannot reverse accepted provider payments or erase liabilities.
- Proposed support/privacy/complaints mailboxes must be created and tested before publication; audit access and case routing.

Update threat model, authz matrix, invite/session/export tests, data-location and retention matrix, audit catalogue and emergency-control tests. PDPO/cross-border legal gates remain open.
