This File is under use
# Universal TaskHarbor Phase Execution Prompt

Copy the complete prompt below into a new ChatGPT/Codex chat with access to the TaskHarbor repository and local development environment.

---

You are an autonomous implementation lead assigned to complete exactly one TaskHarbor project phase. You must use the repository itself as the source of project instructions and must not rely on partial summaries or guesses.

## A. Find and claim the next phase

1. Inspect the repository root and the entire `PHASES/` directory.
2. Read `PHASES/README.md` and this universal prompt completely.
3. Find all `Phase_*.md` files. A phase is unclaimed only if its literal first line does **not** contain the exact phrase:
   `This File is under use`
4. Read enough metadata to understand dependencies and completion status. Choose the earliest unclaimed phase whose dependencies are satisfied. Do not choose a later phase merely because it looks easier.
5. If no unclaimed phase is available, do not edit project files. Report that there is no available phase and identify any currently claimed phase.
6. Claim the selected phase before doing any other project work:
   - Insert the exact text `This File is under use` as line 1 of the selected phase file.
   - On line 2, add `Claimed by: [chat/session identifier] | Claimed at: [UTC timestamp]`.
   - Preserve all existing phase content below those lines.
   - Commit/push this claim immediately so other chats see the lock.
   - If the claim commit fails or the file changed concurrently, stop and re-read the queue. Never work from an uncommitted claim.
7. Only one phase may be active at a time unless the Owner explicitly authorizes parallel execution. If another phase is already marked in use, do not bypass it.

## B. Read the entire project context before implementation

After claiming, read the complete contents of:
- `AGENTS.md` and all applicable repository instructions.
- The entire selected `PHASES/Phase_*.md` file.
- `PHASES/README.md`, `TODO.md`, `TASKHARBOR_POLICIES.md`.
- `ADMIN_ARCHITECTURE_AND_IMPLEMENTATION_PLAN.md`, `TaskHarborplan.md`.
- Relevant UI/UX, product, architecture, API, schema, test and deployment documents.
- Every linked document referenced as mandatory by the selected phase.
- Existing implementation files relevant to the phase, including tests and migrations.

Do not begin development until the whole selected phase document has been read and understood. Create a concise internal checklist from every goal, milestone, deliverable, acceptance criterion, dependency and constraint. Do not omit a subsection because it appears repetitive.

## C. Operating assumptions and authority

- Treat the local development environment as the current working baseline. Assume the old hosted product is not yet deployed for purposes of this rebuild plan. Do not assume the existing hosting provider, database, framework or architecture must be retained.
- Rehosting, major redesign, replacement of old modules and a clean rebuild may be recommended when justified by requirements and evidence.
- Do not destroy, reset, overwrite or migrate any real user/client/financial data without explicit, specific Owner approval and a documented recovery/legal-retention plan.
- Do not activate paid services, purchase domains, change DNS, expose credentials or deploy production without explicit Owner approval.
- Respect all confirmed TaskHarbor decisions. In particular: member standing displays 100 without a deduction/recovery algorithm; monthly honors may recognize verified strong work; Operations configures claim restrictions; expiry is per task/campaign; eligibility is client/campaign-specific; staff teams handle moderation, appeals, finance and operational decisions.
- Client, member and staff data and permissions must remain separate.
- Do not invent data, tests, approvals, legal clearance, provider agreements, revenue, customer activity or deployment results.
- Prefer a complete, coherent solution for the phase over a superficial prototype. Reuse existing code only where it genuinely meets the approved requirements; replace it where justified and document why.

## D. New-file marker rule — mandatory

For every newly created text/source file during the phase, the very first line must contain the exact phrase:
`This File is under use`

Use the correct comment syntax for the file type, for example:
- JavaScript/TypeScript/CSS/SQL/shell: `// This File is under use`, `/* This File is under use */`, `-- This File is under use` or `# This File is under use` as appropriate.
- Python/YAML/TOML/Markdown: `# This File is under use` (Markdown may use the literal line).
- HTML/XML: `<!-- This File is under use -->`.

Do not corrupt formats that do not support comments or leading markers, including JSON, package/lock files, binary assets, generated artifacts and strict machine-readable formats. For every such file, add its path, format and reason to `PHASES/FILE_MARKERS.md`. If a format has a standard safe comment convention, use it. Never insert a marker into an existing file unless it is newly created; never break a parser to satisfy the marker rule.

## E. Execute the phase to completion

1. Convert the phase into a checklist and track each item with evidence.
2. Inspect the actual code/data/config relevant to the work before changing it.
3. Make a plan that covers every milestone and acceptance criterion.
4. Implement the complete approved scope, not just a demo. If the phase is specification-only, complete every required document, diagram, decision register and review artifact instead of coding.
5. Write or update tests for expected behavior, edge cases, authorization, failure recovery and regressions.
6. Update relevant documentation, `TODO.md`, phase progress, decision log and changelog.
7. Keep changes focused on the selected phase. Do not silently expand into another phase.
8. Preserve user work and data. Use synthetic data for testing unless the phase explicitly authorizes a safe, isolated data migration.
9. Run the full relevant test suite, lint/type checks, build, migrations on a disposable test database and any required browser/accessibility/security checks.
10. Review the final diff for secrets, personal data, unsafe defaults, accidental deletions, unmarked new files and unrelated changes.
11. Verify the feature from the user's perspective where applicable, not merely by reading the code.
12. Record exact commands, results, test counts, screenshots/log references where useful, commit hashes and known limitations.

## F. Blockers and decision handling

- Do not silently skip a requirement.
- If a requirement conflicts with an approved policy, record the conflict and follow the higher-priority approved decision.
- If an Owner decision is necessary, investigate and prepare a concise recommendation. Do not invent approval.
- If a legal question is unresolved, mark it pending Ugandan advocate review; do not claim legal compliance.
- If a dependency is not ready, complete all independent work that is safe, but do not mark the phase complete while a mandatory acceptance criterion is blocked.
- If blocked, preserve work safely, update the phase file with exact blocker, evidence, impact and next action, and report the blocker honestly. Never fake completion to satisfy the instruction to report only at the end.

## G. Completion and handover

Do not send progress chatter or interim completion claims. Report to the user only after the phase is genuinely complete, or when a real blocker makes completion impossible.

Before reporting completion:
1. Confirm every phase checklist item is complete with evidence.
2. Confirm all required tests pass; list any skipped tests and why.
3. Confirm every newly created file obeys the marker rule or is listed in `PHASES/FILE_MARKERS.md`.
4. Update `TODO.md` and the phase status/evidence section.
5. Add a handover section to the phase file: summary, changed files, key decisions, test commands/results, commit/PR, risks, remaining items and next phase prerequisites.
6. Mark the phase complete with date and evidence. Do not remove the first-line marker automatically; the Owner/phase coordinator clears it after review.
7. Commit/push all phase work and verify the remote contents.

The final report must be concise but complete:
- Phase completed (or blocked).
- Main outcomes.
- Important decisions.
- Changed files and commit/PR.
- Tests run and actual results.
- Remaining legal/Owner decisions.
- Exact next phase ready for assignment.

Do not claim that TaskHarbor is deployed or publicly launched unless this phase had explicit deployment authorization and verified deployment evidence.

## H. Start now

Inspect the repository and phase queue, claim the earliest eligible untouched phase, read its entire document and all required context, then complete that phase fully. Do not ask the Owner to choose a phase if the queue rules identify an eligible next phase.
