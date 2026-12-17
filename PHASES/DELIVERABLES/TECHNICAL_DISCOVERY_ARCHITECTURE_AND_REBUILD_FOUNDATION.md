<!-- This File is under use -->
# TaskHarbor Technical Discovery, Architecture Decisions and Rebuild Foundation

**Phase:** Ten — Technical Discovery, Architecture Selection and Rebuild Foundation  
**Status:** Discovery and target blueprint prepared; local-runtime verification and Owner/cross-phase gates remain open  
**Prepared:** 11 December 2026  
**Evidence baseline:** GitHub main at claim commit 96cc5990f5939630778ea895bc1c7872746d70e3  
**Scope:** Architecture and development foundation only. No live database, user data, payment, provider, domain, DNS, paid resource or production deployment is changed.

## 1. Executive decision

TaskHarbor should evolve from the local MVP into a **modular monolith** with a server-owned API, PostgreSQL system of record, private object storage for evidence, and durable database-backed asynchronous processing. Keep one deployable application initially; split workers or services only when measured workload or reliability requires it.

| Layer | Recommendation | Rationale |
|---|---|---|
| Runtime | Node.js 24 LTS, ESM JavaScript initially | Matches current code and team familiarity |
| Application | Modular monolith with explicit domain modules | Strong boundaries without distributed-system overhead |
| HTTP/API | Server-side Node application, versioned JSON API | Evolves existing server-owned model |
| Web UI | Retain accessible HTML/CSS/JS initially | Avoid unnecessary framework rewrite |
| Database | Managed PostgreSQL; existing TaskHarbor Neon PostgreSQL project in Frankfurt is the provisional current arrangement; live-app connection and production approval remain unverified | Transactions, constraints, concurrency, migrations and reporting |
| Evidence/files | Private S3-compatible object storage; R2 is a candidate | Keep binary evidence out of relational rows |
| Jobs/events | Transactional outbox and PostgreSQL-backed leases initially | Durable retries/idempotency without premature broker |
| Identity | Opaque server-side sessions and scoped permissions | Enforce Phase Five/Nine security model |
| Observability | Structured redacted logs, metrics, health checks and append-only audit | Operational traceability |
| CI | GitHub Actions with Node 24, syntax checks and tests | Reproducible validation |
| Hosting | Conditional shortlist: Catalyst AppSail, Railway and Render | Validate cost, region, recovery and legal terms before approval |

This is a target architecture, not a statement that the existing MVP already implements it. PostgreSQL, object storage, staff permissions, audit, queues, MFA, monitoring and production hosting are not present in the inspected source snapshot.

## 2. Source inventory and evidence

### 2.1 Repository snapshot

The GitHub tree contains the application at the repository root. The tracked application is a Node.js 24 ESM project with no runtime npm dependencies.

| Area | Inspected files | Observed responsibility |
|---|---|---|
| Runtime/config | package.json, config.js, .env.example, .gitignore | Node runtime, ESM, local env loading |
| HTTP/auth | server.js, auth.js, profile.js | Built-in HTTP server, salted scrypt, cookie sessions, origin checks |
| Persistence | schema.sql, store.js | Built-in node:sqlite, WAL, foreign keys, transactions, claims and ledger |
| Task domain | features.js, workflow.js, quick-task.js | Task creation/import, private fields/images, staged steps, submission/review/correction |
| Member/referral | community.js, profile.js | Profile, referral links/awards and masked payout feed |
| Currency | exchange.js | External exchange-rate fetch, cache and retry scheduling |
| Provider boundary | providers.js | Interface stub only; no connected provider |
| UI | public/ | Plain HTML/CSS/JavaScript |
| Tests | test/*.test.js | Node test runner, unit/integration/browser-like tests |
| Offline tool | desktop-builder/, templates/ | Task JSON builder and template assets |
| Documentation | README.md, UPDATES.md, BACKLOG.md, handoff and phase docs | Setup, current workflow and historical decisions |

No .github/workflows CI workflow or package lockfile is present in the inspected tree. The current package declares no external dependencies, so a lockfile is not necessary for the present test-only setup. If dependencies are introduced, commit a lockfile and use deterministic installation.

### 2.2 Source-of-truth correction

- Current tracked source is at repository root: server.js, schema.sql, public/, test/ and related modules.
- README.md tells developers to enter microtasks/, which does not exist in the tracked tree.
- CODEX_CLOUD_HANDOFF.md explains the application was migrated from a local microtasks folder into the Git repository root.
- SOURCE_MANIFEST.json retains the historical source label and byte counts that differ from current tree metadata for at least some files. Regenerate it from the authoritative local checkout before treating it as a current integrity manifest.
- The GitHub connector exposes repository files, but this execution environment cannot clone GitHub or access the Owner's local filesystem. Uncommitted local changes, local branches, ignored files, the actual local .env and the live SQLite database have therefore not been inspected. This is a verified access limitation, not an assumption that those items are absent.

### 2.3 Capability reuse/replace matrix

| Capability | Current evidence | Disposition |
|---|---|---|
| Member registration/login | Worker/admin roles, scrypt hashes, opaque sessions | Redesign for member/client/staff/service identities, verification, recovery and staff MFA |
| Session management | SQLite sessions, 24-hour expiry, logout and password-change revocation | Reuse concept; add rotation, CSRF, step-up and session inventory |
| Profile/referrals | Profiles, referral codes and referral ledger logic | Reuse selectively after policy/privacy review |
| Tasks/campaigns | Tasks table and import; no full client funding model | Redesign around organization, campaign, versioned work unit and funded capacity |
| Claims | Conditional SQLite update, one active task, 30-minute lease | Preserve invariants; move to atomic PostgreSQL reservation with Operations-configured rules |
| Submissions/evidence | One submission per task, steps, images in SQLite, history | Redesign with private object storage, metadata, retention and case references |
| Reviews/corrections/appeals | Admin review, correction/resubmit and hold workflow | Redesign with department permissions, independent review, appeals and audit |
| Wallet/ledger | Signed integer USD-cent entries, unique earning/refund indexes, held/pending buckets | Preserve historical meaning; replace target schema with approved immutable ledger/subledgers |
| Withdrawals | Quotes and reservation; manual admin payout record | Redesign with Finance maker-checker, durable dispatch and provider reconciliation |
| Providers | TaskProvider interface only | Unknown/not integrated; adapter requires contract and sandbox evidence |
| Notifications | Authenticated SSE change events and state refetch | Reuse concept; add durable outbox and multi-instance fanout |
| Support | Task-specific messages only | New ticket/case domain |
| Staff/admin | Single admin role | Replace with Phase Five permission catalogue and Phase Nine enforcement |
| Client portal/reports | Not present in current UI/API | New domain; organization isolation and aggregate-only participant spend |
| Audit | Task evidence history only | New append-only system audit, separate from financial ledger |
| Trust/risk | No full case/investigation service | New case domain; human review and appeal, no automatic punishment |
| Deployment | Loopback HTTP listener; no production workflow | Decide after hosting, security and legal gates |

### 2.4 Technical risks found in the source snapshot

1. Timers and SSE clients are process-local; multiple replicas would duplicate polling and would not share live connections.
2. SQLite WAL/transactions work for local single-process use but are not the intended multi-instance system of record.
3. Current roles are only worker/admin; no department, tenant scope, grants/denials, delegation ceilings or maker-checker.
4. Evidence history is not a general append-only audit system.
5. New-admin bootstrap currently prints the initial password; replace this before any shared or hosted environment.
6. Origin rejection is conditional on an Origin header being present; production CSRF and cookie policy need explicit design and tests.
7. Authentication rate limiting is process-memory only and not shared across replicas.
8. Claim expiry and currency refresh rely on in-process timers, not a durable job runner.
9. Evidence images are SQLite BLOBs; the target needs private object storage, authorization, content validation, quotas and lifecycle policy.
10. The current ledger is not a full double-entry journal or campaign-funding subledger; no automated payout provider or custody model is evidenced.
11. Client organizations, client roles and aggregate-only reporting are not implemented.
12. Tests exist, but CI is absent and no test run was possible in this execution environment.

These are gaps in the inspected repository snapshot, not evidence of a breach or claims about hosted behavior.

## 3. Architecture decision records

### ADR-001 — Modular monolith, not microservices

Choose one Node application with explicit domain modules. Extract a worker process from the same codebase only when needed. Avoid premature microservices and avoid an unstructured monolith.

Required modules: Identity & Access; Organizations/Tenancy; Clients & Campaigns; Task Operations; Member Work; Reviews & Appeals; Finance & Ledger; Trust & Safety; Support; Notifications; Audit & Security; Reporting; Integrations; Files.

Modules must not directly mutate another domain's tables. Finance owns financial writes; Task Operations owns claim configuration; Trust & Safety owns case decisions; client reporting receives aggregate projections only.

### ADR-002 — Node.js 24 ESM and JavaScript first

Keep Node.js 24 and ESM. Retain JavaScript until code growth or team needs justify TypeScript. If adopted, use strict compiler settings and a reproducible build. Keep dependencies minimal and maintained.

### ADR-003 — PostgreSQL as target system of record

Use PostgreSQL for the rebuild target; Neon is a viable candidate because it is already familiar to the project, but it must be re-evaluated and approved. PostgreSQL supports relational integrity, transactional claims/ledger posting, concurrency, tenant scoping, reporting and migrations. SQLite remains appropriate for isolated local tests and the existing MVP, not the target multi-instance marketplace.

Use reviewed SQL migrations, foreign keys, unique/check constraints, transactions and integer minor units. Row-level security may be defence-in-depth; application authorization remains mandatory.

### ADR-004 — Private object storage for evidence

Use private S3-compatible object storage (Cloudflare R2 is a candidate, not selected). Store ownership, task/case references, MIME, byte size, checksum, retention and upload state in PostgreSQL. Access through short-lived signed URLs or authenticated streaming after server-side authorization. Validate content, enforce quotas and never expose public bucket listing.

### ADR-005 — Transactional outbox before a separate broker

Commit outbox rows in the same transaction as important domain state changes. A worker leases jobs with bounded retries, backoff and dead-letter state. Consumers are idempotent. Add Redis or a managed queue only when measured throughput or scheduling needs justify it.

### ADR-006 — Server-side sessions and explicit authorization

Use opaque, high-entropy server-side sessions in PostgreSQL; Secure, HttpOnly, SameSite cookies; CSRF protection; rotation and revocation. Staff use MFA and step-up for high-risk actions. Resolve permissions on the server from grants, denials, scope, expiry and delegation ceilings. Never trust client-supplied role or tenant claims.

### ADR-007 — Keep current UI technology initially

Retain plain HTML/CSS/JavaScript while domain workflows are implemented. Build accessible page modules around stable API contracts. Introduce a frontend framework only if measured complexity or team capability warrants it.

### ADR-008 — Separate environments

Use local, CI, staging and production environments with distinct credentials and data. CI uses synthetic fixtures only. No production credentials or real personal data in developer/preview environments. Production deployment and cutover remain Phase Eleven / Owner-controlled.

## 4. Hosting and service shortlist

This is a capability comparison, not a purchase recommendation or quote. Pricing and features change; validate the current plan, region, backup retention, support and data-processing terms at procurement time.

| Candidate | Strengths | Risks/checks | Disposition |
|---|---|---|---|
| Zoho Catalyst AppSail | Supports Node 24 managed runtime; integrated platform services; usage-based AppSail pricing | Confirm deployment region, persistent process/SSE behavior, worker model, DB connectivity, backups/exports and service-specific data location | Keep on shortlist; do not assume selected |
| Railway | Regions include Singapore and Amsterdam; volumes, backups and private networking | Confirm plan spend caps, volume backup/restore behavior and privacy/data-processing terms | Strong small-team candidate; Singapore proximity is not a legal-residency conclusion |
| Render | Web services, background workers, persistent disks, managed Postgres, TLS and documented pricing | Confirm service/database region, scaling, disk limitations, restore/PITR tier and total cost | Viable alternative |
| Neon | Managed PostgreSQL and existing project familiarity | Confirm region, pooling, backup/PITR, restore evidence and data-processing terms | Preferred DB candidate subject to approval |
| Cloudflare R2 | S3-compatible object storage and published request/storage pricing | Confirm data-location controls, retention/replication and access policies | Candidate for private evidence storage |

**Conditional recommendation:** keep the application/database/storage separable. Shortlist Railway for Node hosting, Neon for PostgreSQL and R2 for private evidence; retain Catalyst AppSail as a serious alternative because of prior project familiarity. No vendor is approved, no account provisioned, no paid resource activated and no data transferred.

Owner must approve monthly budget, operating region, cross-border processing, RPO/RTO, vendor contracts and the final service combination. Ugandan privacy and cross-border obligations require qualified local review.

## 5. Rebuild blueprint

### 5.1 Context diagram

```mermaid
flowchart LR
  Member[Member] --> Web[TaskHarbor Web App]
  Client[Client users] --> Web
  Staff[Staff users] --> Web
  Owner[Owner] --> Web
  Web --> API[Node.js Modular Monolith API]
  API --> DB[(PostgreSQL)]
  API --> Files[(Private Object Storage)]
  API --> Outbox[(Outbox / Job Tables)]
  Outbox --> Worker[Background Worker]
  Worker --> Providers[Approved External Providers]
  Worker --> Notify[Email / In-app Notifications]
  API --> Audit[(Append-only Audit Events)]
  API --> Reports[Aggregate Reporting Views]
```

### 5.2 Core logical domains

- Identity: principals, credentials, sessions, MFA factors, recovery events, role/permission grants and denials, scoped delegations.
- Tenancy: organizations, memberships, client users, invitations and client role grants.
- Commercial: agreements, campaigns, campaign versions, briefs, pricing, funding receipts, allocations, invoices and closeout.
- Operations: task templates, work units, eligibility, capacity, claim reservations, deadlines and pause state.
- Work: claims, submissions, evidence metadata, correction requests, review decisions, appeals and history.
- Finance: funding subledger, journal/lines, member payable, reward liability, withdrawals, payout batches, dispatch attempts, provider settlements, refunds and reconciliation.
- Trust & Safety: risk signal references, cases, evidence references, reviewer assignments, human decisions, restrictions with expiry, appeals and case audit.
- Support: tickets, messages, assignments, service levels and resolution.
- Platform: notifications, outbox jobs, webhooks, audit events, exports, incidents and configuration changes.

Every client-owned record must carry an organization/campaign scope enforced by server authorization. Member identity and private evidence must never enter client aggregate reports.

### 5.3 Logical API surface

Version application APIs under /api/v1. These are design contracts, not implemented endpoints.

| Domain | Example resources/actions |
|---|---|
| Identity | /auth/register, /auth/login, /auth/logout, /auth/recovery, /sessions, /mfa |
| Member | /me, /me/wallet, /me/tasks, /me/withdrawals |
| Client | /client/organizations, /client/campaigns, /client/reports, /client/invoices, /client/support |
| Operations | /staff/campaigns, /staff/tasks, /staff/claims, /staff/queues |
| Work | /tasks/{id}/claim, /tasks/{id}/submissions, /submissions/{id}/corrections, /submissions/{id}/appeals |
| Finance | /finance/funding, /finance/ledger, /finance/withdrawals, /finance/payout-batches, /finance/reconciliation |
| Trust & Safety | /trust/cases, /trust/cases/{id}/decisions, /trust/appeals |
| Security | /staff/audit-events, /staff/emergency-controls, /health/live, /health/ready |

Sensitive actions require server-side permission checks, scoped resource resolution, input validation, idempotency where retried and durable audit. Client APIs must not expose member identities, individual payouts, private evidence or internal case notes.

### 5.4 Event/job model

Each durable event has stable ID, type, schema version, aggregate ID, tenant scope where applicable, timestamps, actor/service identity, correlation ID and redacted payload. The outbox row is committed in the same transaction as the domain change.

Initial event families: campaign published/paused/closed; claim reserved/expired; submission received/corrected/reviewed; appeal opened/resolved; reward posted/reversed; withdrawal requested/approved/dispatched/settled/failed/unknown; funding receipt verified; provider webhook received/verified/rejected; trust case opened/assigned/decided; audit alert raised; notification queued/delivered/failed.

Worker contract: lease bounded batches; increment attempts; use exponential backoff with jitter; record errors safely; dead-letter after configured retries; make replay explicit and idempotent. Payment timeouts remain unknown until reconciliation. Never automatically retry a possibly accepted payout.

### 5.5 Data and authorization boundaries

- Members see their own profile, work, evidence, earnings and withdrawal state.
- Client users see only their organization/campaign, campaign performance and aggregate participant spend.
- Staff access is permission-, department-, assignment- and scope-limited.
- Finance accesses payout details only within approved workflow.
- Trust & Safety data is case-scoped and separated from routine support/client views.
- Audit readers are separately permissioned; ordinary users cannot edit audit history.
- Service accounts receive narrowly scoped machine permissions, not interactive user privileges.

## 6. Data retention, migration and retirement plan

### 6.1 Current evidence and rule

The public repository does not contain the live SQLite database, backups, .env, real credentials, private evidence or user screenshots. The handoff identifies local data/app.sqlite, WAL/SHM files, backups and .env as private material. None were inspected or changed here.

**No reset, migration, deletion, anonymization or overwriting is authorized by this phase.** Rebuild intent is not deletion consent. Before any transition, the Owner must name the exact environment and record categories, and approve legal-retention review, consistent backup, restore proof, reconciliation baseline and rollback plan.

### 6.2 Record-category decisions

| Category | Default disposition | Required treatment/gate |
|---|---|---|
| Member identity, credentials, sessions | Preserve or controlled transition | Never export plaintext passwords; decide session revocation separately |
| Member standing (100) and profile settings | Preserve | No deduction scoring; retain lawful preferences |
| Accepted claims, active work, submissions, evidence, corrections and appeals | Preserve | Maintain ownership, deadlines, evidence integrity and obligations |
| Approved/held/pending rewards and member balances | Preserve and reconcile | Compare ledger totals and all pending/held/withdrawal states |
| Withdrawals and payment references | Preserve/restrict | Retain for legal/financial period; reconcile provider state before retry |
| Referral awards, fractional carry and historical rates | Preserve | Never recalculate historical awards; new approved policy remains flat USD 0.01 per qualifying approved email task |
| Client organizations, contracts, funding and obligations | Preserve if present | Reconcile settlement, refund and open campaign obligations |
| Generic task templates/assets | Transform/reuse selectively | Remove secrets and real account credentials |
| Private task evidence/files | Preserve/restrict pending review | Export with checksums and access metadata; no public links |
| Audit, security and trust cases | Preserve/restrict | Preserve integrity and chain of custody |
| Demo/test records | Delete only after identification | Prove synthetic origin and obtain Owner approval |
| Logs, exports, temporary files and backups | Classify individually | Review personal/financial content, retention and access |
| Unknown records | Leave untouched | Do not run destructive scripts against unclassified records |

### 6.3 Future migration method (Phase Eleven)

1. Inventory exact source DBs, schema versions, WAL state, file/object locations and all writers.
2. Freeze destructive operations and drain writes only under an approved maintenance plan.
3. Create consistent database-native backups and private-file exports with checksums; encrypt and isolate.
4. Restore to a disposable isolated environment and verify compatibility.
5. Map source records to target tables with explicit transformations and reversible mapping IDs.
6. Dry-run on synthetic or approved copied data; capture counts, sums, orphan counts, duplicate keys and file checksums.
7. Independently reconcile member balances, reward liabilities, withdrawals, funding, accepted work and open appeals.
8. Obtain Owner, legal and accounting approval for exact migration scope and retention.
9. Execute only approved cutover with write freeze, final delta export and signed reconciliation.
10. Keep source read-only through the agreed retention/rollback window; deletion requires separate explicit approval.

No live migration or reset belongs in Phase Ten.

## 7. Local developer foundation and CI

### 7.1 Current local setup

The repository root is the application root. Required runtime: Node.js 24 or newer. Current package has no external npm dependencies.

From a fresh clone:

```sh
git clone https://github.com/TRomeoPrince/TaskHarbor.git
cd TaskHarbor
node --version
npm test
npm start
```

The server binds to loopback by default and initializes a local SQLite database under data/app.sqlite. On a new empty database it creates an admin and currently prints the bootstrap password. This must be replaced before any shared/staging deployment. Never copy private production data into CI or developer checkout.

### 7.2 Environment variables

| Variable | Purpose | Rule |
|---|---|---|
| ADMIN_EMAIL | Local first-admin identifier | Local only |
| ADMIN_PASSWORD | Local bootstrap secret | Unique local value; never shared or logged in hosted environments |
| DB_PATH | SQLite file path | Disposable local/test path unless separately approved |
| PORT | Local HTTP port | Defaults to 3000 |
| PUBLIC_ORIGIN | Trusted origin | Explicit HTTPS origin behind a trusted proxy |
| EXCHANGE_RATE_API_KEY | Optional exchange credential | Server-side secret; never commit or print |
| NO_LISTEN | Test mode | Tests only; do not use in normal runtime |

Keep .env out of Git. .env.example contains a placeholder only.

### 7.3 CI baseline

A GitHub Actions workflow is added in this phase for pushes and pull requests using Node.js 24. It runs JavaScript syntax checks and the existing npm test suite. It uses no production secrets or live data and does not deploy or run migrations against a hosted database. CI status must be checked after the workflow runs; creating the workflow is not proof that tests pass.

### 7.4 Test evidence

Existing tests cover currency precision, private field/image access, ordered steps, review gating, duplicate credit prevention, rate snapshots, quote replay prevention, import rollback, authentication, origin protection, live notifications, profiles, referral policy and workflow invariants.

**Execution status:** local tests were not run because a git clone attempt failed when the container could not resolve github.com. The remote GitHub Actions run completed successfully: run 48725054879, commit b18b5e0c38f6dd915db3008fba539cbc4ddcd8fe; Node 24 setup, JavaScript syntax check and npm test all succeeded. This validates the tracked GitHub snapshot in CI, not the Owner's uncommitted local checkout or live data.

Further release tests: PostgreSQL migrations/constraints, tenant isolation and authorization, campaign solvency and ledger reconciliation, outbox retries/webhook replay, object-storage ACLs, accessibility/browser, concurrency, restore and synthetic end-to-end business journeys.

## 8. Recovery objectives

Do not invent RPO/RTO values. Phase Nine assigns them to Phase Ten provider/cost comparison and Owner approval.

| Service/data | Priority | Recovery proof |
|---|---|---|
| Identity and authorization | Critical | Restore principals/grants safely; revoke sessions if integrity uncertain |
| Financial journal, liabilities and withdrawals | Critical | Reconcile balances and provider outcomes before reopening |
| Accepted work, evidence and appeals | Critical | Verify ownership, deadlines, files and obligations |
| Campaign funding/client contracts | Critical | Reconcile cleared/reserved/committed capacity |
| Audit and trust cases | Critical | Verify continuity, access and integrity |
| Notifications/reports | High | Rebuild without duplicate delivery |
| Static assets/noncritical analytics | Normal | Rebuild from versioned source |

Select RPO/RTO only after modeling vendor capabilities, costs, object storage recovery and staff response capacity. A staging restore rehearsal is required before release.

## 9. Owner/specialist decision register

| ID | Decision | Recommendation/evidence | Owner |
|---|---|---|---|
| T10-01 | Approve modular monolith target | Approve ADR direction, not implementation completion | Owner |
| T10-02 | Select PostgreSQL provider/region | Compare Neon and alternatives, pooling, backups, restore and legal terms | Owner + Engineering |
| T10-03 | Select application host | Compare Catalyst, Railway and Render against actual cost/region needs | Owner |
| T10-04 | Select private object storage | Approve R2 or alternative after data location/retention review | Owner + Privacy |
| T10-05 | Approve budget ceiling | Set monthly cap and alerts before paid activation | Owner |
| T10-06 | Approve RPO/RTO and backup cadence | Set per data class after cost/provider evidence | Owner + Operations |
| T10-07 | Approve data migration scope | Name source, categories, recovery plan and legal retention basis | Owner + Finance + Advocate |
| T10-08 | Resolve source manifest | Regenerate hashes from actual authoritative local checkout | Engineering |
| T10-09 | Approve CI/repository controls | PR checks, secret/dependency scanning and protected main | Owner |
| T10-10 | Approve secret-safe bootstrap | Remove bootstrap password logging before shared deployment | Engineering + Owner |
| T10-11 | Reconcile Phase Six financial interfaces | Confirm ledger/funding/payout states with Phase Six owner | Finance |
| T10-12 | Reconcile Phase Eight/Nine security interfaces | Confirm case/evidence, permissions, audit and retention | Trust & Safety + Security |
| T10-13 | Confirm privacy/cross-border processing | Qualified Ugandan advocate/PDPO review | Advocate / Privacy |

## 10. Phase Ten acceptance checklist

- [x] Accessible Git tree and key source files inventoried.
- [ ] Owner local checkout, branches and uncommitted changes inspected (not accessible here).
- [x] Capability map and reuse/replace/unknown decisions documented.
- [x] Data categories and safe migration/retention plan documented; no destructive action taken.
- [x] Architecture alternatives and target ADRs documented.
- [x] Hosting shortlist and conditional recommendation documented; no paid service activated.
- [x] Rebuild blueprint, domain boundaries, API examples and job/event model documented.
- [x] Current root-level developer setup documented; README setup path corrected.
- [x] CI workflow created for Node 24 syntax and tests.
- [x] CI workflow completed successfully (Node 24 syntax check and npm test; run 48725054879, job 149780425562).
- [ ] Phase Six and Phase Eight/Nine owners sign off interface reconciliation.
- [ ] Owner approves host/database/storage, budget, RPO/RTO and source-of-truth checkout.
- [ ] Source manifest regenerated and validated against local checkout.
- [ ] Fresh clone/run verified on Node 24 in a clean environment.
- [ ] Restore/migration rehearsal evidence completed before any live data transition.

**Status:** Phase Ten remains **IN PROGRESS**, not complete. Architecture and documentation are prepared, but local-environment verification, CI result, cross-phase decisions and Owner approvals remain mandatory acceptance gates.

## 11. Verification limits

- Repository source/docs were inspected through the GitHub connector.
- Direct git clone failed with DNS resolution error for github.com; no local tests were run.
- No staging/production host, database or object store was provisioned; no secrets were read/changed; no live personal or financial data was accessed or changed.
- Hosting capabilities/pricing are based on provider documentation and may change. They do not establish legal data residency or regulatory suitability.
- Phase Six, Eight and Nine remain active; their final interface approvals are outstanding.
- Ugandan advocate/PDPO and accountant decisions remain open. This document is not legal, accounting or regulatory clearance.

## 12. Handover and next phase

Phase Ten next actions: inspect the actual local checkout and regenerate SOURCE_MANIFEST.json; run the CI workflow and record results; reconcile with active Phase Six/Eight/Nine owners; have the Owner approve or revise ADRs, vendor shortlist, budget and recovery objectives; verify a fresh clone/run on Node 24.

**Next phase:** Phase Eleven — Integration, Full QA, Hosting/Rehosting, Migration and Consolidated Release. It is not ready to deploy or migrate until the blocked Phase Ten acceptance items are resolved and the Owner explicitly approves the exact release artifact, host, domain, database, migration and cutover plan.


## 13. External provider references reviewed

Provider capability and pricing statements above were checked against the following official documentation on 11 December 2026. They are procurement research only and do not constitute a vendor selection, contract review or data-residency determination.

- Railway deployment regions: https://docs.railway.com/deployments/regions
- Railway volume backups and limitations: https://docs.railway.com/volumes/backups
- Railway private networking: https://docs.railway.com/networking/private-networking
- Railway plans and resource pricing: https://docs.railway.com/pricing/plans and https://railway.com/pricing
- Zoho Catalyst managed Node.js runtimes: https://docs.catalyst.zoho.com/en/serverless/help/appsail/catalyst-managed-runtimes/key-concepts/
- Zoho Catalyst pricing: https://catalyst.zoho.com/pricing.html
- Render pricing: https://render.com/pricing
- Render persistent disks: https://render.com/docs/disks
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/

## Owner decision alignment — 17 December 2026 (O-12)

The connected Neon project identified for TaskHarbor is PostgreSQL 18 in Frankfurt (aws-eu-central-1), Free plan. This is a provisional infrastructure fact only. It does not prove the live/local application connects to that project, that Frankfurt is the only data location, or that the provider is approved as permanent/production hosting.

Required verification before architecture or release sign-off:
1. Secret-safe inspection of actual local/deployed DATABASE_URL target; never print credentials. Confirm project/branch identity and connection metadata with read-only checks only; do not mutate data or switch connections.
2. Inventory every data location: application host, primary DB, replicas/PITR/backups, object/file storage, email, analytics, logs, monitoring, support systems, processors and onward transfers. Record region/country, data class, processor, DPA/contract and retention.
3. Record the Frankfurt cross-border processing basis and any onward transfer for Ugandan advocate/PDPO review. Owner selection of infrastructure is not blanket data-subject consent or proof of adequate protection.
4. Keep storage, backups, retention, budget, RPO/RTO and processor choices unresolved until evidence and Owner/legal/security approval exist.

No deployment, paid-resource activation, migration, data reset or destructive action is authorized by this addendum.
