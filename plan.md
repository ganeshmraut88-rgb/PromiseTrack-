# PromiseTrack Implementation Plan

## Current Status

The PRD, product context, implementation plan, portfolio landing page, and interactive HTML screen prototype are in place. The prototype demonstrates representative and manager workflows with in-memory sample data. Backend services, persistent storage, authentication, and production offline sync remain planned work.

## 1. Project Setup

- [ ] Confirm repository structure and package manager.
- [ ] Create a TypeScript monorepo or initialise separate mobile and web applications.
- [ ] Configure environment variables and secret handling.
- [ ] Add shared linting, formatting, test, and build scripts.
- [ ] Establish continuous integration for tests and builds.
- [ ] Create seed data for representatives, managers, customers, commitments, and outcomes.

## 2. Domain and Data Foundation

- [ ] Design the database schema for teams, users, customers, commitments, outcomes, reminders, and audit entries.
- [ ] Add enums for commitment status and user roles.
- [ ] Implement data validation at API boundaries.
- [ ] Create migrations and seed scripts.
- [ ] Add append-only audit-entry creation for commitment changes.

**Exit criteria:** The schema can represent the complete commitment lifecycle and preserve history.

## 3. Authentication and Access Control

- [ ] Implement sign-in and session management.
- [ ] Add representative and manager roles.
- [ ] Protect API routes and dashboard pages.
- [ ] Restrict representatives to their permitted commitments.
- [ ] Allow managers to view team-level commitments and verify outcomes.
- [ ] Add access-control tests.

**Exit criteria:** Users only access data permitted for their role and team.

## 4. Mobile Commitment Capture

- [ ] Build the representative home view.
- [ ] Build the commitment creation flow.
- [ ] Minimise required fields and validate against the 60-second entry target.
- [ ] Add customer search or lightweight customer creation.
- [ ] Capture category, due date, expected value, and notes.
- [ ] Support editing and status updates.
- [ ] Prevent duplicate submissions with stable client identifiers.

**Exit criteria:** A representative can create a complete commitment quickly and reliably.

## 5. Offline Synchronisation

- [ ] Add local persistence for commitments.
- [ ] Queue creates and updates made while offline.
- [ ] Show online, offline, and pending-sync states.
- [ ] Implement idempotent API writes.
- [ ] Retry safely after network recovery.
- [ ] Display synchronisation conflicts or failures clearly.
- [ ] Test repeated sync attempts for duplicate prevention.

**Exit criteria:** Local saves survive connectivity loss and synchronise once when connectivity returns.

## 6. Follow-Up Reminders

- [ ] Implement reminder scheduling.
- [ ] Send approaching-due and overdue notifications.
- [ ] Add in-app reminder states.
- [ ] Allow users to mark a reminder as handled or reschedule it.
- [ ] Log reminder actions in the audit history.
- [ ] Test due-date and timezone behaviour.

**Exit criteria:** Representatives receive timely, accurate follow-up prompts.

## 7. Outcomes and Verification

- [ ] Add actual-outcome capture.
- [ ] Support outcome status and realised value.
- [ ] Build manager verification and rejection flows.
- [ ] Preserve outcome and verification history.
- [ ] Define and document verification failure handling.
- [ ] Add outcome workflow tests.

**Exit criteria:** Commitments can move from capture to verified outcome with a complete audit trail.

## 8. Manager Dashboard

- [ ] Build summary cards for active commitments and fulfilment.
- [ ] Add team, representative, date, category, and status filters.
- [ ] Surface overdue and missed commitments.
- [ ] Show verification queues and failure reasons.
- [ ] Provide commitment detail and lifecycle history.
- [ ] Verify dashboard loading performance.

**Exit criteria:** Managers can identify performance issues and take action within the dashboard.

## 9. Security and Auditability

- [ ] Encrypt sensitive data at rest and in transit.
- [ ] Configure secure authentication and session cookies or tokens.
- [ ] Add request validation and rate controls.
- [ ] Implement audit entries for all lifecycle changes.
- [ ] Add role-based and team-based API tests.
- [ ] Document privacy and retention decisions.

**Exit criteria:** Data access is controlled and commitment history is traceable.

## 10. Testing and Quality

- [ ] Add unit tests for domain rules.
- [ ] Add API integration tests for core workflows.
- [ ] Add mobile flow tests for capture and offline sync.
- [ ] Add dashboard tests for filters and verification.
- [ ] Add load checks for representative lists and dashboards.
- [ ] Run automated lint, type-check, test, and build commands.

**Exit criteria:** Critical workflows pass automated tests and CI.

## 11. Portfolio Polish

- [ ] Create realistic seed data and demo scenarios.
- [ ] Add screenshots or a short product walkthrough.
- [ ] Write setup and deployment documentation.
- [ ] Document architecture decisions and trade-offs.
- [ ] Add environment and API examples.
- [ ] Publish the repository with a concise case-study summary.

## Suggested Delivery Phases

### Phase 1: Working MVP

Authentication, commitment capture, commitment list, outcome recording, basic dashboard, database, and tests.

### Phase 2: Reliability

Offline synchronisation, idempotent writes, audit history, role controls, and reminders.

### Phase 3: Portfolio Experience

Dashboard analytics, seed/demo flows, deployment, screenshots, and documentation.
