This File is under use
# PHASES — TaskHarbor Rebuild Work Queue

This folder is the authoritative phase queue for the TaskHarbor transformation. Read the entire selected phase document before acting.

## Queue rules
1. A phase is available only when its first line does **not** contain the exact phrase `This File is under use`.
2. A chat claims one phase by inserting `This File is under use` as the literal first line of that phase document and committing that claim before development begins. Add the chat/session identifier and claim timestamp on the next line.
3. Never claim a second phase while another phase is active unless the Owner explicitly authorizes parallel work and dependencies are satisfied.
4. Read the complete repository instructions, the complete selected phase file, the policy file, the admin architecture file, the project to-do list and all referenced source documents before making changes.
5. Complete every milestone, target, acceptance test, documentation update and handover requirement in the selected phase. Do not report completion while any required item is incomplete.
6. Every newly created text/source file must begin with the exact phrase `This File is under use` on line 1, expressed as a valid comment for that file type. Do not break strict formats such as JSON, lockfiles, images, generated binaries or formats that reject comments. For those, record the path and reason in `PHASES/FILE_MARKERS.md`.
7. Existing files being edited do not need a marker added merely because they are edited. If a new file is created, marker goes in before substantive content.
8. The marker is a work-ownership lock, not a claim that a file is finished. Keep it until the Owner or phase coordinator explicitly clears it.
9. Work from the local project as the assumed source of truth. Do not assume the old hosted app is the deployment target. Rehosting, replacing the stack, redesigning the database or retiring old code are permitted if the phase evidence justifies them.
10. No production deployment, live-data destruction, paid-service activation, domain switch, or irreversible migration without explicit Owner approval.
11. Never invent successful tests, provider agreements, legal clearance, customer activity, revenue, user counts or deployment status.
12. If blocked by missing access, a contradictory decision, unsafe requirement or unavailable service, stop the affected work, document the blocker and do not claim success.

## Phase sequence
- Phase One — Product vision, operating model and governance.
- Phase Two — Policy consolidation, legal verification and agreements.
- Phase Three — Client acquisition, campaign lifecycle and marketplace business model.
- Phase Four — Member experience, task engine and work lifecycle.
- Phase Five — Staff organization, admin workspace and operational workflows.
- Phase Six — Treasury, funding, earnings, withdrawals and accounting.
- Phase Seven — Client portal, reporting, billing visibility and support.
- Phase Eight — Trust, safety, fraud prevention, investigations and appeals.
- Phase Nine — Security architecture, audit logs, emergency controls and reliability.
- Phase Ten — Technical discovery, architecture selection and rebuild foundation.
- Phase Eleven — Integration, full QA, hosting/rehosting, migration and consolidated release.

Dependencies are intentional. A later phase may refine an earlier specification, but it must record the change and keep the documents consistent.

## Phase status
The absence of the marker means a phase is unclaimed; it does not mean completed. A phase is complete only when its own acceptance criteria are met and its final evidence/handover is committed.

See `PHASES/UNIVERSAL_PHASE_EXECUTION_PROMPT.md` for the reusable prompt.
