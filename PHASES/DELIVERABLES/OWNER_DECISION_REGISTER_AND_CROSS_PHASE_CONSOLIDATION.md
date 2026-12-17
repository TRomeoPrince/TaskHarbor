<!-- This File is under use -->
# TaskHarbor — Owner Decision Register and Cross-Phase Policy Consolidation

**Prepared:** 17 December 2026  
**Branch:** `docs/owner-decisions-consolidation-20261217`  
**Baseline:** `main` at `03a630b62e3a8f06bfcec0ed3c85666f8ae86b27`  
**Purpose:** Record Owner decisions O-01–O-20 made across prior project discussions, reconcile them against the current repository specifications, identify stale or conflicting wording, and define the remaining release gates.

**Authority and limitations:** This is the latest Owner-decision addendum. It does not replace mandatory law, legal advice, signed agreements, financial controls or the active ownership of Phases Six through Ten. It records product/business decisions, not proof that a feature or control has been implemented. Where an Owner decision is still missing, the item is explicitly marked open. No application code, database, live user/financial records, payment rail, domain, hosting configuration or production deployment is changed by this document.

## 1. Executive summary

The Owner has now addressed all 20 decision areas. Some are fully resolved; others remain partially resolved because factual/legal details or commercial values have not been supplied. The repository's earlier documents were not yet updated for these latest answers.

This addendum governs interpretation of earlier draft wording where the two conflict, pending the active phase owners' incorporation into their specifications and qualified Ugandan legal review.

### Key corrections to the prior drafts

1. **Funding:** no local or international campaign may authorize work beyond verified, cleared funding. TaskHarbor does not finance a client's unfunded work. Unpaid future installments are not available funds.
2. **Installments:** the latest Owner-selected sequence is 2%, 2.5%, then 3%, each once on the overdue installment amount only, not the whole campaign balance, and not compounded. This supersedes earlier draft wording that treated the 2% surcharge as merely a proposal and said not to revive the 2.5%/3% sequence. These charges and the third-default pause remain subject to advocate review before contractual use.
3. **Revenue:** hybrid setup/management fee plus commission remains the model, but commission is based on value of member work completed and approved, not merely the amount deposited. Rate tiers vary by campaign size and complexity; exact rates and calculation details remain open.
4. **Work acceptance:** there are two explicit campaign review modes: TaskHarbor-reviewed and client-reviewed. The client-reviewed model makes TaskHarbor an intermediary and custodian of a reliable approval/payment workflow, not the quality approver.
5. **IP:** worker ownership is the default. A client receives ownership only where the campaign expressly requires it, the worker is informed and agrees before accepting, and the stated transfer conditions are met. Otherwise, any client licence must be defined in advance.
6. **Worker eligibility:** minimum age 18; workers may register from Uganda and other countries subject to country, law and payment eligibility.
7. **Identity and account use:** Gmail is the primary account for registration, verification and communication. Workers must never share passwords or verification codes. Tasks do not require personal social-media account use by default.
8. **Tax:** do not automatically deduct PAYE from ordinary task rewards. This does not waive withholding tax or other obligations where law applies to the actual payer, payee or transaction.
9. **Client portal:** seven-day revocable invitation links, unlimited client seats, client-admin-customizable permissions within hard privacy/security limits, optional 2FA, campaign-long access and persistent history, and permission-aware PDF/CSV exports.
10. **Data hosting:** the TaskHarbor Neon PostgreSQL project in AWS eu-central-1 (Frankfurt, Germany) is the current provisional database arrangement. The live app's use of that exact database, and all other data locations, still require verification.

## 2. Owner decision register

Status key: **Resolved** = the Owner's working policy is clear; **Partial** = direction is clear but facts, amounts or legal details remain; **Open** = Owner input or external determination remains necessary.

| ID | Topic | Latest Owner decision / working rule | Status and remaining item |
|---|---|---|---|
| O-01 | Contracting entity | No legal entity details, company number, registered office, directors/signatories or TIN have been confirmed in this decision cycle. Do not invent or publish them. | **Open** — Owner supplies verified URSB/entity and tax particulars; advocate confirms contracting party and authority. |
| O-02 | PDPO registration | Registration status, registration categories/purposes, DPO and renewal status have not been confirmed. | **Open** — verify with PDPO and preserve certificate/scope; complete processing inventory. |
| O-03 | Funds flow/custody | Temporary operating arrangement: one of the Owner's existing personal bank accounts is to be dedicated exclusively to TaskHarbor receipts and payments, with no personal spending mixed in; Owner accounts for those funds. User rejects creating TaskHarbor's own payment provider. Bank transfer/mobile money are preferred rails as applicable. This is not a company account, escrow, trust account or proof of regulatory exemption. | **Partial** — confirm bank terms, legal entity/account ownership, actual receipt/holding/payout flow, provider permissions and National Payment Systems classification with Ugandan counsel/BoU as appropriate before real-money operations. |
| O-04 | Revenue model | Hybrid fixed setup/management fee plus commission. Commercial model may vary with campaign size/complexity. Commission is earned on work done by members (completed and approved work), not simply funds deposited. | **Partial** — exact commission rate tiers, precise base, setup fee, minimum/cap, currency, taxes, timing and disclosure remain to be priced and approved. No deductions from member rewards without explicit lawful basis and prior disclosure. |
| O-05 | Deposits/installments | Deposit is risk- and campaign-based, considering early member reward obligations, complexity, expected uptake, reward rates, installment timing, initial costs and reserves. Full pre-funding is default; installments only by prior approval. | **Partial** — exact deposit percentage/amount, schedule, dates/time zone and risk thresholds must be specified in each campaign order. |
| O-06 | Late surcharge | For approved installment plans, first missed installment: 2%; second: 2.5%; third: 3%. Each surcharge applies once only to that overdue installment amount, is non-compounded, and is not calculated on the entire campaign balance. One extension per installment, up to 72 hours, must be requested before the due date and is effective only after express TaskHarbor approval. | **Resolved as Owner policy; legal gate remains** — define exact day/trigger and payment calculation in final contract; counsel must review enforceability/proportionality. |
| O-07 | Third serious default | Third serious installment default triggers a prolonged pause of up to 14 calendar days. To resume during that period, client must pay the full remaining unpaid campaign funding balance, verified and reconciled. If not received within 14 days, campaign ends under settlement; restart requires new application, review, agreement and funding. | **Resolved as Owner policy; legal gate remains** — define “serious default”, notice, calculation and active-task handling in final terms. Preserve earned member rewards. |
| O-08 | Cancellation fee | Earlier draft contains a UGX 5,000 cancellation fee and a seven-calendar-day cancellation request window, with member obligations settled/reserved first and no charge to member earnings. The Owner's explicit confirmation of the fee's evidence/base, insufficient-funds waiver and final enforceability has not been captured in this decision cycle. | **Open** — do not treat the fee or waiver as finally Owner-approved until confirmed; advocate must assess enforceability and proportionality. |
| O-09 | Refund/credit | Target: process a refund within up to 3 business days after final campaign settlement, reconciliation and required approvals. Client may choose refund or account credit for unused funds. If a bank/provider delays, keep status pending until verified and notify/log the reason. | **Partial** — provider fees, credit currency/expiry, chargeback allocation and exact start of the 3-business-day clock require agreement and legal/accounting review. |
| O-10 | Client support | Aim to provide client support seven days a week. Response times are not guaranteed; make reasonable best efforts to reply as promptly as capacity permits. | **Resolved** — publish only as an aspiration, not an SLA guarantee. |
| O-11 | Client portal | Client organization can invite unlimited users with separate logins. Invitation link lasts 7 days and can be revoked immediately. Dashboard access lasts through the campaign and remains available as historical access after close. Client admin controls team permissions and campaign visibility; role templates are defaults and may be customized, subject to hard limits. Optional 2FA. Permission-aware PDF and CSV exports. Client controls its reports/history and may request account/dashboard deletion subject to legal retention. Campaign reports/deliverables belong to client as agreed; TaskHarbor does not claim blanket ownership of client content. Workers are anonymous to clients by default via pseudonymous IDs; no contact, address or payout details. A future professional/hiring profile is opt-in and member-controlled. | **Resolved at product-policy level** — Phase Seven/Nine must map into data model, server authorization, invitation/session design, export controls, deletion and audit. |
| O-12 | Data retention/hosting | Current provisional database is the existing Neon PostgreSQL project named TaskHarbor in AWS eu-central-1 (Frankfurt, Germany). It is acceptable as the only currently available option, but not a permanent provider commitment. | **Partial** — verify that production/staging app actually connects to this project; map app hosting, object/file storage, logs, backups, support processors and onward transfers; define retention periods and lawful cross-border basis/notice/consent. |
| O-13 | Worker eligibility | Minimum member age is 18. Workers may register from Uganda and other countries, subject to lawful eligibility and practical payment/withdrawal availability. | **Resolved in principle** — country-by-country enablement and age/identity checks require legal and operations design. |
| O-14 | Task categories and account use | Support all suitable task categories from launch, subject to safety, law, rights and payment feasibility. Gmail is the primary registration, verification and communication account. Workers use their own Gmail; never share passwords or OTPs. Tasks do not require personal social-media or other personal platform accounts by default; any exception needs explicit future approval and platform-policy review. | **Resolved in principle** — define prohibited/high-risk categories and avoid implying all categories are automatically approved. |
| O-15 | Deliverable ownership | Worker owns their original work by default. Client ownership is possible only for specific tasks where the requirement is disclosed and agreed before acceptance and all transfer conditions (including payment/approval as stated) are met. Otherwise grant only a defined licence. TaskHarbor protects member privacy and retains its platform/software/templates/internal tools. | **Resolved in principle** — counsel must draft category-aware assignment/licence terms and third-party materials rules. |
| O-16 | Staff permissions | Role-based access by responsibility; least privilege; sensitive actions require higher-level/independent approval; maker-checker; emergency pause/resume powers explicitly limited; audit sensitive actions. | **Resolved in principle** — finalize role matrix, amount/scope ceilings, emergency authority and conflict rules in Phase Five/Nine. |
| O-17 | Worker classification | Members are intended to be independent platform participants, not automatically employees. The label does not decide legal status; actual operating relationship controls. | **Resolved as business intent; legal determination open** — Ugandan employment counsel must assess control, personal service, substitution, integration, dependence and actual practice. |
| O-18 | Tax | Members are independent participants, not automatically employees. TaskHarbor does not automatically deduct PAYE from every task reward. Members remain responsible for their own applicable personal tax obligations. TaskHarbor keeps accurate reward records, complies with withholding obligations that legally apply to its transactions, and separately accounts for/pays its own business taxes. | **Resolved as policy; tax classification open** — accountant/URA advice must identify TaskHarbor's own tax status, withholding-agent status, taxable payment categories, non-resident payments, VAT and EFRIS obligations. |
| O-19 | Disputes | Same funding rule applies to local and international clients: no work beyond verified, cleared campaign funding; no client credit/unfunded work. Disputes should first be handled through direct communication/negotiation, then mediation where appropriate, then Ugandan courts for unresolved contractual matters, subject to mandatory law and enforceability. Member reward disputes are investigated by staff against submission, approval and ledger records. | **Resolved in principle** — advocate to draft governing law/forum, cross-border service/enforcement and urgent-relief/criminal referral carve-outs. |
| O-20 | Contact channels | Create proposed support, privacy and complaints addresses first; test sending and receiving; publish only after working. Proposed addresses: support@taskharbor.cc.cd, privacy@taskharbor.cc.cd, complaints@taskharbor.cc.cd. | **Resolved as process; implementation open** — mailbox creation, routing, access ownership, retention and end-to-end tests not yet done. |

## 3. Consolidated operating rules

### 3.1 Funding and campaign solvency

- The rule is identical for Ugandan and international clients.
- A campaign can only authorize work supported by verified, cleared funding already available for that campaign.
- TaskHarbor does not advance funds, extend unsecured credit or sign an agreement requiring it to complete work before client funding.
- An installment plan is an exception only when approved in advance and supported by a verified upfront deposit. Future installments are not available capacity.
- Stop new claims when available cleared capacity cannot safely cover the next task and all existing obligations.
- Do not cross-fund campaigns or clients without explicit authorization and legal/accounting approval.
- Protect valid member obligations even if a client disputes, pauses, cancels or fails to fund.

### 3.2 Two campaign acceptance models

**A. TaskHarbor-reviewed campaign**
- TaskHarbor reviews submissions against the published rubric and evidence rules.
- TaskHarbor records approval/rejection, reason, reviewer and any appeal.
- Approved work becomes a member reward obligation under the disclosed terms.

**B. Client-reviewed / intermediary campaign**
- The campaign order clearly states that the client, not TaskHarbor, makes the quality/acceptance decision.
- Worker submissions are presented to the client under pseudonymous worker IDs by default.
- The client records approve/reject decisions and meaningful feedback tied to the pre-disclosed criteria.
- TaskHarbor does not silently substitute its own quality judgment for the client's decision; it administers the workflow, preserves evidence, resolves process/payment disputes and protects privacy.
- Only client-approved work is payable under the stated campaign terms, subject to a documented dispute/appeal process and applicable law. A rejected submission must not be misrepresented as approved.
- Client review deadlines, inactivity/default decisions, correction limits, appeal handling and whether rejected work can be reused require explicit campaign terms before launch.
- TaskHarbor must not expose a member's Gmail, phone number, address, payout destination or unrelated profile to the client.

### 3.3 Client/member privacy and accounts

- Gmail is for member registration, verification and communications; TaskHarbor must never ask for Gmail passwords or one-time codes.
- No task may require a worker to disclose personal platform credentials or use a personal social-media account by default.
- Client visibility is pseudonymous and minimum-necessary. A separate professional/hiring profile, if later built, is opt-in and controlled by the member.
- Client organization administrators may configure team permissions, but cannot grant access to TaskHarbor internal staff controls, member contact/payment data, private risk signals or other clients' records.
- Optional client 2FA is permitted as a user choice; privileged platform staff may be subject to stronger mandatory controls under the security policy.

### 3.4 Ownership and licensing

- Member-created work remains the member's property unless a specific, disclosed assignment is accepted before work begins.
- A client assignment takes effect only at the agreed transfer trigger, which must specify approval, payment and any other conditions.
- Where a client only needs use rights, define scope, duration, territory, exclusivity, modification, sublicensing and attribution rather than taking ownership.
- TaskHarbor's operational licence is limited to hosting, displaying, evaluating, delivering and administering the campaign.
- Client ownership of its campaign report/history does not grant ownership of TaskHarbor's platform or internal systems.

### 3.5 Staff investigations and financial separation

- Member complaints about an approved but missing reward are investigated by authorized administration/support staff using submission, approval and transaction-ledger evidence.
- Staff may not directly edit balances to resolve a complaint. Corrections use authorized, audited compensating ledger entries and Finance approval.
- Sensitive financial changes, refunds, payouts, access grants and emergency resumption use maker-checker and conflict controls.
- Staff access to member evidence and personal data is case-scoped and logged.

### 3.6 Dispute handling

- Begin with direct communication and a documented case record.
- Use mediation where appropriate and agreed/required.
- Unresolved contractual disputes proceed to the contractually competent Ugandan courts, subject to mandatory law and the advocate's advice on cross-border enforcement.
- This does not prevent urgent court relief, regulator referrals, criminal investigation or legally protected complaint routes.
- Local/international client funding conditions do not differ.

## 4. Repository reconciliation and outdated wording

The following conflicts were observed in the 17 December 2026 `main` baseline. This addendum is the authoritative decision overlay until the active phase owners incorporate it.

| Existing document / location | Conflict or outdated wording | Required reconciliation |
|---|---|---|
| `TASKHARBOR_POLICIES.md` §§4–6 | Describes hybrid TaskHarbor treasury/client/partner funding and can imply treasury-funded campaigns; 24/48/72-hour process and 2% proposal; says not to revive 2.5%/3%; commission can be based on campaign budget/value. | Replace with strictly verified client-funded capacity for client campaigns; record 2%/2.5%/3% installment sequence as Owner policy pending legal review; commission on completed/approved member work with rate tiers; preserve separate TaskHarbor-owned funds. |
| `POLICY_CONSOLIDATION_AND_LEGAL_REVIEW_PACK.md` §2 | Says surcharge is only a proposal and expressly says do not revive 2.5%/3%; describes hybrid treasury/client/partner funding and aggregate-only client reporting. | Add the Owner's later choices and distinguish client-reviewed campaigns, client team permissions, client data/report ownership and member pseudonymity. Retain legal review warnings. |
| `FINANCIAL_MODEL_AND_TREASURY_SPEC.md` | Current phase brief keeps surcharge and 24/48/72 status unresolved; earlier spec may preserve 2% proposal only. | Phase Six owner must reconcile exact Owner-selected surcharge and third-default pause, commission base, risk-based deposits, personal-account interim custody limitations, local/international funding parity and refund timing. Do not change balances or implement payments. |
| `CLIENT_PORTAL_REPORTING_BILLING_AND_SUPPORT.md` | Existing design defaults to read-only, scoped client access and a limited role template; exact invitation validity, unlimited seats, configurable grants, optional 2FA, durable post-campaign access and data ownership need the later decision. | Phase Seven owner to incorporate O-11; keep hard privacy boundaries, revocation, audit, exports, retention and legal deletion limits. |
| `MEMBER_EXPERIENCE_AND_TASK_LIFECYCLE.md` | Existing workflow centres on TaskHarbor review/appeal; client review as a distinct intermediary workflow, 18+ and global eligibility, Gmail-only identity/contact approach and account privacy need explicit modelling. | Phase Four/owner coordinator to add two review modes and country/payment eligibility, pseudonymous client IDs, no credential sharing, and the correct client-approval-to-reward state machine. |
| `PRODUCT_VISION_AND_OPERATING_MODEL.md` | Country section describes Uganda focus with East Africa expansion context and global capability only if supported; this may be read as a narrower worker launch. | Clarify global worker registration intent from day one, but country activation is gated by law, payment/withdrawal feasibility, support, privacy and campaign-specific eligibility. |
| `STAFF_ORGANIZATION_AND_OPERATIONS.md` | General permission tiers exist but final Owner approval requirements and member reward complaint routing need explicit link to O-16/O-19. | Keep role-based permissions; define staff investigation path and separate Finance ledger correction/approval. |
| `SECURITY_ARCHITECTURE_AUDIT_AND_RESILIENCE_SPEC.md` | Retention, optional/mandatory MFA, client invitation security and access/export boundaries remain design questions. | Map 7-day revocable invitation, optional client 2FA, persistent history/deletion constraints, pseudonymous client view, access logs and cross-border data safeguards. |
| `TECHNICAL_DISCOVERY_ARCHITECTURE_AND_REBUILD_FOUNDATION.md` | Neon is a candidate, not approved; architecture document says no provider selected and no data transferred. | Update status to provisional existing Neon PostgreSQL in Frankfurt, but verify app connection, environment, file storage, backup regions and DPA before calling it the production system of record. No automatic migration/approval. |
| `PHASES/Phase_Two.md` | Completion notes still describe 20 decisions as an open register and legal research as 11 Dec baseline. | Retain the phase completion/ownership history; link this addendum as the 17 Dec Owner-decision update. Do not mark legal approval complete. |
| `TODO.md` | Date and decision log end on 11 Dec; owner-specific legal/commercial items are still open. | Link this addendum, record decisions captured and retain unresolved external/legal/technical gates. |

### 4.1 Known conflicts that must not be silently erased

- The earlier Phase Two draft's **2% only** surcharge wording is stale against the later Owner-selected 2% / 2.5% / 3% schedule.
- The earlier statement **“do not revive 2.5%/3%”** is superseded as a product decision, but the surcharge is still not legally cleared for charging.
- Hybrid funding sources in generic product prose must not be interpreted as permission to finance a client's unfunded campaign. Client work is limited to that client's verified campaign funding. Any TaskHarbor-funded campaign must be separately classified and explicitly authorized.
- “Client sees only aggregate participant spend” must be refined for client-reviewed campaigns: clients may see the pseudonymous submissions and evidence needed to approve work, but not direct identifiers, contact/payment data or unrelated private records.
- The default TaskHarbor review flow is not suitable for every campaign; the client-review intermediary workflow is a separate mode.
- Worker independence is the intended business model, not a binding legal conclusion.
- The existence of a Neon project is not proof the live service uses it or that all data is hosted there.
- A mobile-money withdrawal excise duty is not the same tax as income tax on a member's task earnings.

## 5. Legal, tax, financial and technical release gates

### 5.1 Legal and corporate

- Confirm contracting legal person, incorporation/registration particulars, registered office, directors and authorized signatories, TIN and applicable business licences.
- Obtain written Ugandan advocate review and approval of member terms, client master agreement, campaign order, refund/cancellation/installment terms, IP assignment/licence, privacy notice, data processing terms, staff terms and dispute clauses.
- Confirm that electronic acceptance captures the correct entity, version, authority, timestamp and durable copy.
- Review worker classification against actual operational control and the Employment Act as amended; do not rely on the independent-contractor label alone.
- Review age 18+ and non-Ugandan country eligibility, sanctions/AML/KYC if applicable, local labour/tax/consumer rules, cross-border contracts and payment availability.
- Confirm enforceability/proportionality of the 2% / 2.5% / 3% surcharges, 14-day pause, UGX 5,000 cancellation fee (if retained), notice/cure definitions and member-protection priority.
- Confirm governing law, Ugandan courts, mediation language, service of process and practical enforcement for foreign clients.

### 5.2 Data protection and privacy

- Confirm TaskHarbor's PDPO registration and controller/processor categories, declared purposes/data categories, renewal and DPO details.
- Build a complete data map: app hosting, Neon database, object/file storage, email provider, analytics, logs, backups, monitoring, support, identity verification, payment providers, subprocessors and all country locations.
- Verify the actual Neon project connection, Frankfurt region, backups/PITR/replicas, encryption, access model and processor terms.
- Establish a lawful cross-border processing basis for Frankfurt storage and any onward transfers; do not treat the Owner's infrastructure choice as blanket consent from each member/client.
- Set retention periods by data class (identity/contact, account/authentication, tasks/submissions/evidence, client campaign/report data, financial/tax records, security logs, investigations, support, backups) with legal review.
- Implement access/correction/deletion requests; deletion must preserve statutory financial/audit obligations and third-party rights through a documented review.
- Complete DPIA screening, security controls, breach notification workflow, processor contracts, privacy notices and member/client consent/notice where applicable.
- Create and test privacy contact mailbox before publication.

### 5.3 Financial and payment regulation

- Map the complete funds flow and obtain a written legal opinion on whether the interim personal bank account, holding client campaign funds, allocating member rewards, refunds, netting or paying members constitutes regulated payment activity or creates agency/trust/custody obligations.
- Confirm bank terms expressly permit the proposed dedicated commercial use; do not call the account a company account, trust account or escrow.
- Decide and document account signatories, dual controls, reconciliation frequency, evidence of cleared settlement, client/campaign subledgers, double-entry chart, reserves and insolvency treatment.
- Confirm mobile-money and bank provider terms, account ownership, permitted bulk payouts, transaction limits, cross-border transfers, fees, settlement finality and dispute/chargeback processes.
- Define exact setup fee, commission rates/base, deposit formula, installments, surcharge calculation, cancellation fee, refunds, credits and provider-fee allocation before client contracting.
- No cross-client or cross-campaign funding without express authorization and legal/accounting approval.
- Do not activate real-money member payouts or client fund custody until all relevant legal, bank, accounting and operational controls pass.

### 5.4 Tax

- Confirm TaskHarbor's entity-level income tax, VAT registration status, VAT taxable turnover calculation, EFRIS invoicing and return obligations under the rules effective from 1 July 2026.
- Determine whether TaskHarbor is a designated/appointed withholding tax agent and which payments to resident/non-resident members, suppliers, agencies or contractors attract withholding tax.
- Distinguish PAYE (employment income) from independent task payments and other withholding-tax categories; do not automatically treat every member reward as salary, but do not assume no withholding obligation.
- Record gross reward, any legally required withholding, net payable, tax certificate/receipt and remittance reference.
- Determine member's own tax obligations by country and status; give accurate records, not tax advice or a blanket exemption.
- Review the tax treatment of client deposits, restricted client funds, TaskHarbor commission/setup fees, refunds, account credits and foreign-currency receipts.
- Maintain separate TaskHarbor revenue, client restricted campaign money and member reward liabilities.
- Re-check current mobile-money/payment-system cash withdrawal excise duty and applicable operator charges; this is separate from income tax on task earnings.

### 5.5 Product, security and operations

- Implement two campaign review modes, including client approval evidence, rejection reason, correction/appeal, client inactivity/default and payout rules.
- Build task and country eligibility disclosures; age verification appropriate to risk; country/payment feasibility gate.
- Implement Gmail verification without password/OTP sharing; do not require personal social-media credentials.
- Implement pseudonymous worker IDs and strict client data minimization; optional future hiring profiles require explicit member opt-in.
- Implement client organization unlimited-seat model with 7-day revocable invites, customizable scoped grants, optional 2FA, persistent history, PDF/CSV export authorization and audit events.
- Implement staff RBAC/ABAC, least privilege, maker-checker, independent review, emergency pause/resume permissions and append-only audit.
- Create support/privacy/complaints mailboxes and test inbound/outbound delivery, routing, access, retention and escalation.
- Establish operational support capacity before promising 7-day response times; publish no guaranteed SLA.
- Add automated tests for funding capacity, no unfunded claims, installment schedule, two review modes, client approval, rejection/appeal, pseudonymity, role boundaries, exports, invitations, retention/deletion and ledger idempotency.

## 6. Legal research update — sources checked 17 December 2026

This is issue-spotting, not a legal opinion. The repository's earlier 11 December research is not a substitute for reviewing amendments and actual business facts. Sources below are public primary/regulator sources where available; advocate and accountant must confirm applicability.

1. **Uganda Data Protection and Privacy Regulations 2021, Regulation 30:** personal data may be processed/stored outside Uganda only where the controller/processor demonstrates adequate protection at least equivalent to the Act or obtains data-subject consent; onward transfer to a third country requires express consent. Source: PDPO official Regulations PDF, https://pdpo.go.ug/media/2022/03/Data_Protection_and_Privacy_Regulations-2021.pdf (also surfaced in the 17 Dec research results). The exact cross-border basis and user notice/consent must be reviewed.
2. **PDPO registration:** Government of Uganda's business licensing guidance currently says data collectors/controllers/processors must register and renew annually and states no exemptions have been gazetted; verify current PDPO guidance and the applicable registration category before processing. https://doingbusiness.finance.go.ug/licensing/pdpo-data-protection-registration
3. **National Payment Systems Act, Cap. 59, section 6:** prohibits offering a payment service, operating a payment system or issuing a payment instrument without a Bank of Uganda licence, subject to statutory exceptions. The Act's definition of payment service includes execution of payment transactions and services incidental to fund transfer. This does not by itself determine TaskHarbor's status; the actual flow must be assessed. https://ulii.org/en/akn/ug/act/2020/15/eng%402023-12-31
4. **URA 2026/27 withholding tax guidance:** withholding depends on payment type, payer/payee and whether the payer is a withholding agent or the transaction is specifically subject to withholding. It distinguishes PAYE from professional/management/agency fees, designated-agent purchases, non-resident payments and other categories. https://ura.go.ug/storage/2026/11/WITHHOLDING-TAX-2026-27ENG.pdf
5. **URA confirms 2026 tax amendments effective 1 July 2026:** PAYE, excise duty, withholding tax and VAT returns were affected. Older 2025/26 tax summaries should not be treated as current. https://ura.go.ug/en/effective-date-of-the-income-tax-amendment-act-2026-and-the-excise-duty-amendment-act-2026/
6. **VAT threshold:** URA's 2 November 2026 notice states the annual VAT registration threshold increased to UGX 300,000,000 effective 1 July 2026. Confirm the taxable-turnover and quarterly test with the accountant; this is not a blanket exemption from income tax or other obligations. https://ura.go.ug/en/revised-value-added-tax-registration-threshold/
7. **Cash withdrawal excise duty:** URA's FY 2026/27 tax guide and current legislation must be checked for the precise treatment of mobile-money/payment-system cash withdrawals, including exceptions. A withdrawal excise duty is not the same as income tax on the worker's earnings. Do not state that withdrawal tax fully discharges the member's income-tax obligations.

## 7. Implementation and ownership handoff

This consolidation is documentation-only. The coordinator has added dated decision overlays to the seven claimed Phase Four–Ten specifications and their primary deliverables on a separate branch. Existing claim markers and unrelated execution history were preserved. These are coordinator-authored supplements, not evidence that the original phase owners personally authored or reviewed them. Their review and acknowledgement remain requested:

- **Phase Six (claimed):** O-03–O-09 and O-18 financial/tax interfaces: verified-funding-only client campaigns; exact surcharge/default sequence; commission on approved completed member work; risk-based deposits; refund target; interim account legal constraints; tax ledger.
- **Phase Seven (claimed):** O-10–O-12 and O-20 client support, portal access, invitation, seats, role grants, exports, client data/report rights, mailbox publication gate.
- **Phase Four (claimed):** O-13–O-15 member eligibility, Gmail, account safety, campaign review mode, pseudonymous identity, IP default.
- **Phase Five (claimed):** O-16 staff authority, investigations and support routing.
- **Phase Eight (claimed):** O-14 prohibited/safe task categories, client/member disputes, appeals, evidence and member privacy.
- **Phase Nine (claimed):** O-11/O-12/O-16/O-20 access control, optional client 2FA, retention/deletion, cross-border data, mailboxes, audit and emergency permissions.
- **Phase Ten (claimed):** O-12 current Neon project/region verification and data-location/backup map; preserve architecture separation and do not claim a provider is production-approved until verified.
- **Phase Eleven (not yet claimed in the inspected main-branch snapshot):** integration, tests, migration/restore rehearsal and release gates; do not start integration until upstream specifications and implementation are ready.

## 8. Verification checklist

- [x] Read current main branch Phase Two policy pack, canonical `TASKHARBOR_POLICIES.md`, Phase Two brief and the relevant Phase Four–Ten deliverables at the 17 December baseline.
- [x] Compared Owner decisions from the conversation and prior project decision context with the repository's existing policy wording.
- [x] Recorded all 20 decision areas and explicitly marked unresolved items.
- [x] Identified outdated 2% proposal / 2.5%–3% contradiction, hybrid funding ambiguity, commission-base ambiguity, single review-mode assumption, global worker eligibility mismatch, data-hosting candidate mismatch and client-visibility limitations.
- [x] Checked current official PDPO, BoU/National Payment Systems and URA tax materials for issue-spotting.
- [x] Coordinator-directed dated supplements added to Phase Four–Ten briefs and primary deliverables on branch docs/phase-owner-decision-incorporation-20261217; phase ownership markers/history preserved. Specification-level cross-document policy audit recorded in Section 10; original phase-owner acknowledgement and external release gates remain open.
- [ ] Obtain Ugandan advocate written approval and qualified accountant confirmation.
- [ ] Verify current app-to-Neon connection and all other data locations.
- [ ] Complete mailbox creation and end-to-end tests.
- [ ] Implement and test product/security/financial controls in the appropriate later phases.
- [ ] Do not mark public launch or financial release complete until every applicable gate passes.

**Final status:** All 20 Owner decision areas have been discussed. This addendum records them and reconciles their implications against the current repository baseline. Legal approval, several commercial values, the exact funds-flow classification, PDPO registration, retention/data-location mapping, mailbox setup and implementation-level verification remain outstanding. No application feature or real-money operation is represented as implemented.

## 9. Phase-owner decision incorporation — 17 December 2026

**Incorporation status: coordinator-authored documentation updates committed on branch docs/phase-owner-decision-incorporation-20261217; specification-level cross-document audit recorded in Section 10.** The phase ownership markers and existing execution histories were preserved. The updates are coordinator-directed supplements, not claims that the original phase owners authored or reviewed them.

| Phase | Decisions incorporated | Phase brief | Primary deliverable | Status |
|---|---|---|---|---|
| Four | O-13–O-15 and O-19 member-facing interfaces | Phase_Four.md | MEMBER_EXPERIENCE_AND_TASK_LIFECYCLE.md | Updated and cross-checked |
| Five | O-16 and O-19 staff investigation/financial separation | Phase_Five.md | STAFF_ORGANIZATION_AND_OPERATIONS.md | Updated and cross-checked |
| Six | O-03–O-09 and O-18 | Phase_Six.md | FINANCIAL_MODEL_AND_TREASURY_SPEC.md | Updated and cross-checked |
| Seven | O-10–O-12 and O-20 | Phase_Seven.md | CLIENT_PORTAL_REPORTING_BILLING_AND_SUPPORT.md | Updated and cross-checked |
| Eight | O-14, O-15 and O-19 | Phase_Eight.md | TRUST_SAFETY_AND_INVESTIGATIONS_FRAMEWORK.md | Updated and cross-checked |
| Nine | O-11, O-12, O-16 and O-20 | Phase_Nine.md | SECURITY_ARCHITECTURE_AUDIT_AND_RESILIENCE_SPEC.md | Updated and cross-checked |
| Ten | O-12 | Phase_Ten.md | TECHNICAL_DISCOVERY_ARCHITECTURE_AND_REBUILD_FOUNDATION.md | Updated and cross-checked |

The additions are dated overlays. They do not erase historic execution records or convert in-progress phases to complete. The exact unresolved values and legal/financial/PDPO gates remain open. Phase Eleven remains downstream and must not be claimed or started for integration until upstream specifications, Owner approvals and implementation evidence are ready.

### Remaining owner review
- The specification-level audit is recorded in Section 10, including contradictions found during the follow-up review of the client portal and Trust & Safety evidence boundaries.
- The original phase owners should review and acknowledge the coordinator-authored supplements before their phase handovers are accepted. This is not a claim that those owners authored or approved the updates.
- Phase completion, legal advice, technical implementation and acceptance testing remain separate gates.

## 10. Cross-document audit — 17 December 2026

**Result: decision overlays are present and aligned across all seven updated phase briefs and all seven primary deliverables.** This is a documentation consistency audit against the Owner decisions in Section 2 and the consolidated rules in Sections 3–5. It is not legal approval, implementation verification or phase completion.

| Phase / documents checked | Register decisions | Audit result |
|---|---|---|
| Four — Phase_Four.md + MEMBER_EXPERIENCE_AND_TASK_LIFECYCLE.md | O-13, O-14, O-15, member-facing O-19 | Age 18+, conditional international eligibility, Gmail credential safety, no default personal social-account use, two review modes, pseudonymous client access, member IP default and pre-acceptance client assignment are aligned. |
| Five — Phase_Five.md + STAFF_ORGANIZATION_AND_OPERATIONS.md | O-16, staff-facing O-19 | Least privilege, scoped roles, maker-checker, separation of duties, bounded emergency controls and evidence-led reward complaint routing are aligned. Numerical ceilings remain open. |
| Six — Phase_Six.md + FINANCIAL_MODEL_AND_TREASURY_SPEC.md | O-03–O-09, O-18 | Dedicated interim personal account caveats, verified campaign-specific funding, USD/UGX and FX invoice treatment, hybrid fees/commission, risk-based deposits, 2%/2.5%/3% sequence, 72-hour approved extension, 14-day third-default pause, cancellation uncertainty, refund target and tax interfaces are aligned. Exact commercial values and legal/bank/accounting gates remain open. |
| Seven — Phase_Seven.md + CLIENT_PORTAL_REPORTING_BILLING_AND_SUPPORT.md | O-10–O-12, O-20 | Seven-day best-effort support without SLA, unlimited seats, seven-day revocable invitations, scoped customizable permissions, optional 2FA, persistent history, exports, pseudonymous data, provisional Frankfurt database, retention caveats and mailbox verification gate are aligned. |
| Eight — Phase_Eight.md + TRUST_SAFETY_AND_INVESTIGATIONS_FRAMEWORK.md | O-14, O-15, O-19 | Category restrictions, separate client-review mode, evidence/reason/appeal/inactivity workflow, privacy, member IP default and reward protection are aligned. Category list and legal/privacy review remain open. |
| Nine — Phase_Nine.md + SECURITY_ARCHITECTURE_AUDIT_AND_RESILIENCE_SPEC.md | O-11, O-12, O-16, O-20 | Tenant isolation, scoped invites, optional client 2FA, pseudonymous evidence access, data-location/retention mapping, staff maker-checker, audit/emergency controls and mailbox audit are aligned. Implementation and PDPO/legal review remain open. |
| Ten — Phase_Ten.md + TECHNICAL_DISCOVERY_ARCHITECTURE_AND_REBUILD_FOUNDATION.md | O-12 | Neon Frankfurt is correctly represented as provisional; live app connection and all other data locations remain unverified; secret-safe read-only verification and cross-border review are specified. |

### Contradictions found and corrected
- Phase Six brief's old instruction to preserve an unresolved 2% surcharge/24-48-72 stage proposal was replaced with a reference to the 17 December Owner overlay.
- Financial specification's stale “2% only / do not revive 2.5%/3%” language was marked superseded and replaced with the current selected schedule; the third-default and extension wording was aligned.
- Security specification's former aggregate-only rule that prohibited showing any evidence was refined: ordinary financial/reporting views remain aggregate and private, while client-reviewed campaigns may expose only the pseudonymous evidence required for the disclosed rubric.
- Technical discovery's “Neon is a candidate, not yet approved” database description was replaced with the provisional current-project fact, while retaining the unverified connection and production-approval caveats.
- Follow-up review found blanket client-portal prohibitions on submission review and private evidence, plus a Trust & Safety prohibition on client evidence access. These were reconciled to the Owner's client-reviewed mode: a separately granted, campaign-scoped reviewer may see only pseudonymous submission material and minimum rubric evidence; direct identifiers, unrelated/private evidence, internal notes, risk data and bulk evidence exports remain prohibited.

### Scope and residual exceptions
- O-01 and O-02 remain open because verified legal-entity and PDPO details have not been supplied/confirmed; no phase document invents them.
- O-04/O-05/O-08/O-09/O-12 remain partial where exact prices, formula inputs, fee enforceability, provider terms, retention periods or data locations are not established.
- Legal, tax, bank/payment-services, PDPO/cross-border, mailbox, security implementation, test, migration and release gates remain open as recorded in Section 5.
- Phase ownership markers and historical execution records were preserved. The supplements do not mark Phases Four–Ten complete.
- Documentation-only. No application code, database, live member/client/financial records, payment integration, money movement, paid-service activation, DNS or deployment changed. No application tests were run.

**Audit disposition:** cross-document policy alignment for O-01–O-20 is recorded as complete at the specification-overlay level. External/legal/technical facts and implementation acceptance remain separate blockers; do not treat this audit as authorization to launch or move money.
