This File is under use
# TaskHarbor — Master To-Do List

**Status:** Active rebuild and transformation plan  
**Working assumption:** Local development is the baseline. The old hosted app is not assumed to be deployed or retained. A complete redesign, rearchitecture, rehosting or clean rebuild is permitted after the relevant phase reviews.  
**Authoritative work queue:** `PHASES/`  
**Last updated:** 17 December 2026

## Critical reminders

- [ ] **LEGAL VERIFICATION — MUST NOT BE FORGOTTEN:** Before public launch, client campaign contracting/funding, or activation of regulated payment/data-processing features, obtain review by a qualified Ugandan advocate. Review the current Data Protection and Privacy Act and Regulations, PDPO registration/roles, Electronic Transactions Act, Contracts Act, National Payment Systems Act and regulations, Employment Act/worker classification, tax, consumer, IP and cross-border processing obligations.
- [ ] Confirm TaskHarbor's legal contracting entity, registration and tax details.
- [ ] Confirm PDPO registration status and any DPO/processor obligations.
- [ ] Obtain legal review/sign-off of Member Terms, Client Campaign Agreement, Partner Agreement, Privacy Notice, Data Processing terms, fees, cancellation/refund terms and installment/late-payment provisions.
- [ ] Confirm the actual funds custody and payment-provider model with a Ugandan financial-regulatory adviser before representing TaskHarbor as holding, safeguarding, transmitting or escrowing funds.
- [ ] Do not reset, delete or overwrite real member/client/financial records without explicit scoped Owner approval, legal retention review, verified backup and reconciliation plan.
- [ ] Do not deploy production, switch domains, activate paid services or initiate real payments without explicit Owner approval.

## Execution rules

- [ ] Use `PHASES/README.md` and `PHASES/UNIVERSAL_PHASE_EXECUTION_PROMPT.md` as the authoritative phase workflow.
- [ ] Each new chat must claim the earliest eligible untouched `Phase_*.md` by adding `This File is under use` as its first line and committing the claim before work.
- [ ] Each phase must be completed in full, with deliverables, tests/evidence, documentation, commit and handover.
- [ ] Every newly created text/source file during phase work must have the exact marker phrase on line 1 using valid comment syntax; strict formats that cannot contain comments must be recorded in `PHASES/FILE_MARKERS.md`.
- [ ] Do not claim phase completion while a milestone, required test, approval or acceptance criterion is incomplete.
- [ ] If blocked, record the exact blocker and report it honestly; never invent success.

## Phase queue

- [x] Phase One — Product vision, operating model and governance. Deliverable: [Product Vision and Operating Model](PHASES/DELIVERABLES/PRODUCT_VISION_AND_OPERATING_MODEL.md); completion recorded in PHASES/Phase_One.md.
- [x] Phase Two — Policy consolidation, Ugandan legal-source review, member/client/partner protection analysis, draft agreement pack and advocate handover completed. **Advocate sign-off, entity/PDPO/tax verification and payment-services classification remain pending release gates.**
- [ ] Owner decision consolidation — [Owner Decision Register and Cross-Phase Policy Consolidation](PHASES/DELIVERABLES/OWNER_DECISION_REGISTER_AND_CROSS_PHASE_CONSOLIDATION.md) records O-01–O-20 and conflicts found on 17 December 2026. Active Phase Six–Ten specifications must incorporate the relevant decisions; legal, commercial, privacy, data-location and implementation gates remain open.
- [x] Phase Three — Client acquisition, campaign lifecycle and marketplace business model. Deliverable: [Client Acquisition, Campaign Lifecycle and Commercial Model](PHASES/DELIVERABLES/CLIENT_ACQUISITION_CAMPAIGN_LIFECYCLE_AND_COMMERCIAL_MODEL.md); execution and handover recorded in PHASES/Phase_Three.md. Owner/legal/Finance values remain unresolved as documented.
- [x] Phase Four — Member experience, task engine and work lifecycle. Deliverable: [Member Experience and Task Lifecycle](PHASES/DELIVERABLES/MEMBER_EXPERIENCE_AND_TASK_LIFECYCLE.md); specification complete and Phase Two/Three outputs reconciled. Implementation, Owner policy decisions, advocate review and UI usability validation remain later gates.
- [x] Phase Five — Staff organization, admin workspace and department operations. Deliverable: [Staff Organization and Department Operations](PHASES/DELIVERABLES/STAFF_ORGANIZATION_AND_OPERATIONS.md); completion and Owner decisions recorded in PHASES/Phase_Five.md.
- [ ] Phase Six — Treasury, funding, earnings, withdrawals and accounting (**in progress**; [financial model and treasury specification](PHASES/DELIVERABLES/FINANCIAL_MODEL_AND_TREASURY_SPEC.md)).
- [x] Phase Seven — Client portal, reporting, billing visibility and support. Deliverable: [Client Portal, Reporting, Billing Visibility and Support](PHASES/DELIVERABLES/CLIENT_PORTAL_REPORTING_BILLING_AND_SUPPORT.md); financial/legal implementation dependencies remain open.
- [ ] Phase Eight — Trust, safety, fraud prevention, investigations and appeals (framework prepared; Owner/legal/cross-phase review pending).
- [ ] Phase Nine — Security architecture, audit logs, emergency controls and reliability (**in progress**; [security architecture and resilience specification](PHASES/DELIVERABLES/SECURITY_ARCHITECTURE_AUDIT_AND_RESILIENCE_SPEC.md); cross-phase, Owner, legal/privacy and Phase Ten implementation mapping remain pending).
- [ ] Phase Ten — Technical discovery, architecture selection and rebuild foundation (**in progress**; [technical discovery, architecture decisions and rebuild foundation](PHASES/DELIVERABLES/TECHNICAL_DISCOVERY_ARCHITECTURE_AND_REBUILD_FOUNDATION.md)). Local checkout/manifest verification, cross-phase sign-off and Owner approvals remain open; GitHub Actions Node 24 syntax/test run passed (48725054879).
- [ ] Phase Eleven — Integration, full QA, hosting/rehosting, migration and consolidated release.

## Confirmed product/policy decisions to preserve

- [ ] Member standing displays 100; no deduction/recovery scoring algorithm or automatic score-band restrictions.
- [ ] Monthly honors may recognize verified strong member performance using transparent criteria.
- [ ] Claim restrictions are configured by Task Operations.
- [ ] Claim expiry is configured per task/campaign.
- [ ] Task eligibility is based on client/campaign needs and disclosed task requirements, not a rigid global hard-coded list.
- [ ] Member appeals and moderation decisions are handled by the responsible staff team.
- [ ] Finance, withdrawals and payout approvals are handled by the designated Finance team under authorization and audit controls.
- [ ] Client dashboards and reporting must be developed as a separate, scoped client experience.
- [ ] Client dashboards show aggregate participant spend, not member identities or individual payout details.
- [ ] Staff permissions, audit logs, emergency controls and security are required before broad staff operation.
- [ ] Client/member earned obligations remain protected during campaign changes, disputes and funding problems.

## Release readiness

- [ ] Legal verification completed and documented; required advocate sign-offs received.
- [ ] Privacy and payment-custody requirements resolved.
- [ ] All phase acceptance criteria complete.
- [ ] Security, privacy, accessibility, financial and end-to-end tests pass.
- [ ] Backup, restore, migration and rollback rehearsals verified.
- [ ] Owner approves exact release commit, hosting provider, domain, database and cutover plan.
- [ ] One consolidated production deployment completed and independently smoke-tested.
- [ ] Public claims and product pages updated only to match verified functionality.

## Decision and completion log

| Date | Item | Status / evidence |
|---|---|---|
| 2026-12-11 | Rebuild-first strategy adopted; local environment is assumed working baseline | Recorded in PHASES/README.md |
| 2026-12-11 | Technical discovery deferred to Phase Ten | Recorded in Phase_Ten.md |
| 2026-12-11 | Legal verification made mandatory release reminder | Phase_Two.md and this TODO |
| 2026-12-11 | Universal phase claim/marker workflow established | UNIVERSAL_PHASE_EXECUTION_PROMPT.md |
| 2026-12-11 | Phase Six started in parallel under explicit Owner authorization | Claim committed; financial model/treasury specification drafted. Owner, accountant and Ugandan advocate decisions remain open; no live funds or code changed. |
| 2026-12-11 | Phase One completed | Product vision, personas, surfaces, operating lifecycle, RACI, scope, KPI dictionary, decisions and handover committed in PHASES/DELIVERABLES/PRODUCT_VISION_AND_OPERATING_MODEL.md; see PHASES/Phase_One.md |


| 2026-12-11 | Phase Three completed | Client segments, campaign catalogue, client acquisition/due diligence, lifecycle/state transitions, pricing model, funding/capacity guardrails, service handbook, provider accountability, KPI dictionary, reusable campaign brief/order form, quote checklist and Phase Two coordination recorded in `PHASES/DELIVERABLES/CLIENT_ACQUISITION_CAMPAIGN_LIFECYCLE_AND_COMMERCIAL_MODEL.md`; see `PHASES/Phase_Three.md`. Legal, Owner and Finance decisions remain pending. |


| 2026-12-11 | Phase Two completed (documentation and legal issue-spotting scope) | Policy reconciliation, current Ugandan legal-source register, member/client/partner protection analysis, nine draft agreement/policy templates, 20 Owner decisions and advocate handover committed in PHASES/DELIVERABLES/POLICY_CONSOLIDATION_AND_LEGAL_REVIEW_PACK.md; canonical policy legal addendum in TASKHARBOR_POLICIES.md. Advocate review and actual regulatory/entity status remain pending; drafts are not for signature/publication. See PHASES/Phase_Two.md. |

| 2026-12-11 | Phase Four specification started | Member journey, task/workspace contracts, claim/expiry, submission/review/appeals, wallet visibility, accessibility and 30 QA scenarios committed in `PHASES/DELIVERABLES/MEMBER_EXPERIENCE_AND_TASK_LIFECYCLE.md`; see `PHASES/Phase_Four.md`. Phase remains active pending Owner review and cross-phase coordination. |

| 2026-12-11 | Phase Four completed (product specification scope) | Member journeys, marketplace/task-card disclosure, versioned workspace contracts, atomic claim/expiry rules, submission/review/correction/appeals, wallet visibility, privacy/accessibility, journey diagrams and 30 QA scenarios committed in `PHASES/DELIVERABLES/MEMBER_EXPERIENCE_AND_TASK_LIFECYCLE.md`; Phase Two/Three alignment recorded. Implementation and automated QA deferred to Phase Ten/Eleven; legal/Owner gates remain. See `PHASES/Phase_Four.md`. |
| 2026-12-11 | Phase Five completed (staff operating specification scope) | Organization, role/permission catalogue, separation of duties, 11 department SOPs, admin sitemap/wireframes, queue/KPI definitions, escalation/RACI and staff lifecycle committed in `PHASES/DELIVERABLES/STAFF_ORGANIZATION_AND_OPERATIONS.md`; Owner decisions and downstream Phase Six/Eight/Nine dependencies remain. See `PHASES/Phase_Five.md`. |


| 2026-12-11 | Phase Seven completed (client portal specification scope) | Organization identity/invitations, client roles, portal journeys, campaign metric dictionary, billing/financial visibility, report/export snapshots, notifications, support, privacy/threat controls and acceptance tests committed in `PHASES/DELIVERABLES/CLIENT_PORTAL_REPORTING_BILLING_AND_SUPPORT.md`; see `PHASES/Phase_Seven.md`. Phase Six financial formulas, Phase Two legal/contract approvals, and Phase Eight/Nine privacy/security controls remain dependencies for implementation. No code, live data or deployment changed. |


| 2026-12-11 | Phase Eight specification prepared | Threat taxonomy, prevention and detection controls, case lifecycle, human decision matrix, appeals, privacy/retention requirements, governance metrics and red-team scenarios committed in `PHASES/DELIVERABLES/TRUST_SAFETY_AND_INVESTIGATIONS_FRAMEWORK.md`; Phase Eight remains active pending Owner, legal/privacy, Phases Five–Seven and Phase Nine review. |


| 2026-12-11 | Phase Nine security architecture drafted | Trust boundaries, identity/session, server-side RBAC/ABAC, data classification, audit event architecture, scoped emergency controls, backup/restore, idempotent jobs/webhooks, incident response, secure development and 35 proposed security tests committed in PHASES/DELIVERABLES/SECURITY_ARCHITECTURE_AUDIT_AND_RESILIENCE_SPEC.md. Phase Nine remains active pending Phase Five–Eight review, Owner/legal/privacy decisions, Phase Ten technology mapping and implementation-level security verification. No code, live data or deployment changed. |


| 2026-12-11 | Phase Ten technical discovery started | Claimed Phase Ten and inspected the accessible GitHub tree/source/docs. Added the technical discovery, reuse/replace matrix, architecture ADRs, hosting shortlist, rebuild blueprint, data retention/migration plan, local setup and acceptance gates in PHASES/DELIVERABLES/TECHNICAL_DISCOVERY_ARCHITECTURE_AND_REBUILD_FOUNDATION.md. Added Node 24 GitHub Actions syntax/test workflow and corrected README root setup instructions. Local checkout was not accessible; git clone failed DNS resolution, so tests were not run here. Phase remains in progress pending CI evidence, local source manifest verification, active Phase Six/Eight/Nine interface reviews and Owner approvals.

| 2026-12-11 | Phase Ten CI baseline verified | GitHub Actions run 48725054879 (job 149780425562) completed successfully on commit b18b5e0c38f6dd915db3008fba539cbc4ddcd8fe. Node 24 setup, JavaScript syntax checks and npm test passed. This validates the tracked remote snapshot only; Owner local checkout/manifest verification and cross-phase/Owner approvals remain open. |


| 2026-12-17 | Owner decisions O-01–O-20 consolidated | Added the Owner Decision Register and Cross-Phase Policy Consolidation, updated the canonical policy addendum, and linked the outstanding work in this TODO. The addendum distinguishes resolved Owner direction from unresolved legal/commercial facts. No application code, database, live records, payment integrations or deployment changed. See `PHASES/DELIVERABLES/OWNER_DECISION_REGISTER_AND_CROSS_PHASE_CONSOLIDATION.md`. |

| 2026-12-17 | Phase-owner incorporation coordinated | Added dated O-13–O-15/O-19 supplements to Phase Four and its member deliverable; O-16/O-19 to Phase Five and staff deliverable; O-03–O-09/O-18 to Phase Six and finance deliverable; O-10–O-12/O-20 to Phase Seven and client portal deliverable; O-14/O-15/O-19 to Phase Eight and Trust & Safety deliverable; O-11/O-12/O-16/O-20 to Phase Nine and security deliverable; O-12 to Phase Ten and technical discovery deliverable. Ownership markers and historical execution records preserved. Cross-document policy audit completed at specification-overlay level; external/legal/technical gates remain open and no phase is marked complete by this update. See branch docs/phase-owner-decision-incorporation-20261217. |