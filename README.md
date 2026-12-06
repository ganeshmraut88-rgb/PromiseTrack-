<div align="center">

# PromiseTrack

### Commitments, kept in view.

**A field-sales product concept for capturing customer promises, following up on time, and seeing what gets fulfilled.**

[**Open the live portfolio**](https://ganeshmraut88-rgb.github.io/PromiseTrack-/) · [Explore the interactive prototype](./Prototype%20Screens/code.html) · [Product context](./context.md)

[![Deploy portfolio to GitHub Pages](https://github.com/ganeshmraut88-rgb/PromiseTrack-/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/ganeshmraut88-rgb/PromiseTrack-/actions/workflows/pages.yml)

</div>

---

> **Portfolio demo:** This repository contains a responsive project landing page and an interactive HTML prototype with illustrative sample data. It is not a production service: authentication, backend APIs, persistent storage, live notifications, and offline sync are not implemented.

## The case study

| | |
|---|---|
| **Problem** | Field sales teams lose track of customer commitments between the conversation and the outcome. |
| **Users** | Field sales representatives and their managers. |
| **Product direction** | A quick mobile workflow for representatives, paired with a clear manager portal. |
| **North Star** | Verified commitments fulfilled within the agreed timeline. |

PromiseTrack is designed to fit alongside existing sales tools. It is not intended to replace a CRM or manage order processing, payment collection, attendance, GPS tracking, or route planning.

## Take a look

The portfolio site is deployed from `main` with GitHub Pages. The prototype can also be opened directly from the repository:

1. Open [Prototype Screens/code.html](./Prototype%20Screens/code.html).
2. Switch between **Mobile Rep App** and **Web Manager Portal**.
3. Use the journey shortcuts to jump into capture, follow-up, outcome recording, and manager views.

The integrated prototype covers representative sign-in, home, customers, customer details, commitment capture and details, follow-ups, outcome recording, notifications, profile, and manager dashboard views.

### Screen explorations

| Representative app | Manager portal |
|---|---|
| [Sign in](./Prototype%20Screens/Field%20Reps%20Screen/m1_login_mobile/code.html) · [Home](./Prototype%20Screens/Field%20Reps%20Screen/m2_representative_home_dashboard/code.html) | [Dashboard](./Prototype%20Screens/Manager%20Screen/w1_manager_dashboard/code.html) · [Commitments](./Prototype%20Screens/Manager%20Screen/w2_commitment_management/code.html) |
| [Customers](./Prototype%20Screens/Field%20Reps%20Screen/m3_customer_list/code.html) · [Customer details](./Prototype%20Screens/Field%20Reps%20Screen/m4_customer_details/code.html) | [Commitment details](./Prototype%20Screens/Manager%20Screen/w3_commitment_details_web/code.html) · [Follow-up monitoring](./Prototype%20Screens/Manager%20Screen/w4_follow_up_monitoring/code.html) |
| [Capture commitment](./Prototype%20Screens/Field%20Reps%20Screen/m5_create_commitment/code.html) · [Commitment details](./Prototype%20Screens/Field%20Reps%20Screen/m6_commitment_details/code.html) | [Team performance](./Prototype%20Screens/Manager%20Screen/w5_team_performance/code.html) · [Customer intelligence](./Prototype%20Screens/Manager%20Screen/w6_customer_intelligence/code.html) |
| [Follow-ups](./Prototype%20Screens/Field%20Reps%20Screen/m7_follow_up_management/code.html) · [Record outcome](./Prototype%20Screens/Field%20Reps%20Screen/m8_record_actual_outcome/code.html) | [Reports and analytics](./Prototype%20Screens/Manager%20Screen/w7_reports_and_analytics/code.html) · [User and roles](./Prototype%20Screens/Manager%20Screen/w8_user_and_role_management/code.html) |
| [Notifications](./Prototype%20Screens/Field%20Reps%20Screen/m9_notifications/code.html) · [Profile](./Prototype%20Screens/Field%20Reps%20Screen/m10_my_profile/code.html) | |

## The workflow

```mermaid
flowchart LR
    A[Rep captures a commitment] --> B[Due date and follow-up are tracked]
    B --> C[Rep records the actual outcome]
    C --> D[Manager reviews fulfilment]
    D --> E[Team learns from verified outcomes]
```

### Product goals

- Make customer commitments fast to capture in the field.
- Improve the percentage of commitments followed up on time.
- Track expected commitments against actual outcomes.
- Give managers visibility into fulfilment and missed opportunities.

### Success measures

- **North Star:** Percentage of verified commitments fulfilled within the agreed timeline.
- **Leading indicators:** Active representatives, commitments per representative, on-time follow-up rate.
- **Guardrails:** Commitment drop-off, D30 inactivity, outcome verification failures.

## Experience principles

- **Fast in the field:** Keep the primary capture flow focused and mobile-first.
- **Clear next steps:** Make upcoming and overdue follow-ups easy to identify.
- **Close the loop:** Preserve the original commitment while recording actual outcomes.
- **Useful oversight:** Focus manager views on fulfilment, exceptions, and action.
- **Reliable by design:** The planned product should handle poor connectivity without duplicate records.

## Run it locally

**Requirements:** Node.js 18 or newer. No dependencies to install.

```bash
npm run dev
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173) for the portfolio landing page. The integrated prototype is linked from there.

```bash
npm run check
```

The prototype loads Tailwind CSS, Google Fonts, and Material Symbols from CDNs, so an internet connection is needed for its full styling. Demo changes are held in page memory and reset on refresh. The local server binds to `127.0.0.1`.

## Requirements and targets

| Area | Product target |
|---|---|
| Commitment loading | Within 3 seconds |
| Dashboard loading | Within 5 seconds |
| Commitment creation | Within 60 seconds |
| Offline reliability | Sync after reconnection without duplicates |
| Security | Encryption in transit and at rest; role-based access |
| Transparency | Auditable commitment history |

These are requirements for the planned application—not measured guarantees of this prototype.

## Technical direction

**Current prototype:** standalone HTML, CSS, and JavaScript with illustrative in-memory state.

**Proposed product implementation:** React Native/Expo for representatives, Next.js/TypeScript for managers, a TypeScript API, PostgreSQL, Prisma, local mobile persistence, and scheduled reminder jobs. These are planning assumptions and have not yet been implemented.

## Project map

| Path | Purpose |
|---|---|
| [`index.html`](./index.html) | Responsive portfolio landing page |
| [`Prototype Screens/`](./Prototype%20Screens/code.html) | Integrated prototype and individual screen explorations |
| [`context.md`](./context.md) | Product context, requirements, personas, and assumptions |
| [`plan.md`](./plan.md) | Phased implementation roadmap |
| [`PromiseTrack PRD.docx`](./PromiseTrack%20PRD.docx) | Original product requirements document |
| [`scripts/`](./scripts/serve.mjs) | Local static server and prototype syntax check |
| [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) | GitHub Pages deployment |

## Roadmap

1. **Foundation:** data model, app structure, authentication, and access control.
2. **Representative workflow:** capture, customer context, follow-ups, and outcomes.
3. **Reliability:** offline queue, idempotent sync, audit history, and reminders.
4. **Manager workflow:** fulfilment dashboard, filters, and outcome verification.
5. **Portfolio quality:** automated tests, deployment evidence, and measured case-study results.

See the detailed [implementation plan](./plan.md).

## Sample data and privacy

All names and contact details in the screens are illustrative placeholders. No real customer contact numbers or street addresses are included. Do not enter real customer information into the prototype.

## Project screenshots

These visuals show the product story from the field-sales problem through the proposed experience and feature priorities.

| **01 · Product overview** | **02 · User personas and journey** |
|---|---|
| <img src="./Project%20screenshot/PromiseTrack1.png" alt="PromiseTrack overview: users, problem, key challenges, workflow, and intended outcomes" width="100%"> | <img src="./Project%20screenshot/PromiseTrack2.png" alt="Illustrative field representative and sales manager personas with the customer journey" width="100%"> |

| **03 · Product strategy and prioritisation** | **04 · Mobile and manager experience** |
|---|---|
| <img src="./Project%20screenshot/PromiseTrack3.png" alt="PromiseTrack core capabilities, illustrative RICE prioritisation, and north star metric" width="100%"> | <img src="./Project%20screenshot/PromiseTrack4.png" alt="PromiseTrack representative mobile app and sales manager web portal experience" width="100%"> |
