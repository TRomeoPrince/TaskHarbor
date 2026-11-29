# TaskHarbor — Claude Engineering & Product Handover
**Prepared:** 2026-11-29 (Africa/Kampala)  
**Repository:** https://github.com/TRomeoPrince/TaskHarbor  
**Live domain:** https://www.taskharbor.cc.cd  
**Scope:** Project history, architectural distinctions, implementation, pending work, production safety, and next actions.  
**Important:** This document is a handover, not a claim that the current GitHub branch is deployed. Verify all production facts independently.

## 0. Read this first — the dangerous difference between branches

The repository default branch `main` still describes the **local SQLite MVP** (`server.js`, `store.js`, `schema.sql`). Do **not** deploy `main` to Zoho Catalyst as if it were the current production PostgreSQL application.

The hosted architecture uses **Node 24 + `server-postgres.js` + Neon PostgreSQL**, delivered through Zoho Catalyst AppSail, with Cloudflare/DNS and the custom HTTPS domain. The marketplace changes are on `feature/taskharbor-marketplace-20261116`, tracked in draft PR #9, which targets another hosted branch rather than `main`. The user explicitly forbids deploying the synthetic Railway preview server into AppSail.

**Audit on 2026-11-29:** GitHub compare of `main...feature/taskharbor-marketplace-20261116` returned **diverged; feature 201 commits ahead and 8 behind**. This is not a safe blind merge. Many files differ, including the entire PostgreSQL backend, financial operations, app config, workflows, UI and tests. Do not equate "ahead" with "ready for main" or "in production." A complete local-working-tree scan is impossible through GitHub alone; ask for `git status --porcelain=v1`, `git branch -vv`, and `git log --all --oneline --decorate` from the development machine when necessary.

Existing critical source docs: `AGENTS.md`, `CODEX_CLOUD_HANDOFF.md`, `BACKLOG.md`, `UPDATES.md`, `CATALYST_DEPLOYMENT.md`, `TaskHarborplan.md` (the last two were inspected on the feature branch), and PRs #5–#9. The detailed blueprint in `TaskHarborplan.md` is **intended product direction**, not proof of fully implemented code.

## 1. Product vision and audience

TaskHarbor's promise: **"Real Tasks. Real Skills. Real Opportunities."** Build a legitimate, professional, internationally usable, mobile-first marketplace where workers discover and complete verifiable digital work and businesses submit funded, reviewed projects. Inspirations include microtask platforms, AI-training/evaluation work, annotation platforms and skilled freelance project workflows. Not all task categories should share the same screenshot-only work form.

Target flows:
1. **Worker:** register/sign in → discover available/eligible tasks → inspect pay and requirements → claim → complete guided workspace → submit evidence/work → correction or review → hold/final approval → accurately tracked wallet → request manual payout.
2. **Admin/operations:** create/import real tasks → enforce eligibility and capacity → manage claims → review submissions and disputes → release legitimate credit → manage withdrawals, partner reconciliation and support.
3. **Client/business** (future production module): register and verify → scope and fund work → review outcomes and QA → receive deliverables and bills. Current preview demonstration is not a deployed, funded client service.

Never show fabricated "live" task inventory, earned amounts, acceptance percentages, user counts, logos, or partnerships. Demo/preview values must be clearly synthetic.

## 2. Deployment topology and operational boundaries

**Production direction:**
```
Browser (desktop/mobile)
    → HTTPS custom domain www.taskharbor.cc.cd / taskharbor.cc.cd
    → DNS/Cloudflare as currently configured (verify proxied/cookie behavior)
    → Zoho Catalyst AppSail "taskharbor", Node.js 24
    → node server-postgres.js
    → Neon PostgreSQL (private DATABASE_URL)
    → optional SMTP/Web Push/ExchangeRate-API/provider integrations
```

Relevant previously used Catalyst project ID: `85037000000014024`; organization ID: `940873020`. AppSail test endpoint previously used: `https://taskharbor-10134728902.development.catalystappsail.com`. Treat IDs and URL as historical references, not proof of today's live state.

Hosted branch `app-config.json`: `stack=node24`, `command=node server-postgres.js`, `npm ci --omit=dev` predeploy/preserve. `catalyst.json` targets `appsail:taskharbor` from repository root. AppSail supplies `X_ZOHO_CATALYST_LISTEN_PORT`; do not hardcode that environment variable. Preserve the canonical `PUBLIC_ORIGIN` and cookie behavior on www/apex hosts.

**Separate synthetic preview** (must never touch real customer money or the live Neon DB):
- https://taskharbor-demo-preview.up.railway.app/dashboard
- https://taskharbor-demo-preview.up.railway.app/business
- https://taskharbor-demo-preview.up.railway.app/themes
- https://taskharbor-demo-preview.up.railway.app/status
- Code is in `preview/`, particularly `preview/server.mjs`. Synthetic per-session workers, tasks and balances; useful for UX tests, not production integration proof.

**Neon:** PostgreSQL is the hosted source of truth; branches and snapshots must be checked in the authenticated Neon integration. A staging copy-on-write branch `taskharbor-marketplace-validation-20261116` was documented, with prior row counts **24 users, 13 tasks, 4 ledger entries, 1 withdrawal** unchanged before/after an additive task-catalog migration. These are historical **staging verification** figures, not present production counts or a substitute for a recoverable current backup.

Do not assume production deployment SHA based on a git branch name, a successful CI run, or a past deployment command. Verify AppSail release revision, live server entry point and actual Neon branch before migration/deployment.

## 3. Repository layout and code ownership

### Legacy/local SQLite engine, do not deploy in place of PostgreSQL
- `server.js`: local HTTP API, session/auth and routes.
- `store.js`, `schema.sql`: SQLite transactional store, ledger, tasks and users.
- `workflow.js`, `quick-task.js`, `providers.js`: workflow/template boundary and legacy behavior.
- `README.md`, `BACKLOG.md`, `UPDATES.md`: older MVP instructions, some superseded by hosted code.
- Do not run `npm start` and assume this starts the PostgreSQL service. In the feature branch, `npm start` invokes `server.js`; `npm run start:postgres` invokes the hosted server.

### Hosted PostgreSQL path
- `server-postgres.js`: hosted HTTP/server/API routing; main entry.
- `postgres.js`, `db-postgres.js`, `store-postgres.js`: PostgreSQL DB access and persistence.
- `features-postgres.js`, `workflow-postgres.js`, `community-postgres.js`, `profile-postgres.js`, `exchange-postgres.js`: task lifecycle, account/community, profiles and exchange/conversion functionality.
- `admin-finances-postgres.js`: read-only admin member financial aggregates.
- `qualifications-postgres.js`: qualification gates/grants.
- `task-catalog.js`: validated classification metadata.
- `contact-notifications.js`: support/notification worker.
- `neon-schema.sql`, `contacts-schema.sql`, `task-catalog-schema.sql`, `qualifications-schema.sql`: review these carefully; **schema existence in Git does not mean applied live**.
- `scripts/check-postgres.js`, `scripts/init-postgres.js`, `scripts/import-sqlite.js`: inspect before running; never rerun an import onto an active/nonempty database.
- `public/`: existing HTML/CSS/vanilla JS worker, admin, contact, payout and profile UI.
- `public/marketplace.js`, `marketplace.css`: discovery, Find Work vs My Tasks, filtering.
- `public/workspaces.js`, `workspaces.css`: prototype structured submissions.
- `public/theme.js`, `theme.css`: nine themes and preference persistence.
- `public/admin-finances.js`, `admin-finances.css`: admin balances, payouts and request filtering.
- `public/qualifications.js`, `qualifications.css`: qualification UI.
- `test/`: Node unit, Postgres and Chromium/browser tests; `.github/workflows/` contains CI.

Package on feature branch specifies Node >=24 and `pg`, `nodemailer`, `web-push`. Scripts: `npm test`, `npm run db:check`, `npm run db:schema`, `npm run db:import`. PostgreSQL tests require a disposable `TEST_DATABASE_URL`; never direct them at production.

## 4. Existing functionality and what is actually validated

**Established legacy/hosted workflow foundations** (verify individual route implementation in the target deployment):
- Worker/admin accounts, password hashing, role-restricted APIs, cookies/sessions.
- Task publication and claims; task-specific instructions, copied fields, evidence, staged submissions/follow-ups.
- Submission corrections and history; final moderation; configured 72-hour hold before available earnings on applicable tasks.
- Financial ledger with exact money representation, available/pending/held/earned/withdrawn distinction; withdrawals reserve available balance immediately and must never deduct twice; rejected requests refund once; paid status records verified external settlement.
- Username/profile, local-currency **display estimates**, and payout quote behavior while USD remains the internal account currency.
- Referral attribution locked at signup; qualifying approved email task referral reward **USD $0.01 flat**, including beyond 30 days, after hold/release. Preserve historical fractional awards/records; not an unlimited incentive for all task categories.
- Authenticated support messages and notifications with consent-aware optional alerts and a distinct service-mail workflow.
- SSE event notifications with authorized subsequent refetch, rather than broadcasting sensitive state.

**Developed/tested on marketplace feature branch; NOT automatically production:**
- Responsive marketplace with search/filter/sort, categories, reward units, task metadata and admin metadata editor; `task_catalog` is additive.
- Separate **Find Work** (unclaimed tasks) and **My Tasks** (only current worker's assigned/completed work).
- Category-specific structured forms for AI evaluation, transcription, annotation, skilled-project submissions; these are starter forms **not** a full audio workstation, annotation canvas or verified client contracts.
- Read-only admin member balances endpoint `/api/admin-finances`: available, pending, held, lifetime earned, withdrawn, requested; scoped/admin-gated.
- Admin withdrawal view: requested/unpaid-first, filter by status.
- Qualifications: admin-verified skill grants and task requirements; transaction-safe claim checks. Automatic assessments not completed.
- Nine theme palettes and Theme Studio: Harbor Light, Midnight Grove, Eden Bloom, Golden Hour, Ocean Glass, Orchid Atelier, Aurora Circuit, Velvet Afterglow and Cosmic Harbor.
- Synthetic client project/budget preview; real client accounts, funding and deliverables pipeline not implemented.
- CI previously reported passing for isolated PostgreSQL/unit suites and Chromium responsive/theme/navigation labs; **recheck current HEAD tests and live authenticated sessions**.

## 5. Known defect — Dashboard click appears to log the member out

This is an ongoing user-reported production bug, not a proven diagnosis. On the live site, navigating to Dashboard from `/payouts`, `/profile` or `/contact` has repeatedly sent the member to sign-in. Earlier versions used `/` for both public landing and dashboard with stale `#sign-in` hash; patches added explicit `/dashboard` and `/dashboard/`, normalized signed-in URL and adjusted cookie/session handling. That alone did not establish that the live failure was fixed.

**Claude's investigation checklist:**
1. Verify live deployed AppSail SHA, frontend JS actually served, and `PUBLIC_ORIGIN`. Check navigation `href` values and server route handling.
2. With an authorized test worker/admin and browser DevTools, reproduce Dashboard → Payouts → Profile → Contact → Dashboard and reload, capturing request/response status, redirect chain, cookie domain/path/SameSite/Secure/expiry, HTTP 401/403, and JS auth state changes. Sanitize all tokens/PII from diagnostics.
3. Test www vs apex host redirects, host-only cookies vs `Domain=.taskharbor.cc.cd`, multiple cookies of same name, proxies, cache and stale service workers, and any `#sign-in` fragment restoration.
4. Determine whether session loss is server-side token invalidation, missing credentials, route fallback, client-side UI switching to sign-in, or cross-host cookie issue before changing code.
5. Add regression tests that reproduce the **actual** failure; validate complete authenticated navigation on the real PostgreSQL staging path and after release.
6. Do not solve by bypassing auth, extending session indefinitely, storing tokens in localStorage, or suppressing genuine 401s.

Relevant historical draft PRs: #5 (public home), #7 (cookie/UI polish), #8 (explicit dashboard route + support mail). Their descriptions are evidence of intended changes, **not** current production acceptance.

## 6. Financial rules and integrity boundaries

Treat balances, grants, commissions, referrals, holds, claims and withdrawal rows as non-negotiable historical records. Ledger must be append-only or controlled by audited event types; monetary changes use exact integer cents/minor-units (fractional referral ledger where already implemented). Enforce idempotent review credit, referral credit, reserve, refund, compensation and provider webhook settlement.

- Never regenerate users/admin on startup or reset the Neon database.
- Never run synthetic fixture seeding or test suite against live Neon.
- No automatic withdrawals/payouts without a separate audited integration and explicit authorization.
- Payment requests reserve money; do not add reserved withdrawal amounts to available funds.
- UGX mobile money threshold of UGX 1,000 and lower-value airtime policy appear in historical docs; **manual payout**, verify current business policy before altering.
- Previously expired provider/Telegram task may warrant an **admin-approved TaskHarbor-funded compensation**, originally at task's reward (historical $0.12 example). It is not fake provider acceptance; it must not create a referral bonus or duplicate credit. No automatic bulk compensation.
- Existing claims historically had 30-minute leases; new work types need policy-based duration, multiple simultaneous claims and multi-contributor capacity **without converting all old tasks to a global new rule**.

## 7. Providers and integrations

Lead/communication history includes BitLabs, CPX Research and JumpTask contacted; ayeT-Studios, RevU and Lootably considered/pending. Exact current agreements, app IDs, terms, country eligibility and payout receipts must be verified. Do not call an integration live without approved credentials, verified signed callbacks, settlement reconciliation, deduplication, return/cancellation handling and confirmed worker payout economics. Avoid re-contacting **Acquirox** per user instruction.

Future verticals include AI data labeling, LLM evaluation, audio transcription, research, image/video data annotation, legal/education/media subtitling and authorized business contracts. Research targets are opportunities to investigate, **not automatic permission to scrape tasks or resell third-party work**. Respect privacy, consent and vendor terms.

## 8. UI/UX and product design direction

Brand: modern, clean, trustworthy and warm; evergreen/forest green, off-white/cream backgrounds, restrained teal/gold accents, legible sans-serif, responsive cards. Offer Dark and alternate themes as **user-selectable** options rather than forcing a dark interface. Past concept exploration included glassmorphism, but do not prioritize a heavy visual rewrite over working auth and clear task workflows.

Worker nav should include Dashboard, Find Work, My Tasks, Earnings, Referrals, Support, Profile (mobile-appropriate). The home page `/` is public; signed-in dashboard should be canonically `/dashboard`.

A task card should communicate: real title, short purpose, category, confirmed reward/currency and **pay unit**, skill/eligibility, estimated duration only if grounded, available capacity, status and a details action. Full public task requirements appear **before** claim where policy permits; private instructions are accessible only to assigned workers/admins. No misleading guaranteed earnings. Distinguish approved work, held funds, pending review, available wallet and already requested withdrawal. Admin should see operational queue metrics rather than a worker's personal wallet.

Desired workspaces: (1) microtask numbered steps/evidence; (2) authorized survey/offerwall launch/callback; (3) AI evaluation rubric, comparisons; (4) audio transcription with secure playback, time stamps and autosave; (5) image/text/video annotation interface and QA; (6) multiday skilled projects with milestone deliverables and revision. The existing structured dialogs are only a starting point.

TaskHarbor hiring team roles discussed: Operations/Task Review (including risk and compliance); Web Developer (including UX); Social Media & Marketing; Community & Support; Payments & Finance coordinated with operations/review. Implement admin permissions consistent with actual staffing and separation of duties, not merely UI tabs.

## 9. Remaining priorities and release blockers

**P0, before claiming reliability:** eliminate dashboard logout/navigation defect with reproducible session tests. Confirm production running SHA/config and true database connection. Secure/recoverably test Neon backup and rollback. Compare hosted branch changes to `main`, ensure release branch contains desired vetted fixes, and verify migrations have not been applied twice. Run real authorized staging browser tests.

**P1, marketplace rollout:** apply `task_catalog` and qualification migrations on isolated Neon staging; check counts, schema, constraints, roles and regressions. Verify full Node/PostgreSQL CI, Chromium mobile and desktop acceptance, server asset routing, private data access and no impact on existing ledger. Only then plan a controlled production migration and AppSail release, smoke-test and rollback.

**P2, completeness:** true multi-worker slots and worker capacity, provider verification/reconciliation, sound QA/appeals, robust structured-media workstations, safely stored attachments, assessments and eligibility policies, actual business/client onboarding + funded budgets + billing, audit logging, notifications/email delivery, and reliable background jobs for AppSail scaling.

**Open product decisions requiring owner approval:** real client funding methods and fees; reward and payout terms for new work types; who can grant qualifications; multi-contributor allocation limits; task deadlines beyond legacy lease; domain/SMTP verified business mailbox; provider contractual acceptance; whether/how to roll out new themes to production.

## 10. How to handle Git branches and unsynced changes

1. Inspect the repository state first. Check `main`, deployed-source branch, `feature/taskharbor-marketplace-20261116`, PR #9, and PR #5–#8; discover other branches/tags rather than assuming one branch owns the truth.
2. Fetch `main` and the hosted branch, compare commit DAG, file diffs, migrations, test results and changed financial/auth code. **At handover audit feature/main comparison: 201 ahead, 8 behind, diverged**.
3. GitHub only shows commits already pushed remotely. To find **local** unsynced changes, on Windows PowerShell 5.1 run:
```powershell
Set-Location "C:\Users\USER\Desktop\Bots\TaskHarbor\catalyst-neon\TaskHarbor-live"; git fetch --all --prune; git status --short; git branch -vv; git log --all --oneline --decorate -25
```
Do not discard or overwrite local edits without inspecting.
4. Validate changes on an isolated feature branch with relevant tests and staging; inspect secrets/PII before commits. Small safe documentation/test fixes may go to `main` after checking branch compatibility. **Do not blanket-merge the hosted code into SQLite `main` or overwrite `main` to "sync" it.**
5. Request explicit owner approval before any migration/live-money change, semantic policy modification, production rollout, branch replacement, destructive operation, irreversible data migration, or ambiguous conflict. Clearly report exact files/commits requiring approval.
6. Do not force push `main`, do not rewrite history, and do not claim a deployed fix without actual prod verification.

## 11. Production release checklist

- [ ] Confirm AppSail live commit and its running `node server-postgres.js` settings.
- [ ] Identify correct live Neon project/branch via secure connection and current schema; never expose DATABASE_URL.
- [ ] Create **recoverable** backup and practice restoration or verified snapshot recovery.
- [ ] Record counts/checksums and preserve all users, sessions, tasks, submissions, ledgers, referrals and withdrawals.
- [ ] Validate migrations first in isolation; make forward/backward migration/rollback plan.
- [ ] Run `npm ci`, `npm test`, PostgreSQL integration against disposable DB, and Chromium/authenticated role tests.
- [ ] Test full navigation, cookie behavior, static content, real role permission boundaries, task approval and withdrawals in staging.
- [ ] Deploy verified PostgreSQL artifact to AppSail — **never** `preview/server.mjs` or SQLite starter.
- [ ] Check live sign in/out, dashboard links, wallet integrity, find work/my tasks, support, profile, payouts, server logs and mobile.
- [ ] Compare after-release data counts and accounting invariants; retain a functional rollback route.
- [ ] Report git SHA, migration IDs, test outcomes, environment inspected, unresolved blockers; **do not** label unverified operations successful.

## 12. Claude's suggested first work session

Read this file, `TaskHarborplan.md`, `CATALYST_DEPLOYMENT.md`, `AGENTS.md`, `CODEX_CLOUD_HANDOFF.md`, the last feature PRs and real code. Inventory open branches and their CI. Reconstruct current production SHA using AppSail rather than git guesses. Diagnose the persistent dashboard sign-out with staging and authorized browser tracing, including www/apex cookie issues; patch and regression-test without changing money or sessions. Then create an incremental, non-destructive marketplace release plan listing outstanding approvals. Keep a changelog of all edits and verified deployment facts.

## 13. Security and communication

Never put credentials, database URLs, Telegram tokens, real customer task submissions, bank/mobile-money destinations, user passwords, private backup files or raw session cookies in GitHub, issues or this handover. Read secrets from existing protected deployment settings; rotate any inadvertently exposed secrets. Separate *verified*, *reported*, *implemented in code*, *preview-only*, *staging-verified* and *not implemented* statuses. Minimize costly broad rebuilds; reuse the working backend. User prefers actions/results and plain, concrete writing rather than generic progress promises.

## 14. References and chronology

- Repo: https://github.com/TRomeoPrince/TaskHarbor
- Marketplace: https://github.com/TRomeoPrince/TaskHarbor/pull/9
- Dashboard/support: https://github.com/TRomeoPrince/TaskHarbor/pull/8
- UI/auth hardening: https://github.com/TRomeoPrince/TaskHarbor/pull/7
- Professional V2: https://github.com/TRomeoPrince/TaskHarbor/pull/6
- Prior reference deployment SHA: `114bb43995e3b99b584ed0456738b5f9574bd205` (historical, not current verified live).
- Historical note 2026-11-16: marketplace feature, staging migration, isolation tests, finance and themes, synthetic business demo; all gated for production.
- Historical note 2026-11-17: requested guarded deployment with Neon backup and AppSail verification; **no independently verified completion** documented here.
- Historical note 2026-11-22/23: unresolved dashboard click/sign-in complaint and request for additional code-centric diagnosis.
- 2026-11-29 audit: `main` is still SQLite legacy, marketplace branch diverged (201 ahead/8 behind); do not merge blindly.

**Final mandate to Claude:** Continue the actual PostgreSQL-backed TaskHarbor application without losing worker data or financial records. Audit before edits; test before merging; seek approval for high-impact business/production decisions; report what is verified rather than what is merely planned.
