<!-- This File is under use -->
# TaskHarbor Phase Four–Ten Implementation Audit

**Audit date:** 17 December 2026  
**Repository:** `TRomeoPrince/TaskHarbor`  
**Implementation baseline:** `main` at `03a630b62e3a8f06bfcec0ed3c85666f8ae86b27`  
**Specification baseline:** Phase Four–Ten briefs and primary deliverables, with the coordinator-authored Owner Decision overlays from PR #16 reviewed as the current intended policy direction.  
**Purpose:** Evidence-based comparison of requirements against tracked implementation. This is an audit, not a phase-owner acknowledgement, legal opinion, production assessment or phase completion record.

## 1. Executive result

The tracked application is a Node.js 24 ESM, built-in HTTP, SQLite and plain HTML/CSS/JavaScript worker/admin MVP. It contains useful task workflow and wallet primitives, but it does not implement the multi-role, multi-tenant client and staff operating platform described by Phases Four–Nine.

| Phase | Implementation result | Evidence-based conclusion |
|---|---|---|
| Four — Member experience and task lifecycle | **Partial** | Core worker registration, task discovery, claim, staged submission, correction and wallet views exist. Several required lifecycle, policy and task-engine controls are absent or hard-coded. |
| Five — Staff organization and admin operations | **Not implemented** | Only `worker` and `admin` roles exist. No department RBAC, scoped permissions, maker-checker or operational queues. |
| Six — Finance and treasury | **Partial / high risk** | Integer-cent wallet entries, holds and manual withdrawal decisions exist. No campaign funding subledger, full double-entry ledger, verified client funding, maker-checker payout dispatch or client refund settlement. |
| Seven — Client portal | **Not implemented** | No client identity, organization, client roles, campaign dashboard, billing portal, client support centre or tenant-scoped reporting. |
| Eight — Trust and safety | **Partial** | Manual task review, correction and a three-day hold exist. No investigation case system, risk-signal governance, independent appeals or full evidence-access governance. |
| Nine — Security and resilience | **Partial / release blocker** | Basic password hashing, sessions, origin checks and task evidence history exist. Required RBAC, general audit, MFA, emergency controls, durable jobs, backup/restore and security verification are absent. |
| Ten — Technical discovery and foundation | **Partial** | Repository inventory, target architecture documentation and GitHub Actions CI exist. The implementation remains SQLite/local-MVP; PostgreSQL rebuild, local source reconciliation, migration and runtime/security validation are not complete. |

**Overall:** Phases Four–Ten must not be represented as implementation-complete. Their specifications are useful design inputs; several phase briefs themselves say their work is documentation-only. The code gaps below are downstream implementation work, not proof that the specification work was invalid.

## 2. Phase Four — Member experience and task lifecycle

### Implemented in the tracked source
- Worker registration/login and profile settings: `server.js`, `auth.js`, `profile.js`.
- Task listing and claim flow, with a transaction and conditional update to prevent two workers claiming the same available task: `store.js`.
- One active claim per worker and a 30-minute claim lease.
- Task creation/import, structured fields, staged steps and image evidence: `features.js`, `public/app.js`, `schema.sql`.
- Submission, correction, resubmission, manual approval/rejection, evidence history and a held-reward workflow: `workflow.js`.
- Wallet summary states including pending, held, available and withdrawn: `store.js`, `features.js`.
- Responsive member UI and basic browser/workflow tests exist.

### Missing or not aligned
- Claim concurrency and 30-minute expiry are hard-coded; Phase Four requires Operations-configured, task/campaign-specific rules.
- Claim logic checks task availability and one-active-task policy, but does not reserve against verified campaign funding or campaign capacity.
- No versioned task-type contracts for the required categories, schema migration or category-specific eligibility/qualification model.
- No complete member appeal path is present in the workflow routes. Correction/resubmission is not an appeal.
- No clear implementation of draft/autosave, member notification preferences, support case flow or account deletion.
- No proof of mobile accessibility, low-bandwidth behavior or usability testing.
- Task reward, review and payment conditions are not linked to a client campaign agreement/funded budget model.

### Required follow-up
1. Replace fixed claim rules with Operations-owned configuration after Phase Five authorization is implemented.
2. Add campaign capacity/funding reservation as a Finance-owned atomic boundary before new claims.
3. Add versioned task/workspace contracts and task-specific eligibility.
4. Add member appeal and support routes with independent review and evidence visibility.
5. Test responsive accessibility and low-bandwidth behavior on real devices.

## 3. Phase Five — Staff organization and admin operations

### Implemented
- A single `admin` role can create tasks, review submissions and perform manual withdrawal decisions.
- A worker/admin role check is performed server-side on several sensitive routes.

### Missing
- No Owner, Platform Admin, Department Head or Specialist role hierarchy.
- No Finance, Trust & Safety, Support, Task Operations, Client Success or Engineering/Security department identities.
- No permission catalogue, resource/campaign scope, permission expiry, delegation ceiling or deny-by-default grants.
- No separation-of-duties enforcement. The same admin role can review submissions and process withdrawal decisions.
- No maker-checker workflow, approval thresholds, queue assignment, workload aging, staff offboarding or permission recertification.
- No department SOP execution queues or role-aware admin workspaces.

### Required follow-up
Build the Phase Five permission catalogue into server-side authorization tests before exposing department workspaces. Define incompatible roles and maker-checker constraints before implementing finance actions. Do not treat hiding admin buttons in the UI as authorization.

## 4. Phase Six — Finance and treasury

### Implemented
- SQLite integer amounts and wallet ledger entries.
- Atomic transaction helper and uniqueness constraints preventing duplicate task earning and withdrawal refund entries.
- Pending/held/available/withdrawn calculations and a manual withdrawal request/decision flow.
- Exchange-rate cache and currency display/quote functionality.
- A three-day hold/moderation state before held rewards can be released.

### Missing or unsafe relative to the target
- No client funding, invoice verification, campaign-level restricted funding balance or campaign solvency ledger.
- Claim reservation is not coupled to a funded campaign budget.
- The current `ledger` is a member wallet-entry table, not a complete double-entry general ledger with balanced debit/credit postings, chart of accounts and period close.
- No immutable client-funds subledger or reconciled custody/funds-flow evidence.
- No Finance maker-checker approval for payout execution; the admin route can mark a withdrawal paid or rejected in one operation.
- No provider dispatch/outbox, idempotent provider callback, uncertain-payment reconciliation or automated payout adapter.
- No client refund/credit/cancellation settlement workflow or chargeback workflow.
- No verified client billing/financial portal.

### Required follow-up
1. Keep real-money payout and campaign-funded work behind the financial release gate.
2. Design and test double-entry accounting and campaign funding/reservation before handling client funds.
3. Implement maker-checker, dispatch idempotency and reconciliation before any live payout provider.
4. Obtain advocate/accountant review of the actual funds flow, payment-services classification, taxes and account arrangement.

## 5. Phase Seven — Client portal

### Implemented
No client portal or client identity boundary was found in the tracked routes, schema or UI.

### Missing
- Client organization and individually authenticated client users.
- Client owner, campaign manager, finance viewer and general viewer roles.
- Campaign dashboard, campaign status, budget and delivery metrics.
- Client invoices, receipts, refunds, credits and transaction history.
- Client reports, permission-aware exports and optional email subscriptions.
- Client support cases and organization-scoped attachments.
- Server-side tenant isolation and negative tests for cross-client access.
- The conditional client-review workspace required by the Owner decision overlay: pseudonymous submission plus minimum rubric evidence only, with a separate campaign-scoped reviewer grant.

### Required follow-up
Build the client identity/tenant model before client UI. Implement server-side organization and campaign scoping on every read/write/export. For client-reviewed campaigns, expose only the pseudonymous submission and minimum pre-disclosed rubric evidence; never expose worker contact, payout, unrelated evidence, staff notes or risk signals.

## 6. Phase Eight — Trust, safety and investigations

### Implemented
- Admin review, rejection, correction requests, resubmission and evidence history.
- A 72-hour hold and a separate moderation decision before reward release.
- Some evidence visibility restrictions around staged task images and worker/admin access.

### Missing
- No risk/investigation case entity with severity, assigned investigator, confidence, evidence references, reviewer and closure.
- No documented and enforced risk-signal catalogue with purpose, accuracy, false-positive handling and retention.
- No member/client appeal workflow or independent reviewer route.
- No governance KPI implementation for false positives, overturned decisions, investigation time or appeal backlog.
- No comprehensive evidence access log or case-scoped permission system.
- No policy-driven action matrix for task-specific restrictions, payout review, campaign pause and account suspension.
- No proof that the 72-hour hold is configurable by campaign/provider or that every hold is explained through a member-facing case.

### Required follow-up
Create a human-led case and appeal system with reason codes, proportionate actions, evidence integrity, access logging and correction. Treat signals as leads, not proof. Keep Finance authority over ledger/payout actions and Operations authority over task availability.

## 7. Phase Nine — Security and resilience

### Implemented
- Password hashing with Node scrypt.
- Opaque session tokens stored server-side, session expiry and logout.
- Password change revokes other sessions.
- POST origin checking when an Origin header is supplied.
- Basic request size limits, CSP, `nosniff`, and some route-level worker/admin checks.
- Task evidence history and tests for selected authorization/workflow behaviors.

### High-priority findings
1. **Plaintext account credentials in task data:** `quick-task.js` creates a Gmail account task containing an admin-supplied password in task fields. `features.js` persists task fields as JSON in SQLite `task_details`; authorized task viewers receive those fields. This is plaintext credential storage, not a secrets-management system. Do not use real account passwords in this workflow until a separately approved, short-lived, narrowly scoped secret-delivery design exists. Review existing records and access under a controlled privacy/security procedure; do not dump credential values into logs or tickets.
2. **Admin bootstrap secret exposure:** `server.js` prints the initial admin password to process stdout when it creates the first admin. This is unsuitable for a shared/hosted environment because logs may be retained or broadly accessible.
3. **No staff/client RBAC:** the role model is only worker/admin, so there is no tenant isolation or departmental permission enforcement.
4. **No general append-only audit log:** `evidence_history` records task workflow evidence, not all sensitive actor/action/resource/approval events. It is not a security audit system.
5. **No MFA/step-up or session inventory/revocation UI:** no staff MFA, privileged action reauthentication or user-visible active-session management was found.
6. **Origin check is conditional:** POST requests without an Origin header are not rejected by that check; there is no synchronizer CSRF token. Cookie SameSite helps but is not a substitute for a tested CSRF design.
7. **Process-local throttling and timers:** login/register attempts, claim expiry, exchange refresh and SSE clients are process-local; they are not durable/shared across multiple instances.
8. **No emergency controls:** no independent pause switches for claims, publication, withdrawal requests, queued dispatch or integrations.
9. **No evidenced backup/restore tests, RPO/RTO, incident runbooks, durable outbox, dependency/security scanning or penetration test.**

### Required follow-up
Prioritize credential exposure containment and admin bootstrap hardening. Then implement staff/client identity separation, server-side authorization, audit events, CSRF/session protections, emergency controls, durable jobs, backups and security tests. No security feature should be claimed complete based solely on UI behavior.

## 8. Phase Ten — Technical discovery and rebuild foundation

### Implemented
- Source inventory and target modular-monolith architecture specification exist.
- Root-level Node 24 ESM application and Node test suite are present.
- `.github/workflows/ci.yml` performs Node 24 setup, JavaScript syntax checks and `npm test`.
- GitHub Actions run **50081667385** on PR #14 completed successfully; its job reports syntax check and test suite both successful. PR #14 is documentation-only, so this validates the same tracked application code snapshot, not the PR #16 specification overlays or a local checkout.
- No runtime application dependency lockfile is currently required by the present dependency-free `package.json`.

### Missing / not verified
- The tracked application remains SQLite; PostgreSQL is not the runtime system of record in `main`.
- No PostgreSQL migration framework, target schema migration, object-storage adapter, durable job runner or outbox implementation is present.
- No local checkout, local branches, ignored files, local `.env` or local SQLite database was accessible through the GitHub repository inspection.
- No verified backup/export of existing member balances, tasks, evidence, referrals or withdrawals was performed as part of this audit.
- No clean local clone/run, migration test, browser/accessibility test, restore test or security test was executed in this audit.
- The Phase Ten deliverable on main contains some historical statements that need reconciliation with later changes (for example, its original inventory says CI is absent, while the CI workflow now exists). Update the deliverable to describe the current snapshot accurately.

### Required follow-up
1. Reconcile the actual owner local checkout and source manifest.
2. Approve the target database, object storage, hosting, recovery objectives and budget before provisioning or migration.
3. Create tested migration/rollback and preservation procedures for all member, financial and evidence records.
4. Run clean-clone setup and full CI against the final integration branch.
5. Keep Phase Eleven blocked from production cutover until all policy, legal, security, data and release approvals are satisfied.

## 9. Cross-phase release blockers

| Priority | Gap | Affected phases | Release consequence |
|---|---|---|---|
| Critical | Plaintext supplied Gmail/account password stored in task fields | Four, Eight, Nine | Do not use real credentials until contained and redesigned |
| Critical | No campaign funding reservation/solvency control | Four, Six | Do not create client-funded work or accept client funds against task obligations |
| Critical | No client/staff tenant and scoped authorization model | Five, Seven, Nine | Do not expose client portal or expanded staff access |
| High | Manual single-admin payout decision; no maker-checker/provider reconciliation | Five, Six, Nine | No live payout execution |
| High | No general audit log, incident controls or restore evidence | Five, Eight, Nine, Ten | No production financial/security sign-off |
| High | No client portal or client-review scoped evidence workspace | Seven, Eight, Nine | Client-reviewed campaign mode not operational |
| High | No investigation and independent appeal system | Four, Eight | No claim of complete dispute/fraud governance |
| Medium | Fixed one-active-claim/30-minute lease and no task-type contracts | Four | Member/task engine remains MVP, not full marketplace |
| Medium | PostgreSQL target architecture not implemented in main | Ten | No database cutover; migration plan and approval required |

## 10. Recommended remediation order

1. **Contain credential handling:** stop putting reusable account passwords into ordinary task fields; design one-time/short-lived secret delivery with restricted access, expiry, redaction and audit. Determine whether existing task records contain real credentials and handle them through a controlled review.
2. **Implement identity and authorization foundation:** member/client/staff/service identities, tenant boundaries, department permissions, maker-checker and server-side tests.
3. **Implement finance invariants:** client funding verification, campaign-level reservation/solvency, double-entry accounting, withdrawal approvals and reconciliation.
4. **Implement task lifecycle and appeals:** Operations-configured claim limits/expiry, task schema versions, member appeals, support and clear wallet-state definitions.
5. **Implement client portal and review workspace:** tenant-isolated client roles, aggregate finance/reporting, scoped pseudonymous evidence review.
6. **Implement Trust & Safety case management:** human investigation, proportionate actions, independent appeals and evidence access controls.
7. **Complete security/reliability:** audit, CSRF/session/MFA, emergency switches, outbox/jobs, backups/restores, incident runbooks and security verification.
8. **Complete Phase Ten/Eleven integration:** local checkout reconciliation, approved PostgreSQL/storage/hosting, safe migration rehearsal, regression and release gates.

## 11. Verification boundaries

- This audit used tracked GitHub files on `main` and the Phase Four–Ten specifications. It did not access the owner's local checkout, private environment variables, running service, live database or real user records.
- GitHub Actions run 50081667385 passed syntax checks and `npm test` on the PR #14 documentation branch. The run does not establish production readiness, security, accessibility, live-provider correctness or data migration safety.
- No application source, database, live data, payment, hosting, DNS or deployment was changed for this audit.
- The findings describe the inspected tracked source snapshot. They do not establish whether a separate hosted or local deployment contains additional untracked functionality.
- The audit does not change phase ownership or completion markers. Phase owners may correct factual interpretations; only the Owner/authorized coordinator can accept scope and completion.

## 12. Phase owner review

The phase owners should review the findings against their requirements and correct any false positives or missing implementation evidence. The coordinator can independently record verified corrections, but this audit is not an owner acknowledgement. Keep Phases Four–Ten open for implementation and acceptance evidence as appropriate; Phase Eleven remains downstream.
