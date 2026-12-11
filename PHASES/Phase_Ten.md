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
