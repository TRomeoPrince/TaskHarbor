This File is under use
Claimed by: ChatGPT GPT-6 (TaskHarbor Phase Ten execution) | Claimed at: 2026-12-11T05:58:42.729Z
# Phase Ten — Technical Discovery, Architecture Selection and Rebuild Foundation

## Purpose
This is the single consolidated technical-discovery and foundation phase. It is intentionally scheduled after the product, policy, operational, financial, client and security requirements are sufficiently defined. The project assumes a local development baseline and does not assume the old hosted app is deployed or must be retained.

## Goals
- Inspect the actual local project and all relevant repository material in one pass.
- Decide what to reuse, replace, migrate, archive or discard.
- Select architecture, language/framework, database, hosting and deployment model based on requirements and operational capability.
- Create a clean, reproducible local development foundation.
- Produce a safe data-retention/destruction decision before any reset.

## Milestones

### 1 — Local source inventory
Inspect local repository, branches, uncommitted changes, generated files, secrets handling, tests, assets, dependencies, build scripts, existing prototypes and documentation. Record current source-of-truth path and exact revision. Never print secrets.

### 2 — Existing system capability map
Map identity, sessions, member profile, tasks, claims, submissions, evidence, reviews, appeals, wallet/ledger, withdrawals, providers, notifications, support, admin, clients, reports, audit, risk and deployment. Mark each reuse, redesign, replace, retire or unknown.

### 3 — Data and migration strategy
Inventory schema and data categories without exposing personal data. Identify records that must be preserved by legal, financial or user obligation; identify disposable demo/test data; define export, backup, reconciliation, retention and deletion approval. No database reset without explicit Owner approval and verified backup/legal basis.

### 4 — Architecture decision records
Compare monolith/modular monolith/services, frontend options, backend framework, database, queue/jobs, file storage, authentication, observability, email, payment providers and hosting. Evaluate cost, security, skills, vendor lock-in, maintainability, scaling and regional availability. Choose the simplest architecture that satisfies requirements.

### 5 — Rehosting strategy
Assess candidate hosting providers, deployment workflow, domains, TLS, backups, environment management, logs, monitoring, uptime and rollback. Do not assume Catalyst/Neon remain selected. Avoid paid resource activation without Owner approval.

### 6 — Rebuild blueprint
Produce context/container/component diagrams, domain model, database schema plan, API contracts, event model, tenancy/security boundaries, job architecture, migration strategy and local run instructions.

### 7 — Local foundation
Create clean local setup, environment example with placeholders, dependency lock, lint/type/test commands, CI pipeline, migrations framework, seed data that is synthetic, test fixtures, secure defaults and developer documentation.

### 8 — Data transition and retirement decision
Prepare a record-by-record category plan: preserve, export, transform, anonymize, archive, delete only with approval, or leave untouched. Explicitly assess old hosted data, user balances, client obligations, member work, payment history and legal retention. Destruction is never inferred from the Owner's willingness to rebuild; obtain explicit scoped approval.

## Deliverables
Technical audit; reuse/replace matrix; architecture decision records; hosting comparison; data-retention and migration plan; rebuild blueprint; local development setup; test/CI baseline; migration and rollback plan; explicit decision list for any destructive reset.

## Acceptance criteria
A fresh developer can clone and run the project locally. Architecture satisfies approved phase requirements. All secrets are protected. Data-retention and destructive decisions are explicit. No live data was changed or destroyed in this phase.

## Development instruction
Do not deploy. Do not reset or migrate live databases. Present architecture and any destructive proposal for Owner approval before executing it.


## Execution record — 11 December 2026

**Status: IN PROGRESS — technical discovery, target architecture and CI foundation documented; local verification and cross-phase/Owner gates remain.**

### Claim and authorization
- Phase Ten was unclaimed at the time of inspection and was claimed before implementation.
- The Owner has explicitly authorized parallel phase execution in the current TaskHarbor workstream. Phase Six, Eight and Nine remain actively owned; their work was not modified or taken over.
- Claim commit: 96cc5990f5939630778ea895bc1c7872746d70e3.

### Work completed
- Read the full Phase Ten brief, universal execution prompt, repository instructions, cloud handoff, root README, policy, admin architecture, master TODO, project blueprint and relevant product, member, staff, finance, client, Trust & Safety and security specifications.
- Inspected the current GitHub source tree and representative runtime, auth, persistence, task, workflow, profile, currency, provider and test files.
- Confirmed current application is a Node.js 24 ESM, built-in HTTP/SQLite, plain HTML/CSS/JS local MVP at repository root, with no external runtime dependencies.
- Documented source inventory, reuse/replace/unknown capability matrix, technical risks, modular-monolith ADRs, PostgreSQL/object-storage/outbox direction, hosting shortlist, domain/API/event blueprint and record-category migration/retention plan.
- Created PHASES/DELIVERABLES/TECHNICAL_DISCOVERY_ARCHITECTURE_AND_REBUILD_FOUNDATION.md.
- Added .github/workflows/ci.yml for Node 24 syntax checks and npm test.
- Corrected README setup commands to run from repository root and advertise the test suite/CI.

### Files changed
- PHASES/Phase_Ten.md — claim marker and execution/handover record.
- PHASES/DELIVERABLES/TECHNICAL_DISCOVERY_ARCHITECTURE_AND_REBUILD_FOUNDATION.md — new marked deliverable.
- .github/workflows/ci.yml — new marked CI workflow.
- README.md — root-level setup and CI instructions.
- TODO.md — Phase Ten in-progress status and decision log.
- UPDATES.md — Phase Ten technical discovery update.

### Verification limits and blockers
- A GitHub tree/source inspection was completed through the repository connector. The current tracked app is at repository root; the README previously pointed to a non-existent microtasks/ directory. The handoff explains the historical move from local microtasks/ to repository root.
- The GitHub connector does not expose the Owner's actual local checkout, local branches, uncommitted changes, ignored files, private .env or live database. A direct git clone from the execution container failed because github.com DNS resolution was unavailable.
- Local test, lint, build, migration, browser, accessibility, restore and security tests were not run in this environment. The new GitHub Actions CI workflow completed successfully on commit b18b5e0c38f6dd915db3008fba539cbc4ddcd8fe: Node 24 setup, JavaScript syntax check and npm test all passed (run 48725054879; job 149780425562). This validates the tracked remote snapshot only.
- SOURCE_MANIFEST.json has historical source labeling and byte-count differences against current repository metadata; it must be regenerated from the actual authoritative local checkout.
- Phase Six, Eight and Nine remain active. Their financial, case/evidence, permission, audit, retention and incident interfaces have been mapped but not signed off by their owners.
- Owner approval of hosting/database/object storage, budget, RPO/RTO, migration scope and secret-safe bootstrap remains open. Ugandan legal/privacy and accountant review remain release gates.
- No application runtime code, database schema, credentials, live data, payment/provider integration, paid resource, hosting, domain, DNS or production deployment was changed.

### Remaining acceptance gates
1. Inspect the actual Owner local checkout and reconcile source-of-truth revision and manifest.
2. Verify a fresh clone/run using Node.js 24 and run npm test in a clean environment.
3. Confirm the GitHub Actions workflow completes successfully and retain exact run evidence.
4. Reconcile the architecture and migration interfaces with active Phase Six, Eight and Nine owners.
5. Obtain Owner approval for target hosting, database, storage, monthly budget, recovery objectives and exact migration scope.
6. Keep destructive data actions and deployment deferred to separately approved Phase Eleven work.

### Next phase
Phase Eleven — Integration, Full QA, Hosting/Rehosting, Migration and Consolidated Release. It is not ready for production deployment or data cutover until the Phase Ten gates above are resolved and the Owner explicitly approves the exact release artifact, host, domain, database, migration and cutover plan.

## Owner decision incorporation — 17 December 2026

This supplement incorporates O-12 into technical discovery. It does not change the in-progress status, claim marker, ADRs or deployment/migration prohibitions.

- The identified Neon PostgreSQL project is TaskHarbor in Frankfurt (aws-eu-central-1), PostgreSQL 18, Free plan. This is a provisional infrastructure fact, not approval of permanent/production hosting and not proof the running app connects to it.
- Verify the actual deployed/local app DATABASE_URL target through secret-safe configuration inspection; never print credentials. Confirm project/branch identity, connection host metadata, schema and a read-only connectivity check without exposing personal records or mutating data. Do not change connection or migrate data during verification.
- Inventory data locations: application hosting, primary database, replicas/PITR/backups, object/file storage, email, analytics, logs, monitoring, support tools, processors and onward transfers. Record country/region, processor, data categories, contract/DPA status and retention.
- Flag Frankfurt cross-border processing and onward transfers for qualified Ugandan legal/PDPO review. Owner infrastructure selection is not blanket consent or proof of adequate protection.
- Keep hosting, storage, backup, retention, budget, RPO/RTO and processor choices explicit in ADRs. Do not mark provider production-approved until legal, security, reliability and Owner gates pass.

**Acceptance evidence:** update technical discovery deliverable with verified/unverified matrix for app-to-Neon connection and each data location, evidence timestamp, safe verification method and outstanding DPA/transfer gate. No deployment, paid-resource activation, data migration or destructive action is authorized.
