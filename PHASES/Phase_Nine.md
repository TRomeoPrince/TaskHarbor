This File is under use
Claimed by: ChatGPT GPT-6 (TaskHarbor parallel execution session) | Claimed at: 2026-12-11T05:42:41Z
# Phase Nine — Security Architecture, Audit Logs, Emergency Controls and Reliability

## Purpose
Specify the security and operational architecture for a rebuild that may use a new stack, new hosting and a redesigned database. This phase defines system-wide controls before the technical rebuild phase.

## Milestones

### 1 — Trust boundaries and identity
Define separate member, client, staff and service identities. Specify authentication, MFA/step-up, session isolation, recovery, session revocation, service identities and least privilege.

### 2 — Authorization architecture
Specify deny-by-default RBAC/ABAC, resource scope, tenant isolation, campaign boundaries, limits, expiry, delegation ceilings and server-side authorization. UI hiding is never a security control.

### 3 — Data classification and privacy
Classify public, member-private, client-confidential, staff-only, financial, risk-sensitive, secrets and audit data. Define collection, purpose, encryption, access, retention, deletion/anonymization, export and breach handling.

### 4 — Audit event architecture
Define append-only audit events with actor, role, action, resource, timestamp, reason, before/after summary, request ID, approval chain and outcome. Redact secrets. Protect audit access and detect missing/failed audit writes. Financial ledger and audit log remain separate systems.

### 5 — Emergency controls
Define independent switches for new claims, campaign publishing, withdrawal requests, queued-not-dispatched payout dispatch, external integrations and global operational pause. Specify activation authority, confirmation, reason, alerting, status visibility, resume checks and post-incident review. Do not reverse provider-accepted payments or erase member obligations.

### 6 — Reliability and recovery
Define backups, recovery objectives, restore tests, database migrations, background job leases/retries, transactional outbox, webhook idempotency, payment uncertainty, monitoring, alerting, incident response, status communications and rollback.

### 7 — Secure development and supply chain
Define secret management, dependency updates, code review, branch protections, CI, SAST/dependency checks, artifact provenance, deployment approvals and environment separation.

### 8 — Security verification
Create threat models and test cases for auth bypass, cross-tenant data access, privilege escalation, CSRF, XSS, injection, file upload, session theft, webhook spoofing, replay, race conditions, duplicate payment, audit tampering and emergency control misuse.

## Deliverables
Security architecture; data classification matrix; identity/session design; permission enforcement standard; audit schema and event catalogue; emergency-control matrix; backup/restore and incident runbooks; security test plan; privacy threat assessment.

## Acceptance criteria
All trust boundaries are explicit; every sensitive action is authorized and audited; cross-client/member isolation is enforceable; emergency controls preserve existing obligations and accepted external payments; restore and incident processes are testable.

## Development instruction
This is the security architecture specification. Coordinate with Phase Five staff permissions, Phase Six finance, Phase Seven client isolation and Phase Eight investigations.


## Execution record — 11 December 2026

**Status: IN PROGRESS — logical security architecture and resilience specification drafted; cross-phase, Owner, legal and technical verification gates remain.**

### Claim and parallel authorization
- Phase Nine was the earliest unclaimed phase after rechecking the live queue. Phase Six and Phase Eight remain actively owned by separate sessions; Phase Nine proceeds under the Owner's explicit parallel-execution authorization.
- Phase Nine's coordination dependencies are represented as interfaces, not treated as signed-off inputs. Phase Five–Eight owner review remains open, particularly the active Phase Six financial workflow and Phase Eight case/evidence controls.

### Work completed
- Read the phase queue, universal execution prompt, complete Phase Nine brief, repository instructions, cloud handoff, policy material, admin architecture plan, master TODO, project blueprint and current Phase Six/Eight status.
- Created the logical security architecture and resilience specification at PHASES/DELIVERABLES/SECURITY_ARCHITECTURE_AUDIT_AND_RESILIENCE_SPEC.md.
- Defined trust boundaries, identity/session requirements, deny-by-default RBAC/ABAC, permission domains, separation of duties, data classification, privacy controls, audit event schema/catalogue, emergency controls, backup/restore, idempotent jobs/webhooks, payment uncertainty, incident response, secure development, 35 proposed security tests and cross-phase contracts.
- Preserved client aggregate-only reporting, member standing 100, earned obligations, Finance/Operations/Trust & Safety boundaries, and no automatic punitive action from risk signals.

### Verification limits and remaining work
- Documentation/specification only. No application code, schema, credentials, database, live member/client/financial records, provider integration, paid service, hosting configuration, domain or production deployment was changed.
- No automated application, penetration, browser, restore or load tests were run. The 35 security scenarios are proposed acceptance tests, not executed tests.
- Phase Five–Eight interface review, Owner security decisions, Ugandan advocate/PDPO review, Phase Ten technology mapping and implementation-level security tests remain open.
- Phase Nine is not complete. Keep the ownership marker until the Owner/phase coordinator clears it after review.

## Owner decision incorporation — 17 December 2026

This supplement incorporates security interfaces from O-11, O-12, O-16 and O-20. The ownership marker and prior in-progress record remain.

- Enforce client tenant/campaign boundaries server-side for unlimited seats, separate logins, customizable permission grants, persistent history and permission-aware PDF/CSV exports. Seven-day invitations are single-use, scoped, revocable, expiring and auditable. Support optional client 2FA without weakening baseline authentication/session controls.
- Client views remain pseudonymous: submissions/evidence needed for client review may be visible, but worker direct identifiers, contact details and payout data remain excluded. Apply least privilege to staff/service identities.
- Data location is provisional: Neon PostgreSQL in Frankfurt is the identified project, not proof of live app connection or all data locations. Inventory app host, database, file/object storage, email, logs, monitoring, backups, replicas, processors and onward transfers. Record lawful transfer basis and processor agreements; Owner infrastructure preference is not data-subject consent.
- Define retention/deletion by data class, including financial/audit preservation, account requests, backups, evidence and legal holds. No blanket deletion of financial obligations or immutable audit evidence; document lawful minimization/anonymization.
- Enforce deny-by-default staff authorization, maker-checker, independent approval, delegation ceilings, emergency pause/resume and append-only audit. Emergency actions require reason, alerting and post-incident review; must not reverse accepted external payments or erase liabilities.
- Create/test support, privacy and complaints mailboxes before publishing. Audit mailbox access and case routing; none is represented as verified.

**Acceptance evidence:** update security deliverable trust boundaries, authorization matrix, invitation/session/export controls, data classification/location/retention map, audit catalogue, emergency matrix and tests. Cross-border legality and PDPO status remain release gates.
