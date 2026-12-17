This File is under use
Claimed by: ChatGPT GPT-6 (TaskHarbor parallel execution session) | Claimed at: 2026-12-11T05:34:10Z
# Phase Six — Treasury, Funding, Earnings, Withdrawals and Accounting

## Purpose
Define a reliable financial model for client funding, campaign obligations, member earnings, platform revenue, withdrawals and reconciliation. Protect restricted campaign funds and member liabilities.

## Goals
- Establish one coherent source of financial truth.
- Distinguish client money, TaskHarbor treasury, operating funds and member liabilities.
- Ensure campaigns cannot authorize unfunded work.
- Ensure rewards and payouts are idempotent, traceable and reconcilable.
- Define who can initiate, approve, execute and reconcile financial actions.

## Milestones

### 1 — Money movement map
Draw every flow from client/partner payment to campaign allocation, task reservation, member reward liability, withdrawal request, provider dispatch, confirmation, refund, credit, reversal and platform fee. Identify legal entity, account/provider, custody/control, timing and evidence at every step.

### 2 — Accounting model
Specify double-entry or otherwise legally/accountingly approved ledger model, currency/minor-unit rules, chart of accounts, transaction types, immutable entries, reversals, reconciliation, period close and reporting. Distinguish:
- restricted client/partner campaign funds;
- TaskHarbor treasury and own-funded campaigns;
- member payable liabilities;
- platform fees/revenue;
- operating expenses;
- pending/held/available/withdrawn member balances.
Do not call accounting buckets escrow or claim separate bank accounts without evidence.

### 3 — Campaign budget and solvency
Define funded, reserved, committed, submitted-pending-review, approved-unpaid, paid, refunded and remaining amounts. Reserve capacity atomically before claim. Unpaid future installments are not funds. Stop new claims when capacity is insufficient. Define treatment of chargebacks, reversals, provider failures and campaign closeout.

### 4 — Client payment and installment rules
Specify payment methods, verification evidence, reconciliation, deposits, installment schedule, due dates, reminder rules, extension, late fees and funding holds. Apply the 17 December 2026 Owner decision overlay below for the 2%/2.5%/3% per-installment sequence and third-default pause; legal review remains mandatory before contractual use or charging. Do not invent other values or automatically resume without verified settlement.

### 5 — Member earnings and withdrawal
Define approval-to-ledger posting, hold policy, available balance, minimums/fees, request reservation, destination verification, maker-checker, payout batches, dispatch, uncertain result, failed/reversed payment, member notification and support appeal.

### 6 — Client refunds, credits and cancellation settlement
Define unused funds choice, client refund versus credit, cancellation fee, taxes/provider fees, unresolved submissions, reserves, chargeback and dispute treatment. Never deduct fees from member rewards.

### 7 — Financial dashboards and reconciliation
Define Owner treasury view, Finance workbench, client-facing finance summary and member earnings page. Every metric needs formula, source, currency, timestamp and status meaning. Client views only show their own financial relationship and aggregate participant spend.

### 8 — Financial controls and testing
Define idempotency, concurrency, transaction boundaries, outbox/provider retries, approval limits, split-transaction detection, cash/liability reconciliation, backups and financial audit.

## Deliverables
Money-flow diagrams; chart-of-accounts/ledger specification; campaign solvency formula; payment/installment policy; member earnings and withdrawal state machine; refund/cancellation settlement rules; reconciliation procedures; financial permission/approval matrix; test catalogue.

## Acceptance criteria
No campaign can create unfunded obligations; no client can see member individual payout data; no member reward can be silently reduced; no duplicate credit or payment on retry; all financial actions are attributable and reconcilable; legal payment-custody review is complete before relevant implementation goes live.

## Development instruction
This phase is financial design, not permission to initiate real payments, connect paid services or alter real balances.


## Execution record — 11 December 2026

**Status: IN PROGRESS — design deliverable drafted; approvals and final handover outstanding.**

### Claim and parallel authorization
- Claimed Phase Six after checking the phase queue. Phase Two, Three, Four and Five were already marked in use by other TaskHarbor execution sessions and were not modified or taken over.
- The Owner explicitly authorized parallel phase execution. Phase Six is proceeding from the completed Phase One product/operating model and records cross-phase dependencies for reconciliation with Phases Two, Three, Five, Seven, Eight and Nine.

### Work completed so far
- Read the repository queue and instructions, Phase Six brief, Phase One product definition, current policy draft, admin architecture/implementation plan, master TODO, TaskHarbor product blueprint, handoff and relevant legacy SQLite financial code/schema.
- Created `PHASES/DELIVERABLES/FINANCIAL_MODEL_AND_TREASURY_SPEC.md` with the funding flow, accounting account groups and illustrative journals, campaign solvency/free-capacity formula, installment rules, member earning and withdrawal state machine, refunds/cancellation/chargebacks, reconciliation, dashboard metrics, financial separation-of-duties matrix, future test catalogue, current implementation audit and Owner/accountant/legal decision register.
- Updated `TODO.md`, `TaskHarborplan.md` and `UPDATES.md` with the Phase Six status and canonical deliverable link.
- Preserved the confirmed flat USD 0.01 referral reward per qualifying approved email task at all times, historical referral records, 72-hour hold/final approval, immutable financial history, and the distinction between ledger display currency and USD settlement in the inspected legacy code.

### Safety and verification
- Documentation/design only. No application code, database, live member/client/financial record, balance, withdrawal, provider integration, paid service or production deployment was changed.
- No automated application tests were run because Phase Six currently produces financial design requirements and explicitly does not authorize payment implementation.
- The specification distinguishes observed legacy SQLite behavior from unverified hosted Catalyst/Neon behavior. It does not claim the current implementation has a campaign-funding subledger, full double-entry general ledger, maker-checker, provider payout integration or reconciled custody model.
- Ugandan advocate review of the actual funds flow and payment-service regulatory status, qualified accountant approval of accounting treatment, and Owner approval of all fees/thresholds remain mandatory open gates.

### Remaining work
- Reconcile policy and commercial decisions with active Phases Two and Three; reconcile role/approval procedures with Phase Five.
- Complete owner/accountant/legal decision review, update any resulting conflicts, complete acceptance/handover review, and record final evidence before marking this phase complete.

## Owner decision incorporation — 17 December 2026

This supplement is the current Owner-policy overlay for O-03–O-09 and O-18. It supersedes older conflicting proposals in this phase (including “2% only” and unresolved 2%/2.5%/3% wording) as product-policy direction, but does not waive legal, bank, accounting or Owner release gates. The ownership marker remains.

### Funding and interim account (O-03)
- Until a TaskHarbor business bank account exists, the selected interim arrangement is one existing personal bank account used exclusively for TaskHarbor transactions, with no personal spending mixed in and full accounting. It is not a company, trust, escrow or regulated client-money account. Bank permission and written Ugandan legal/accounting review are mandatory before material client funds are accepted.
- Do not build a proprietary payment provider. Crypto is not accepted initially. USD is standard client pricing/funding currency; UGX is local operating currency.
- Local clients: mobile money preferred; invoice in USD with UGX equivalent using a recorded reference exchange rate. Invoice validity 24 hours; after expiry recalculate/reissue. International clients: bank transfer preferred.
- Full pre-funding is default. Installments require prior approval; no unsecured credit. Work/claims proceed only against that campaign's own verified, cleared funding. Future unpaid installments are not capacity. No cross-client/campaign funding without express approval. No real-money member payout until financial release gates pass.
- Use traceable double-entry accounting; distinguish client campaign funds, TaskHarbor revenue/operating funds and member reward liabilities. Do not label ledger buckets escrow or infer legal custody status from bookkeeping labels.

### Commercial and installment policy (O-04–O-07)
- Revenue is hybrid: setup/management fee plus campaign commission, flexible by campaign size/complexity. Commission is earned on completed and approved member work, not deposits. Exact rates, minimum/cap, base definition, currency, tax and timing remain open; never deduct platform fees silently from member rewards.
- Deposits are risk/campaign-based, considering member reward obligations, complexity, expected uptake, reward rates, installment timing, initial costs and reserves. Disclose amount/schedule before acceptance; no unsecured obligations.
- Owner-selected one-time, non-compounded surcharge per overdue installment: first missed installment 2%; second 2.5%; third 3%. Apply only to that overdue installment amount, not total campaign balance.
- One extension per installment, up to 72 hours, requested before due date and effective only after express TaskHarbor approval.
- Third serious installment default triggers pause up to 14 calendar days. Resumption during pause requires verified/reconciled payment of the full remaining unpaid campaign funding balance. If unpaid after 14 days, end campaign through settlement; restart requires new application, review, agreement and funding.
- “Serious default,” notice/cure, active-task treatment and enforceability require advocate review before contractual publication or charging. No automatic fee collection is authorized.

### Cancellation and refunds (O-08/O-09)
- Existing UGX 5,000 cancellation fee and seven-calendar-day cancellation request window remain unconfirmed: evidence/base, insufficient-funds waiver and enforceability are open. Do not charge until Owner confirms and advocate approves.
- Refund/credit target is up to three business days after final settlement, reconciliation and approvals. Client chooses refund or account credit for unused campaign funds. External provider/bank delay remains pending with notice/reason logged. Clock start, provider fees, credit currency/expiry and chargeback treatment remain open.
- Member obligations must be settled/reserved first. No cancellation, refund or platform fee may be deducted from member-earned rewards.

### Tax (O-18)
- Members are independent platform participants by intended business model, not automatically employees; actual legal classification depends on facts and requires counsel review.
- Do not automatically deduct PAYE from every task reward. Record gross rewards and apply withholding only where law requires for payer, payee, payment category and TaskHarbor's withholding-agent status. Members remain responsible for applicable personal tax; TaskHarbor separately accounts for/pays its own taxes.
- Distinguish PAYE from withholding tax, VAT, EFRIS and non-resident rules. Confirm entity status, thresholds, payment categories and designated-agent obligations with a qualified Ugandan accountant/URA. Mobile-money withdrawal excise duty is not a substitute for income-tax analysis.

**Acceptance evidence:** update financial deliverable money-flow, ledger, solvency formula, installment state machine, fee/refund/cancellation treatment and tax interfaces to match this overlay; unresolved inputs remain blocked, not defaults. No payment rail, live balance change or money movement is authorized.
