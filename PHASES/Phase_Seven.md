This File is under use
Claimed by: ChatGPT GPT-6 (TaskHarbor parallel execution session) | Claimed at: 2026-12-11T08:33:55+03:00
# Phase Seven — Client Portal, Reporting, Billing Visibility and Support

## Purpose
Design a trustworthy client-facing product that lets each business monitor its campaigns, understand spend and delivery, obtain reports and resolve issues without accessing TaskHarbor internal systems.

## Goals
- Give clients meaningful transparency and control over reporting preferences.
- Provide clear campaign performance and client financial records.
- Protect member privacy and TaskHarbor internal operations.
- Support organizations with multiple individually authenticated users.

## Milestones

### 1 — Client identity and organization
Define client account, organization, verified owners, invited users, team membership, account recovery, MFA/verification where needed, organization ownership transfer and offboarding.

### 2 — Client roles and permissions
Define owner, campaign manager, finance viewer and general viewer. Scope all access by organization and campaign. Client roles cannot approve member submissions, edit internal ledger, process payouts, grant staff permissions or view another client.

### 3 — Campaign dashboard
Define status, tasks published/available, claims/in progress, submissions, pending review, approved, rejected, completed, aggregate approved rewards, aggregate actually paid to participants, funded budget, reserved/committed, remaining and last-updated timestamp. Define each metric precisely.

### 4 — Client financial records
Show only client payments, invoices, receipts, TaskHarbor fees, refunds, credits, outstanding client obligations and client transaction history. Aggregate participant spend; no names, individual earnings, payout destinations, internal member wallets or staff finance actions.

### 5 — Reporting and exports
Define PDF and spreadsheet-compatible exports, date ranges, timezone, report generation timestamp, metric definitions, scheduled email frequency and download audit. Dashboard access and email subscriptions are separate choices.

### 6 — Notifications and milestones
Define configurable campaign milestone notices, default in-app notifications, optional email, duplicate suppression, delivery tracking and user preferences.

### 7 — Client support centre
Define reference numbers, campaign association, issue categories, attachments, status, staff replies, response history, escalation and closure. Support staff receive only scoped context.

### 8 — Secure access and privacy
Design revocable invitations, expiry/session exchange, secure authentication, rate limits, access logs, export controls, organization isolation and negative tests proving no cross-client access.

## Deliverables
Client journey and sitemap; organization and role model; dashboard metric dictionary; financial reporting specification; export specification; notification preference model; support workflow; privacy/threat model; acceptance test scenarios.

## Acceptance criteria
Clients can reconcile their own campaign funding and delivery without seeing member PII or internal financial records. Every query/export is organization-scoped server-side. Email reporting is optional and separate from portal access. Support and team roles are auditable.

## Development instruction
Do not use mock metrics as real data. Prototypes must be labeled as prototypes. Coordinate financial definitions with Phase Six and client agreement clauses with Phase Two.
