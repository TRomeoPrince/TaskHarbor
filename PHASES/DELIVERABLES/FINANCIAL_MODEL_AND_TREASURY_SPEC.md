<!-- This File is under use -->
# TaskHarbor Financial Model, Treasury and Accounting Specification

**Phase:** Six — Treasury, Funding, Earnings, Withdrawals and Accounting  
**Status:** Working design deliverable; Owner, accountant and Ugandan advocate review pending  
**Prepared:** 11 December 2026 (Africa/Kampala)  
**Scope:** Financial rules and operational design only. This document does not authorize payment integration, live-money movement, schema changes, balance adjustments, production deployment or legal claims about custody/escrow.

## 1. Executive financial model

TaskHarbor must maintain a traceable relationship between (a) money actually received, (b) the campaign or platform source to which it is allocated, (c) work obligations created by member claims and accepted submissions, (d) approved member earnings, (e) withdrawals reserved and paid, (f) refunds/credits, and (g) platform fees and operating costs.

The system must never treat a campaign's headline budget, an unpaid installment, a member's pending reward, a member's available balance, a withdrawal request, and a completed external payout as the same kind of money.

**Core invariants**
1. Only cleared, verified funding may authorize new campaign work. A promised payment or future installment is not available cash.
2. Client/partner funds remain attributed to their agreed campaign purpose in the accounting records. Do not silently cross-fund campaigns.
3. TaskHarbor treasury contributions must be explicitly authorized and recorded; do not silently cover client shortfalls.
4. A member's accepted reward terms and legitimately earned reward are protected from client changes, cancellations, provider failures and disputes.
5. Pending review and held rewards are not withdrawable. Approval/hold conditions must be satisfied before posting a member earning.
6. A withdrawal request reserves funds; it is not proof that the member has been paid.
7. Historical financial entries are immutable through normal application actions. Correct errors with linked reversals/adjustments.
8. Every financial action is attributable, reasoned, timestamped, idempotent and reconcilable.
9. Client reporting is organization/campaign-scoped and shows aggregate participant spend only, never member identities, individual balances or payout destinations.
10. Accounting classifications do not prove legal segregation, trust status, escrow, safeguarding or payment-service authorization. Those require actual bank/provider mapping and qualified Ugandan advice.

## 2. Money movement map

### 2.1 Funding into TaskHarbor

| Source | Required evidence before allocation | Accounting treatment | Restrictions |
|---|---|---|---|
| Client campaign pre-funding | Invoice/agreement reference, payer and amount, currency, provider/bank reference, cleared settlement evidence, campaign allocation approval | Record cash/settlement asset and a campaign-specific client funding liability or other accountant-approved balance | Not available on initiation/pending status; cannot be allocated to another client's campaign |
| Approved client installment | Approved written schedule, verified deposit, each later cleared receipt | Same campaign-specific tracking; unpaid future installments remain receivable/contractual commitment, not cash capacity | Stop new claims if cleared capacity is insufficient; overdue does not automatically erase existing member obligations |
| Partner/provider funding | Partner agreement, purpose, amount, settlement evidence, reconciliation reference | Separate partner-source balance and campaign allocation | Provider promise/callback alone is not settlement evidence unless agreement defines it as such and it is independently verified |
| TaskHarbor treasury funding | Owner-approved contribution, source account, campaign, amount and authorization record | Transfer from unrestricted treasury to the designated campaign funding record; classify expense/advance/contribution per accountant-approved policy | No implicit subsidy, cross-client transfer or undocumented top-up |

### 2.2 Work and member obligation

1. Campaign passes client/purpose/risk checks, pricing/contract approval, funding verification and internal publication QA.
2. Task Operations sets funded capacity and publishes exact task/work-unit terms.
3. Claim transaction checks eligibility, capacity and available campaign funding atomically.
4. Claim creates a contingent work commitment/reservation under the accepted terms. It is not yet an earned member payable.
5. Submission enters review. Pending-review exposure is reserved against campaign capacity; it is not a member wallet credit.
6. A valid approval creates a member earning liability under the applicable reward policy.
7. Where a hold applies, the reward remains held until the required final confirmation. For the existing manual-telegram workflow, the current rule is a 72-hour hold from the admin action and final admin confirmation of upstream approval; elapsed time alone never releases funds.
8. Final release posts the earning once. Denial posts no earning. Correction/resubmission preserves the evidence history and does not create duplicate earnings.
9. Referral reward is a separate liability/ledger event and must not be conflated with the worker's task reward.

### 2.3 Withdrawal and settlement

1. Member requests a quote for an eligible amount and supported destination/method.
2. Server checks available USD balance, exchange-rate freshness, currency precision, fees and minimums.
3. A quote is single-use, user-bound and time-limited. It fixes the USD debit and the disclosed local-currency estimate/rate snapshot for the agreed quote window.
4. On confirmation, one transaction revalidates the quote and balance, creates a withdrawal request and reserves the USD amount.
5. Finance verifies destination, eligibility, duplicate requests, risk flags and delegated approval limits.
6. Authorized payout execution occurs through an approved manual process or later authorized provider integration.
7. Provider/bank confirmation is matched to the request. Only verified successful settlement becomes Paid.
8. Failure/return/cancellation releases the reservation through a linked compensating entry; it does not silently delete the request or original reserve.
9. Uncertain provider outcomes remain in an exception state until reconciled. Do not retry blindly where the first payout may have succeeded.

### 2.4 Cancellation, refund and closeout

Stop new claims first. Identify active claims, submitted work, pending review, approved unpaid rewards, withdrawals already in progress, provider/chargeback exposures, taxes/fees and other contractual obligations. Settle valid member obligations and preserve reserves for unresolved work before calculating any client refund or credit. Refund or credit unused campaign funds according to the client's documented choice and agreement. Record cancellation charges as separate entries only after legal/Owner approval; never deduct them from member rewards.


### 2.5 Money movement overview

```mermaid
flowchart TD
  A[Client / partner / approved treasury source] --> B[Receipt and authority verification]
  B -->|Cleared and allocated| C[Campaign funding subledger]
  B -->|Pending / disputed| X[Unmatched or at-risk suspense]
  C --> D[Capacity and reservation check]
  D -->|Sufficient| E[Task claim / work unit]
  D -->|Insufficient| H[Stop new claims and open funding case]
  E --> F[Submission and human review]
  F -->|Correction / pending| R[Retain obligation reserve]
  F -->|Denied| G[Release reserve after terminal review]
  F -->|Approved with hold| I[Held member obligation]
  I -->|Final approval| J[Post member earning once]
  J --> K[Member available balance]
  K --> L[Withdrawal quote and atomic reserve]
  L --> M[Finance review and authorized dispatch]
  M -->|Verified settlement| N[Paid and reconciled]
  M -->|Failed / returned| O[Release reserve by linked reversal]
  C --> P[Closeout: member obligations, refunds / credits, fees]
  N --> P
  X --> Q[Reconcile receipt / chargeback / dispute]
  Q --> C
```

The diagram is a control-flow summary, not a representation of an existing payment integration or a legal custody structure.

## 3. Accounting model and chart of accounts

### 3.1 Recommended accounting basis

Use a balanced journal/subledger model as the target design, subject to approval by a qualified accountant familiar with the contracting entity and actual custody arrangement. If the accountant selects a different compliant model, the implementation must still provide immutable, reconcilable source records and a clear liability/cash bridge.

Each journal transaction must balance by currency:
- total debits = total credits;
- each line carries transaction ID, source event, campaign/client/member where relevant, currency, amount in integer minor units, effective/created timestamps, actor/system source, reason code and idempotency key;
- reversals reference the original transaction and preserve both records;
- currency conversion is represented by explicit rate, source, timestamp, rounding and any fee/FX gain or loss.

Do not mix USD and UGX in one arithmetic balance. Maintain currency-specific subledgers and explicit conversion transactions.

### 3.2 Proposed account groups

| Group | Example accounts | Purpose |
|---|---|---|
| Assets | Operating bank/payment balance; payout clearing; provider receivable; approved client receivable; cash-in-transit | What TaskHarbor or its contracting entity actually controls or is owed |
| Campaign funding liabilities / restricted-purpose balances | Client campaign funds by client/campaign; partner campaign funds by partner/campaign | Unspent funds subject to campaign agreement and settlement choice; not a legal escrow claim |
| Member liabilities | Member payable by member/currency; member payout reserve; referral payable; approved-unpaid reward liability | Amounts owed to members/referrers and the status of withdrawal reservations |
| Platform income | Setup/publishing fee; management fee; commission; approved service revenue | Platform revenue recognized only under accountant-approved contract/accounting rules |
| Expenses / cost of service | Member reward cost; provider cost; payment fees; refund/chargeback expense; operating costs | Cost attribution and contribution margin |
| Clearing / suspense | Unmatched receipts; unmatched provider payouts; unidentified refunds; FX clearing | Temporary exceptions requiring ownership and ageing; never a place to hide unexplained differences |

The exact account codes, revenue-recognition timing, client-fund liability classification and treatment of TaskHarbor-funded campaigns require accountant approval.

### 3.3 Illustrative journal entries (not final tax/accounting advice)

| Event | Debit | Credit |
|---|---|---|
| Cleared client pre-funding received | Cash / settlement asset | Client campaign funding liability — campaign |
| Cleared partner funding received | Cash / settlement asset | Partner campaign funding liability — campaign |
| Approved TaskHarbor contribution allocated | Campaign contribution/expense or inter-fund transfer account, as accountant directs | Treasury cash / approved source |
| Member reward becomes payable | Campaign reward cost / relevant funding liability allocation | Member payable — member |
| Referral reward becomes payable | Referral expense / relevant campaign cost | Referral payable — referrer |
| Member withdrawal reserved | Member payable — available | Member payout reserve / withdrawal payable |
| Successful payout confirmed | Member payout reserve / withdrawal payable | Cash / payout clearing |
| Failed payout, funds returned | Cash / payout clearing | Member payout reserve / withdrawal payable; then reclassify to member payable available |
| Client refund approved and paid | Client campaign funding liability | Cash / settlement asset |
| Platform fee earned under contract | Client campaign funding liability or client receivable | Platform fee revenue |
| Correction of an erroneous posting | Original account(s), via linked reversal | Counter-entry account(s), via linked reversal |

These examples show the control logic only. Exact recognition and presentation must follow the approved accounting policy and actual legal arrangement.

## 4. Campaign capacity and solvency guard

### 4.1 Required balance buckets

For each campaign and currency, expose separately:

- **Agreed budget:** maximum commercial scope, not proof of payment.
- **Funded/cleared:** actual settled funds allocated to the campaign.
- **Receivable/installments due:** contractual amounts not yet cleared; excluded from claim capacity.
- **Reserved:** amounts reserved for valid active claims/work units not yet submitted.
- **Submitted-pending-review:** expected reward exposure for submitted work awaiting a decision.
- **Approved-unpaid:** member rewards approved but not yet settled.
- **Paid:** member/provider costs actually paid/settled.
- **Refund-reserved:** amount that must remain available for a pending client refund/credit or cancellation settlement.
- **Risk/chargeback reserve:** specifically justified reserve for a disputed receipt, chargeback or uncertain provider event.
- **Fees/other costs:** approved campaign costs payable from the campaign under the agreement.
- **Free capacity:** cleared funds not already required for any of the above obligations.

### 4.2 Capacity formula

For one campaign and one settlement currency:

`FreeCapacity = ClearedAllocatedFunds - ActiveClaimReserve - PendingReviewReserve - ApprovedUnpaidRewards - RefundReserve - RiskReserve - UnpaidApprovedCampaignCosts`

Paid/disbursed amounts are already removed from cleared available cash and must not be subtracted a second time. If the accounting system reports gross lifetime funding instead of current cash, subtract paid costs/disbursements exactly once in the bridge to current available cash.

A new claim may be accepted only if:
- campaign is in a claim-enabled state;
- member/task eligibility and Operations limits pass;
- slot/work-unit capacity is available;
- the full worst-case reward and attributable unavoidable cost can be reserved;
- no funding hold or legal/risk block applies.

Reservation and claim allocation must be one atomic database transaction. Concurrent claims must not spend the same capacity. Release a reservation only after a recorded terminal outcome that proves no member obligation remains. Submitted work is not released merely because its task deadline passed.

### 4.3 Insufficient funding

- Block new claims before free capacity becomes negative.
- Preserve existing accepted terms and assess existing submissions fairly.
- Notify Finance, Task Operations and Client Success; open a funding exception linked to campaign.
- Client default does not automatically cancel or reject member work.
- Do not use another client's funds or an undocumented treasury top-up.
- Resume only after cleared funding and a recorded capacity recalculation/approval.

## 5. Client payment and installment rules

### 5.1 Defaults preserved from the current policy draft

- Client and partner funding is pre-funded by default.
- Installments require explicit TaskHarbor approval and a verified upfront deposit.
- Every installment agreement must state total amount, deposit amount/percentage, each installment amount, fixed due date or objective milestone, time zone, payment window, fees, and consequences.
- Unpaid future installments are not campaign funds and do not authorize new claims.
- Owner-selected extension: one request per installment, up to 72 hours, submitted before the due date and effective only after express TaskHarbor approval; it is not automatic.
- SUPERSEDED 17 December 2026: the Owner selected one-time, non-compounded surcharges of 2%, 2.5% and 3% on the first, second and third overdue installment amounts respectively, not the total campaign balance. The separate pre-due-date extension is up to 72 hours and requires express approval. These terms remain blocked from contractual publication/charging pending Ugandan advocate review. See the dated Owner decision alignment addendum below.
- At 72 hours overdue, assess campaign funding capacity. Do not automatically pause already-funded work if capacity remains sufficient; stop new claims whenever capacity is insufficient.
- Owner-selected third serious installment default: pause up to 14 calendar days; resumption requires verified/reconciled payment of the full remaining unpaid campaign funding balance. If unpaid after 14 days, end by settlement; restart requires a new application/review/agreement/funding. Advocate review must define serious default, notice/cure and active-task treatment before publication.
- Exact prices, minimum deposits, caps, taxes and provider fees remain Owner/accountant decisions.

### 5.2 Receipt verification

A receipt is not verified merely because a client uploads a screenshot. Record payer, amount, currency, destination account/provider, provider reference, received/settled timestamp, fees withheld, net amount, verifier, evidence source and campaign allocation. Prefer direct provider/bank statement or authenticated provider event where available. If manual verification is used, require an independent second check for material amounts or exceptions.

### 5.3 Invoice and fee controls

- Quote fees before client commitment; identify fixed fees, commission base, taxes and third-party costs separately.
- Do not deduct a fee from member reward or silently consume campaign reward capacity.
- Define whether fees are payable upfront, on milestones or after delivery; exact timing is unresolved.
- Invoice, receipt, credit note and refund must be distinct document/event types with unique references.
- Do not recognize unearned fees as revenue solely because funds arrived.

## 6. Member earnings, holds and withdrawal state machine

### 6.1 Reward lifecycle

| State | Meaning | Member display | Financial treatment |
|---|---|---|---|
| Accepted/claimed | Member accepted disclosed work terms | Active task and reward terms | Contingent campaign commitment/reserve; not earned wallet credit |
| Submitted/pending review | Evidence received, decision pending | Pending review | Campaign exposure reserve; not withdrawable |
| Correction requested | More work/evidence requested under original terms | Needs correction | Keep obligation/reserve visible internally; preserve evidence/history |
| Approved/held | First approval occurred but required hold/final confirmation is outstanding | Held | Held liability/reserve; not withdrawable |
| Released/earned | All applicable conditions satisfied and final approval recorded | Available or subject to withdrawal eligibility | One immutable member earning credit |
| Rejected/denied | Valid rejection under pre-disclosed criteria | Rejected with reason and appeal route | Release task reserve only after valid terminal decision; no earning credit |
| Appealed | Member challenges a decision | Appeal in progress | Preserve relevant reserve where a valid obligation remains unresolved |

For the existing manual-telegram workflow: 72-hour hold begins at the admin action; time alone never pays; final admin confirmation of upstream approval after the hold creates the earning; denial never credits held funds. Existing previously credited balances are not retroactively frozen. Any category-specific future workflow must specify whether that hold applies before publication.

### 6.2 Wallet definitions

- **Pending review:** estimated rewards for submissions not yet approved; not in available balance.
- **Held:** approved/conditionally approved rewards awaiting required final confirmation/hold completion; not available.
- **Available:** posted member credits less withdrawal reservations and valid reversals, subject to method minimums and restrictions.
- **Requested/reserved:** amount removed from available balance and attached to an open withdrawal request; not yet paid.
- **Paid/withdrawn:** amount supported by verified external settlement evidence.
- **Lifetime earned:** cumulative approved earning and eligible referral credits, shown separately from cash paid.
- **Failed/reversed:** a payout that did not settle or was returned; reservation is released by linked accounting entries, with status/history preserved.

Wallet labels must define whether they are gross cumulative or current net values. The client portal may show only aggregate campaign participant spend, never these individual member wallet details.

### 6.3 Withdrawal state machine

`Draft → Quoted → Requested/Reserved → Finance Review → Approved for Dispatch → Dispatch Pending → Paid`

Exception branches:
- `Finance Review → Risk Hold → Cleared or Rejected`
- `Dispatch Pending → Outcome Unknown → Reconciled Paid or Failed/Returned`
- `Requested/Reserved → Rejected/Cancelled → Reservation Released`

Required transitions:
- Quote: server computes amount using a supported currency, minor-unit precision and rate snapshot; quote is user-bound, single-use and expires.
- Request: atomically revalidate quote and available USD; reserve funds exactly once.
- Review: validate member identity/destination changes, method eligibility, minimums, duplicate request, risk case and approval authority.
- Dispatch: record provider/manual channel, batch/reference, amount/currency, destination fingerprint, initiator and execution time. Never store secrets or expose destination to clients.
- Paid: only after provider/bank confirmation or documented manual evidence reviewed under the approved procedure.
- Failure: preserve failed request, record provider result/reason and release reserved amount once.
- Unknown outcome: freeze retry until the first attempt is reconciled; prevent double payment.
- Appeal: member may challenge a delay, fee, failure or rejection through Finance/Support; Support cannot change the ledger.

The existing 72-hour task approval hold is not a universal payout processing SLA. No payout timing promise is approved here.

### 6.4 Existing withdrawal/display behavior to preserve during design

The legacy SQLite implementation stores ledger amounts as integer USD cents. Withdrawal quotes are user-bound, single-use, expire after five minutes, snapshot a rate, and settle in USD; current quote fee is zero. The confirmation transaction rechecks balance, creates a request and posts a negative withdrawal-reserve entry. Admin processing is manual: a request is marked paid with a reference or rejected with a compensating refund. The public payout feed contains only paid requests and masks destination details. The UGX 1,000 mobile-money minimum / smaller-amount airtime notice is a documented manual policy, not proof of an integrated rail.

These are observed legacy implementation behaviors, not proof that the hosted Catalyst/Neon branch or production environment uses the same code or database. Preserve the current behavior until a verified migration plan authorizes a change.

## 7. Refunds, credits, cancellation and chargebacks

### 7.1 Client refund/credit order

1. Freeze new claims and calculate remaining funded capacity.
2. Preserve active accepted work and resolve submissions/appeals under published criteria.
3. Reserve for member rewards already earned, valid submitted work awaiting review, payout requests in flight, provider/chargeback exposures and taxes/fees.
4. Reconcile all receipts, fees, prior refunds and credits.
5. Present the client with the remaining refundable/creditable amount and calculation.
6. Obtain the required client choice and authorized TaskHarbor approval.
7. Issue a refund or account credit with unique reference and linked source entries.
8. Reconcile provider/bank result; keep refund pending until verified.
9. Close campaign only when obligations and exceptions are resolved or formally carried forward.

### 7.2 Cancellation policy values currently in draft

- Client cancellation request window: seven calendar days from recorded mutual campaign-agreement timestamp; later requests only for exceptional documented consideration.
- Proposed cancellation fee: UGX 5,000, only from remaining client funds after member obligations are protected; never from member earnings.
- If funds cannot cover the fee, no member reward may be reduced to make up the shortfall. Waiver/shortfall treatment remains unresolved.
- Refund or account credit is selected by the client for unused campaign funds.
- Standard pause maximum is 14 calendar days; exceptional extension requires approval and record.
- These terms are not ready for publication until Owner and Ugandan advocate approval, including enforceability, tax/provider fees and statutory rights.

### 7.3 Chargebacks and disputed receipts

- Mark disputed receipts as at-risk; do not treat unsettled/reversed funds as available.
- Stop new claims where free capacity would otherwise be insufficient.
- Preserve member obligations already validly earned; do not claw back member rewards merely to absorb a client chargeback.
- Open a case with receipt, provider evidence, affected campaign, amount, deadlines and owner.
- Reconcile provider reversal and any legally recoverable client debt separately.
- No automatic cross-campaign transfer or indiscriminate member deduction.

## 8. Reconciliation and financial reporting

### 8.1 Daily/periodic reconciliation

Finance should reconcile:
1. Bank/payment-provider opening and closing balances by account/currency.
2. Cleared client receipts to invoices, clients and campaign allocations.
3. Partner receipts and provider settlements to partner statements.
4. Campaign funded, reserved, committed, pending, approved-unpaid, paid, refund-reserved and remaining values.
5. Member earning liabilities to immutable ledger entries and approved submission decisions.
6. Withdrawal requests/reserves to payout batches, provider confirmations, bank statements and member history.
7. Refunds, credits, fees, chargebacks, reversals and FX differences.
8. Referral awards to qualifying task events, one-cent rule, hold/final release and historical carry.
9. Suspense/unmatched items, each with named owner, age, reason and resolution deadline.

A reconciliation is complete only when differences are explained and signed off; unexplained differences are not silently written off. Preserve the source statement, import/version, matching result, exception, resolution and reviewer.

### 8.2 Dashboard metrics

| Metric | Definition / formula | Source of truth | Audience |
|---|---|---|---|
| Cleared campaign funding | Sum of settled receipts/contributions allocated to campaign, net of verified refunds/reversals | Receipt/allocation journal | Finance, Owner; client sees own campaign |
| Free campaign capacity | Cleared allocated funds less active claim, pending review, approved-unpaid, refund, risk and unpaid approved-cost reserves | Campaign subledger/reservation ledger | Task Ops, Finance, Owner |
| Active claim reserve | Sum of maximum approved reward/cost for live unsubmitted claims | Claims + campaign reward policy | Finance, Task Ops |
| Pending-review exposure | Sum of expected payable reward for submitted work not terminally decided | Submission + reward terms | Finance, Moderation |
| Approved-unpaid member liability | Sum of released earning obligations not yet paid/reserved | Member subledger | Finance, Owner |
| Member available balance | Posted credits less reserves and valid reversals, per member/currency | Member subledger | Member; authorized Finance |
| Withdrawal reserve | Open requested/approved/dispatch-pending amounts not yet paid or released | Withdrawal subledger | Member, Finance |
| Paid participant spend | Verified settled member/provider payouts attributable to campaign | Payout confirmation + campaign allocation | Client aggregate; Finance; Owner |
| Refund outstanding | Approved refunds not yet externally settled | Refund register | Client (own account), Finance |
| Platform revenue | Fees recognized under approved accounting policy, excluding pass-through campaign funding | General ledger | Owner, Finance |
| Unreconciled difference | Statement balance minus matched internal balance, by account/currency | Reconciliation | Finance, Owner |
| Referral liability | Approved eligible referral awards not yet paid/withdrawn, preserving USD 0.01 per qualifying approved email task | Referral award register + ledger | Member own view, Finance |

Every metric must carry currency, as-of timestamp, status, time zone and formula/version. Do not add unlike currencies without explicit conversion. No estimated or mock figure may be labeled actual.

### 8.3 Client reporting boundary

Clients may see their own invoices, receipts, fees, funding, refunds/credits, campaign budget, aggregate approved rewards and aggregate participant amounts actually paid. Never show member names, emails, individual balances, payout destinations, withdrawal status by person, staff finance actions, internal ledger entries, private evidence or other clients' information.

## 9. Financial permissions and separation of duties

| Action | Preparer / initiator | Approver | Executor / recorder | Prohibited combination |
|---|---|---|---|---|
| Verify incoming receipt | Finance specialist | Second checker for high-risk/material receipt per approved threshold | Finance records allocation | Initiator cannot self-approve a material exception |
| Allocate client/partner funding | Finance specialist | Finance head or delegated approver | Finance records campaign allocation | No cross-client allocation without documented authority |
| Approve TaskHarbor treasury contribution | Finance prepares request | Owner / explicitly delegated approver | Finance records transfer | Requester cannot self-approve |
| Configure campaign budget/capacity | Task Operations prepares | Finance confirms funding; authorized campaign approver publishes | Task Operations configures | Task Ops cannot create funds or alter member ledger |
| Review task evidence | Moderator | Independent appeal reviewer where required | Moderation records decision | Moderator cannot execute payout or edit ledger |
| Post normal approved earning | System event from authorized final approval | Policy-defined approval workflow | System posts idempotently; Finance monitors | Staff cannot manually duplicate a normal earning |
| Request withdrawal | Member | Finance under delegated limits; maker-checker for designated cases | Finance executes payment | Moderator/Support cannot approve or execute payout |
| Execute payout batch | Finance initiator | Independent Finance approver / delegated second checker | Authorized Finance executor | Same person cannot initiate and approve a controlled batch |
| Manual ledger adjustment | Finance prepares linked adjustment | Independent approver; Owner above limits | System records linked reversal/adjustment | No delete/edit of historical transaction |
| Refund/credit | Finance prepares settlement | Authorized approver under threshold | Finance executes and reconciles | Client Success/Support cannot change ledger |
| Reconciliation sign-off | Finance reconciler | Different reviewer/head for material periods/exceptions | Finance archives evidence | Reconciler should not approve their own unresolved adjustment |
| Permission to perform finance actions | Owner/authorized grantor | As required by permission policy | Security records grant and expiry | Department heads cannot grant authority above their ceiling |

All monetary thresholds, cumulative limits, daily/batch caps, emergency powers and maker-checker exceptions remain unapproved and must be configured only after Owner approval. Never infer a dollar threshold from historic examples.

## 10. Financial control and test catalogue

The following scenarios are acceptance requirements for future implementation. They are not represented as executed tests in this documentation-only phase.

### Funding and campaign solvency
- Pending/unverified receipt does not increase cleared capacity.
- An unpaid future installment cannot authorize a claim.
- Two concurrent claims cannot reserve the same remaining funds.
- A campaign cannot publish or increase budget beyond verified funding.
- Active claim, pending review, approved-unpaid and refund reserves are each counted once.
- Client A funds cannot cover Client B; TaskHarbor top-up requires explicit approval.
- Insufficient capacity blocks new claims but does not erase accepted member terms.

### Member earnings
- Pending/held amounts are not withdrawable.
- Hold timer alone never posts earnings; required final approval is recorded.
- Duplicate approval/callback/retry cannot create duplicate earning.
- Correction/resubmission preserves evidence and cannot double-credit.
- Rejection/denial posts no earning; appeal remains available.
- Existing credited balances and historical awards are not retroactively changed.
- Referral reward is exactly USD 0.01 per qualifying approved email task, including after day 30, and posts only at required final release; historical fractional carry is preserved.

### Withdrawal and payout
- Quote is user-bound, single-use, expires, snapshots rate and checks supported minor-unit precision.
- Concurrent withdrawal requests cannot overspend available balance.
- Reservation occurs once and is visible separately from paid.
- Destination change triggers verification/risk review.
- Paid status requires verified settlement evidence.
- Unknown provider result prevents duplicate retry until reconciled.
- Failed/rejected payout releases reserve once; repeated failure callback cannot double-refund.
- Public payout feed excludes requested/failed withdrawals and masks private destination details.
- Client endpoints cannot retrieve individual member wallet/payout details.

### Refunds, adjustments and reconciliation
- Refund cannot exceed available client balance after valid member obligations/reserves.
- Client refund/credit choice is recorded and linked to settlement.
- UGX 5,000 fee and any 2% surcharge remain disabled/unpublished until approved.
- Reversal is linked to original entry; historical record is never edited/deleted.
- Reconciliation identifies unmatched receipt, duplicate payout, missing provider confirmation, FX rounding and ledger/cash mismatch.
- Every manual adjustment requires actor, reason, evidence, approver where required and audit reference.

## 11. Current implementation audit and gaps

### Observed in the inspected `main` SQLite code
- `schema.sql` stores tasks, submissions, withdrawals, ledger entries, moderation holds, quotes and withdrawal details; ledger amounts are integer USD cents.
- `store.js` derives available wallet amount from the signed sum of ledger entries; pending and held are separately calculated from task/submission/moderation state.
- `workflow.js` starts the existing 72-hour hold and posts an earning only on final approval, inside a transaction; a unique earning index prevents duplicate task credits.
- `features.js` creates five-minute single-use user-bound withdrawal quotes with a rate snapshot, USD settlement and currently zero fee; withdrawal confirmation rechecks available balance and records a negative reserve entry atomically.
- Admin payout handling is manual in `server.js`: status is changed to paid with a reference, or rejected with a compensating refund entry. This code path does not prove that an external payment was actually delivered unless the manual process verifies it.
- The public payout feed includes only paid requests and masks destination information.
- Referral logic in `community.js` uses integer USD millionths, unique per-task award records and fractional carry. Current policy is flat USD 0.01 per qualifying approved email task at all times, subject to final release; preserve historical records.
- Exchange-rate data is used for display/quote estimates; USD remains the ledger/settlement unit in this legacy path.

### Not established by this audit
- The legacy SQLite `main` branch is not proof of the active Catalyst AppSail source revision or its private Neon `DATABASE_URL`.
- No live bank/payment-provider statement, account custody structure, client receipt, provider payout integration or settlement evidence was accessed in this phase.
- No live balance, withdrawal, member record, database, schema or provider configuration was changed.
- Existing tables are not a complete campaign-funding subledger or balanced general ledger. No claim is made that the current implementation already meets this target specification.
- Current withdrawal state handling is a minimal manual workflow, not a complete maker-checker, unknown-outcome, batch or reconciliation system.

## 12. Owner, accountant and legal decisions required

| ID | Decision / evidence needed | Proposed owner | Gate |
|---|---|---|---|
| F-01 | Confirm contracting legal entity, bank/payment accounts, account holder and actual custody/control flow | Owner + Ugandan advocate | Before accepting client money |
| F-02 | Accountant approval of chart of accounts, journal model, revenue recognition, campaign-fund liability classification and reporting basis | Owner + qualified accountant | Before financial implementation |
| F-03 | Confirm whether TaskHarbor's actual flow constitutes a regulated payment service, money transfer, e-money, payment system participation or another regulated activity | Ugandan financial-regulatory advocate | Before handling/marketing funds |
| F-04 | Confirm bank/provider contracts, settlement finality, fees, chargeback and refund behavior | Finance + Owner | Before accepting or paying real funds |
| F-05 | Approve supported payout methods, countries, minimums, fees, FX source, rate-age limit and member disclosure | Owner + Finance + counsel | Before member terms/withdrawals |
| F-06 | Approve campaign deposit formula, installment eligibility and due-date/time-zone rules | Owner + Finance | Before client contracting |
| F-07 | Obtain Ugandan advocate review of Owner-selected 2%/2.5%/3% non-compounded per-overdue-installment surcharges, approved pre-due-date 72-hour extension, third-serious-default 14-day pause, notice/cure and active-task settlement | Owner + Ugandan advocate | Before client agreement or charging |
| F-08 | Confirm UGX 5,000 cancellation fee enforceability, tax treatment and insufficient-funds waiver/shortfall handling | Owner + Ugandan advocate | Before cancellation charges |
| F-09 | Set fee schedule, commission base, currency, minimum/cap, tax and timing | Owner + accountant | Before client quotes |
| F-10 | Approve payout approval thresholds, cumulative/daily/batch limits, maker-checker and emergency authority | Owner | Before staff payout operations |
| F-11 | Confirm reconciliation frequency, close calendar, materiality, reviewer and record-retention period | Finance + accountant + counsel | Before operational launch |
| F-12 | Decide treatment of provider FX, payout fees, failed fees, rounding and FX gains/losses | Owner + accountant | Before multi-currency settlement |
| F-13 | Define member payout destination verification and changes, risk hold triggers, appeal and failed-payment timelines | Finance + Trust & Safety + counsel | Before payout release |
| F-14 | Confirm campaign-level TaskHarbor contribution/advance approval and inter-campaign restrictions | Owner + accountant | Before any treasury funding |
| F-15 | Confirm tax/VAT/withholding/invoice obligations for client fees and member rewards | Ugandan tax adviser/accountant | Before invoicing/payment |

### Non-negotiable release reminders
- Ugandan advocate review of the actual funds flow and payment-service regulatory position is mandatory before client money handling or public release.
- Qualified accountant approval is required before selecting the definitive ledger/accounting treatment.
- Do not call funds escrowed, safeguarded or segregated without proof and legal basis.
- Do not activate real payments, paid services, migrations or production release as part of this phase.

## 13. Handover to dependent phases

- **Phase Two:** reconcile client funding, refunds, installment/late-charge terms, member reward obligations, payment-provider responsibilities, tax and regulatory clauses with the legal agreement pack.
- **Phase Three:** use the capacity formula, funding stages, fee transparency, cancellation settlement and campaign closeout rules in the commercial lifecycle and pricing calculator specification.
- **Phase Five:** apply maker-checker, Finance duties, role separation, approval ceilings and reconciliation ownership to staff permission/SOP design.
- **Phase Seven:** expose only client-scoped financial records and aggregate participant spend; use the metric definitions in Section 8.
- **Phase Eight:** connect suspicious payment patterns, payout holds, investigation evidence and appeals without automated member balance deductions.
- **Phase Nine:** enforce immutable financial audit events, idempotency, secure provider credentials, backup/restore and incident controls.
- **Phase Ten/Eleven:** map current SQLite and hosted PostgreSQL financial models before schema design, migration, integration, QA or release. No implementation change is approved by this specification alone.

## 14. Acceptance checklist

- [x] Money movement stages and evidence requirements mapped at design level.
- [x] Financial concepts and proposed balanced accounting structure distinguished.
- [x] Campaign solvency buckets and free-capacity formula defined.
- [x] Client pre-funding and installment policy reconciled with unresolved terms preserved.
- [x] Member earnings, hold, wallet and withdrawal state machine defined.
- [x] Refund, cancellation, credit, chargeback and insufficient-funding protections documented.
- [x] Reconciliation process and financial metric dictionary defined.
- [x] Financial permissions, maker-checker and segregation of duties mapped.
- [x] Future implementation acceptance/test catalogue prepared.
- [x] Existing code behavior and unverified/absent controls documented without claiming production readiness.
- [ ] Owner approval of financial policy and delegated thresholds.
- [ ] Qualified accountant approval of accounting model.
- [ ] Ugandan advocate review of payment custody, regulatory status, fees, tax and agreement clauses.
- [ ] Implementation, isolated tests and migration/release verification — reserved for later phases and explicit approvals.

**Phase status:** Specification deliverable prepared. Phase Six is **not complete** while Owner/accountant/legal decisions remain open and final phase handover/documentation review is pending.

## Owner decision alignment — 17 December 2026 (O-03–O-09, O-18)

This dated overlay supersedes inconsistent earlier proposals as Owner product policy while preserving unresolved values and mandatory release gates.

### Funding source and campaign solvency
- Interim: one existing Owner personal bank account dedicated exclusively to TaskHarbor transactions, no personal spending mixed in, with full accounting. It is not a company/trust/escrow account. Confirm bank permission and obtain written Ugandan legal/accounting review before material client funds are accepted.
- No proprietary TaskHarbor payment provider; no crypto initially. USD is standard client pricing/funding currency; UGX is local operating currency. Local mobile money is preferred; invoice USD plus recorded UGX equivalent at reference FX, valid 24 hours then recalculate. International bank transfer preferred.
- Full pre-funding default; installments only by prior approval; no unsecured credit. Campaign work/claims are limited to that campaign's own verified, cleared funding. Future installments are not funds/capacity. No cross-client/campaign allocation absent express approval. No real-money payouts before release gates.
- Double-entry accounting separates client campaign funds, TaskHarbor revenue/operating funds and member reward liabilities. Bookkeeping labels do not create escrow or legal custody status.

### Commercial model and installment policy
- Hybrid setup/management fee plus campaign commission, flexible by campaign size/complexity. Commission is earned on completed and approved member work, not deposits. Exact rates, minimum/cap, base, currency, tax and timing remain unresolved. No silent deductions from member rewards.
- Risk-based deposit considers member reward obligations, complexity, expected uptake, reward rates, installment timing, initial costs and reserves; disclose schedule before acceptance.
- One-time, non-compounded surcharge on the overdue installment only: first miss 2%, second 2.5%, third 3%. One extension per installment, up to 72 hours, requested before due date and only effective on express approval.
- Third serious default: pause up to 14 calendar days. Resume within pause only after verified/reconciled payment of full remaining unpaid campaign funding. If unpaid after 14 days, settle/end campaign; restart requires new application/review/agreement/funding. Serious-default definition, notice/cure and active-task handling require advocate review. No automatic charging.

### Cancellation and refund
- UGX 5,000 cancellation fee and seven-day request window are not confirmed for charging; evidence/base, insufficient-funds waiver and enforceability remain open. Member obligations settled/reserved first; never deduct fees from member earnings.
- Target refund/credit: up to three business days after final settlement, reconciliation and approvals. Client chooses refund or credit for unused funds. Provider/bank delay stays pending with client notice and reason. Clock start, provider fees, credit currency/expiry and chargeback treatment remain unresolved.

### Tax
- Members are intended independent participants, not automatically employees; legal classification depends on facts. Do not automatically apply PAYE to every reward. Record gross rewards and apply withholding only where the law, payment category and TaskHarbor's withholding-agent status require it. Members retain applicable personal tax responsibility; TaskHarbor separately accounts for its own taxes.
- Accountant/URA must confirm PAYE vs withholding categories, designated agent status, resident/non-resident treatment, VAT, EFRIS, thresholds and tax treatment of deposits/fees/refunds. Mobile-money withdrawal excise is distinct from income tax.

No funds movement, payout, provider integration or live-ledger change is authorized by this specification. Legal, bank, accounting and Owner release gates remain mandatory.
