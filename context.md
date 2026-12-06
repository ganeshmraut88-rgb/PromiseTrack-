# PromiseTrack Project Context

## Product Summary

PromiseTrack is a commitment-management application for field sales teams. It helps sales representatives record customer commitments, track due dates and expected values, receive follow-up reminders, and record actual outcomes. Sales managers use a consolidated dashboard to monitor fulfilment and identify missed opportunities.

PromiseTrack is a supporting sales tool, not a CRM replacement. It must integrate naturally into existing field-sales workflows and avoid duplicating order processing or payment collection.

## Problem

Field sales teams do not have a reliable, consistent way to track commitments from the initial customer discussion through fulfilment. This leads to missed follow-ups, limited management visibility, and lost revenue.

## Target Users

### Primary persona: Field Sales Representative

- Captures commitments during or immediately after customer visits.
- Needs fast entry, clear due dates, and timely reminders.
- Often works in areas with unreliable internet connectivity.
- Cares about ease of use and confirmed fulfilment outcomes.

### Secondary persona: Sales Manager

- Reviews team commitments, due dates, and fulfilment status.
- Needs an accurate, consolidated dashboard and useful exceptions.
- Cares about follow-up completion, verified outcomes, and team accountability.

## Goals

- Increase customer commitments captured by field sales representatives.
- Increase the percentage of commitments followed up within the agreed timeline.
- Improve fulfilment and verification rates.
- Give managers clear visibility into commitments and outcomes.

## Non-Goals

- Building or replacing a complete CRM.
- Managing sales orders end-to-end.
- Collecting payments.
- Combining commitment tracking with employee attendance or GPS monitoring.
- Route planning or sales-route optimisation.
- Requiring representatives to switch among multiple applications to manage commitments.

## Core Features

1. **Commitment capture**
   - Mobile-friendly entry for customer, commitment description, category, due date, and expected value.
   - Fast creation workflow designed for completion within 60 seconds.

2. **Commitment tracking**
   - Statuses, due dates, categories, expected values, and actual outcomes.
   - Search and filter views for personal and team commitments.

3. **Follow-up reminders**
   - Timely notifications for approaching and overdue commitments.
   - Escalation or manager visibility for consistently missed follow-ups.

4. **Outcome verification**
   - Representatives record the realised outcome and supporting details.
   - Managers verify or reject outcomes through an auditable workflow.

5. **Manager dashboard**
   - Team-level commitment volume and fulfilment metrics.
   - Overdue commitments, verification failures, and opportunity trends.

6. **Audit history**
   - Every create, update, reminder, verification, and outcome action is traceable.
   - Sensitive changes show who made them and when.

## Success Metrics

### North Star Metric

Percentage of verified customer commitments fulfilled within the agreed timeline.

### Leading Metrics

- Number of active representatives.
- Commitments captured per active representative.
- Percentage of commitments followed up on time.
- Commitment fulfilment rate.

### Guardrail Metrics

- Commitment drop-off rate.
- D30 representative inactivity rate.
- Outcome verification failure rate.
- Duplicate or unsynchronised records.

## Functional Requirements

- Representatives must capture commitments through a mobile application.
- Commitments must support categories, due dates, expected values, status, and actual outcomes.
- Representatives must receive timely follow-up reminders.
- Managers must view fulfilment through a consolidated dashboard.
- Users must be able to search and filter commitments.
- Role-based access must separate representatives and managers.
- Outcome verification must preserve an audit trail.

## Non-Functional Requirements

| Area | Requirement |
|---|---|
| Performance | Commitments load within 3 seconds; dashboards load within 5 seconds |
| Accuracy | Commitment records and actual outcomes remain accurate and consistent |
| Reliability | Saved commitments sync after network recovery without duplication |
| Security | Encrypt data in transit and at rest; enforce role-based access |
| Transparency | Maintain an auditable history of changes and actions |
| Usability | Representatives create a commitment within 60 seconds |

## Recommended Portfolio MVP Stack

The following stack is a practical starting assumption:

- **Mobile:** React Native with Expo
- **Manager dashboard:** Next.js with TypeScript
- **API:** NestJS or Next.js API routes
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** External hosted identity provider or a managed auth service
- **Offline storage:** SQLite or WatermelonDB
- **Background jobs:** Scheduled job runner for reminders
- **Deployment:** Managed web/mobile services with environment-based configuration

The implementation may be adjusted if repository constraints or learning goals require a simpler stack.

## Proposed Architecture

- A shared API exposes commitment, outcome, notification, and dashboard capabilities.
- The mobile client uses local persistence and queues changes while offline.
- The server reconciles queued changes using stable client-generated identifiers.
- The dashboard reads aggregated or pre-computed metrics from the API.
- Audit records are append-only and associated with the acting user.

## Data Model

Core entities:

- `User`
- `Role`
- `Customer`
- `Commitment`
- `CommitmentStatus`
- `CommitmentOutcome`
- `CommitmentAuditEntry`
- `Reminder`
- `Team`

## User Experience Principles

- Mobile-first and touch-friendly.
- Minimise required fields.
- Use clear status labels and overdue indicators.
- Optimise the primary capture flow for repeat use.
- Make network status and pending synchronisation visible.
- Prevent accidental duplicate submissions.
- Keep manager dashboards focused on exceptions and actions.

## Assumptions

- A customer or account record may initially be represented by a name and identifier instead of requiring a full CRM integration.
- Managers are responsible for outcome verification.
- Email and push notifications are both viable reminder channels.
- The MVP has representatives and managers in distinct roles.
- Offline support is required for the representative workflow.
- Authentication and organisational team structures are outside the first portfolio build unless a shared backend requires them.

## Portfolio Deliverables

- A polished mobile commitment capture and tracking experience.
- A responsive manager dashboard.
- A documented offline synchronisation strategy.
- Seed data and demonstration flows.
- Tests covering capture, reminders, outcome verification, sync, and access control.
- Architecture and API documentation.
- A case study describing the problem, decisions, trade-offs, and measured demo outcomes.

## Current Prototype Status

The repository includes an integrated, standalone HTML prototype with representative and manager screen flows. It uses illustrative sample data stored in page memory. It does not currently implement authentication, a backend, persistent storage, real notifications, offline synchronisation, or production access controls. The recommended stack above describes a possible future implementation, not the current prototype.
