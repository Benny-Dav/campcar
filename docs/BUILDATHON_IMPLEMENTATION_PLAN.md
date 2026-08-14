# CampusRide Buildathon Implementation Plan

## 1. Objective

Build a lean, demo-ready CampusRide MVP in one month for the Moolre Startup Cup.

The MVP should prove one core workflow:

> A student requests a campus ride, pays digitally through Moolre, a student operator completes the ride, and the admin dashboard records the transaction, ride status, revenue, and operator commission.

The product should be built as a mobile-first PWA with role-based views for:

* Rider
* Operator
* Admin

---

## 2. Build Principles

### Prioritize Demo Reliability

The MVP must work consistently during judging. A smaller stable system is better than a broad unstable one.

### Make Moolre Central

Moolre should power a core workflow, not appear as a minor integration.

Priority Moolre use cases:

1. Rider payment collection.
2. Payment status verification.
3. Admin-visible transaction reference.
4. Operator commission calculation.
5. Optional operator payout/disbursement demo.
6. Optional USSD concept or prototype.

### Build Mobile First

Riders and operators should feel like they are using a mobile app, even though the product is a web app.

### Avoid Heavy Mobility Infrastructure

Do not spend the month building:

* Native mobile apps.
* Live GPS tracking hardware.
* Complex dispatch algorithms.
* Full route optimization.
* Full checkpoint operations.
* Dashcam integration.

---

## 3. Recommended MVP Stack

### Frontend

Recommended:

* Next.js
* React
* Tailwind CSS

Reasoning:

* Fast development.
* Good mobile-first UI workflow.
* API routes can live in the same project.
* Easy deployment.

### Backend

Recommended:

* Next.js API routes or server actions.

### Database

Recommended:

* Firebase Authentication.
* Cloud Firestore.

Reasoning:

* Fast setup for buildathon demo accounts.
* Avoids Supabase capacity limits.
* Firestore is sufficient for the prototype's simple role, ride, payment, and earnings records.
* Good enough for MVP.

Future production option:

* Supabase Postgres or another relational database may be reconsidered after the buildathon for stronger reporting, reconciliation, and operational analytics.

### Deployment

Recommended:

* Vercel for app deployment.
* Firebase for authentication and database.

### External API

* Moolre Collections API.
* Moolre Payment Link or Payment Initiation API.
* Moolre Payment Status API.
* Moolre webhook if available and stable.
* Moolre Disbursement API if time allows.

---

## 4. MVP Feature Set

## Must Have

These are required for a strong buildathon demo.

### Rider

* Rider-only mobile phone OTP login.
* Select pickup.
* Select drop-off.
* View fare estimate.
* Request ride.
* View assigned operator.
* Start Moolre payment.
* See payment status.
* See ride completion receipt.

### Operator

* Restricted operator access provisioned off-app for the MVP.
* Toggle availability.
* View pending ride.
* Accept ride.
* Mark arrived.
* Start ride.
* Complete ride.
* View commission earned.

### Admin

* Restricted admin access provisioned off-app for the MVP.
* View total rides.
* View active rides.
* View completed rides.
* View total revenue.
* View paid/unpaid rides.
* View operator commission.
* View Moolre transaction reference.
* View recent ride logs.

### Backend

* User roles.
* Campus locations.
* Ride records.
* Ride status transitions.
* Payment records.
* Moolre transaction reference storage.
* Seeded demo data.

---

## Should Have

These improve the demo but should not block the core workflow.

* Payment webhook handling.
* Payment status polling fallback.
* Operator payout/disbursement demo.
* Admin payout status.
* Ride cancellation.
* SMS notification or simulated notification.
* Basic map view using static campus pins.

---

## Could Have

Only build these after the main demo is stable.

* USSD ride request prototype.
* Key checkpoint status.
* Rating system.
* Demand heatmap.
* AI-generated admin insights.
* Student survey capture.

---

## Do Not Build

Avoid these during the one-month build.

* Native iOS app.
* Native Android app.
* Live vehicle tracking hardware.
* Dashcam integration.
* Full KYC/student ID verification.
* Complex driver scheduling.
* Real-time multiplayer map tracking.
* Multi-campus support.
* Production finance reconciliation.

---

## 5. Core Data Model

### users

Fields:

* id
* full_name
* email
* phone
* role
* university
* verified
* created_at

Roles:

* rider
* operator
* admin

### campus_locations

Fields:

* id
* name
* zone
* latitude
* longitude
* active

### rides

Fields:

* id
* rider_id
* operator_id
* pickup_location_id
* dropoff_location_id
* fare
* status
* payment_status
* payment_id
* requested_at
* accepted_at
* arrived_at
* started_at
* completed_at
* cancelled_at

Statuses:

* requested
* accepted
* arrived
* in_progress
* completed
* cancelled

### payments

Fields:

* id
* ride_id
* amount
* provider
* status
* moolre_reference
* external_reference
* checkout_url
* paid_at
* created_at
* updated_at

Statuses:

* pending
* processing
* paid
* failed

### operator_sessions

Fields:

* id
* operator_id
* available
* started_at
* ended_at

### operator_earnings

Fields:

* id
* operator_id
* ride_id
* gross_fare
* commission_rate
* commission_amount
* platform_amount
* payout_status
* created_at

Payout statuses:

* pending
* queued
* paid
* failed

---

## 6. Standard Build Approach

Use a vertical-slice approach.

Do not build all screens first, then all backend logic, then all integrations. Build one complete path from rider request to admin record as early as possible, then improve it.

Recommended order:

1. Confirm API access and product flow.
2. Set up project, deployment, Firebase, and environment variables.
3. Create data model and seed demo data.
4. Build role-based app shell.
5. Build a no-payment ride lifecycle.
6. Add Moolre payment collection.
7. Add admin financial visibility.
8. Add polish, fallback paths, and pitch assets.

### Auth Clarification

Clarification saved on June 5, 2026:

The public login page should be tailored to riders only and should use mobile phone OTP rather than email/password. The login page should not say or imply "demo access." Operators and admins should not have open public login choices in the rider app during the MVP. Their access should be provisioned off-app for now, then later moved to invite-only/operator-admin routes with stricter controls.

Clarification saved on June 18, 2026:

The rider signup flow should collect a rider name after OTP verification before completing account creation. The prototype may persist onboarding completion, rider session, and rider name in browser localStorage so refreshes do not force repeated onboarding/signup during demos. Production should replace this with real auth/session persistence.

This order keeps the project demonstrable from the first week and reduces the risk of discovering integration problems too late.

---

## 7. Sequential One-Month Implementation Plan

## Phase 0: Pre-Build Decisions

### Timeline

Day 0 or the first half of Day 1.

### Goal

Lock the scope before coding.

### Steps

1. Confirm the exact Moolre APIs available for the buildathon:
   * Collections or payment links.
   * Payment status check.
   * Webhook support.
   * Disbursements.
   * USSD availability.
2. Confirm whether you have sandbox or live test credentials.
3. Choose the final stack:
   * Next.js.
   * React.
   * Tailwind CSS.
   * Firebase Authentication.
   * Cloud Firestore.
   * Vercel.
   * Moolre APIs.
4. Choose one campus for the demo:
   * University of Ghana, Legon.
5. Choose 8-12 fixed campus locations.
6. Confirm fare model:
   * Short: GHS 2.
   * Medium: GHS 3.
   * Long: GHS 4.
7. Confirm commission model:
   * Operator: 30%.
   * Platform: 70%.
8. Write the exact demo script before coding.

### Exit Criteria

* Final stack is known.
* Moolre access status is known.
* Demo route and demo accounts are defined.
* No additional MVP features are added without cutting something else.

---

## Phase 1: Project Foundation

### Timeline

Days 1-2.

### Goal

Create a deployed empty app with Firebase connected.

### Steps

1. Create the Next.js project.
2. Install and configure Tailwind CSS.
3. Create Firebase project.
4. Enable Firebase Authentication.
5. Create Cloud Firestore database.
6. Add Firebase config to the app.
7. Add environment variables locally and on Vercel.
8. Create Vercel project and deploy the empty app.
9. Add base routes:
   * `/`
   * `/login`
   * `/rider`
   * `/operator`
   * `/admin`
10. Add shared layout primitives:
   * App shell.
   * Mobile bottom navigation for rider/operator.
   * Admin layout.
   * Loading state.
   * Error state.

### Exit Criteria

* App is deployed on Vercel.
* Firebase connects successfully.
* Basic routes render.
* Environment variables are not hardcoded.

---

## Phase 2: Auth, Roles, and Seed Data

### Timeline

Days 3-4.

### Goal

Allow judges and builders to enter the app as rider, operator, or admin.

### Steps

1. Create Firebase Authentication users for:
   * Rider demo account.
   * Operator demo account.
   * Admin demo account.
2. Create matching Firestore `users` documents with role fields.
3. Add login form.
4. Add role lookup after login.
5. Redirect users by role:
   * Rider to `/rider`.
   * Operator to `/operator`.
   * Admin to `/admin`.
6. Protect role-specific routes.
7. Seed Firestore collections:
   * `campus_locations`.
   * `operator_sessions`.
   * Optional historical `rides`.
8. Add a visible demo account selector on the login screen if it improves judging speed.

### Exit Criteria

* Rider login works.
* Operator login works.
* Admin login works.
* Wrong roles cannot access the wrong dashboard.
* Campus locations are visible in the database.

---

## Phase 3: Static UI and Data Wiring

### Timeline

Days 5-6.

### Goal

Build the screens before adding complex actions.

### Steps

1. Build rider home screen:
   * Pickup selector.
   * Drop-off selector.
   * Fare preview.
   * Request ride button.
2. Build rider active ride screen:
   * Ride status.
   * Operator card.
   * Payment status.
   * Receipt placeholder.
3. Build operator dashboard:
   * Availability toggle.
   * Pending ride card.
   * Active ride controls.
   * Earnings summary.
4. Build admin dashboard:
   * Summary metrics.
   * Active rides table.
   * Completed rides table.
   * Payments table.
   * Operator list.
5. Connect screens to Firestore reads.
6. Use seeded data to confirm the UI works before adding mutations.

### Exit Criteria

* All major screens exist.
* Screens read from Firestore.
* The app looks credible on a phone screen.
* No ride mutation logic is required yet.

---

## Phase 4: No-Payment Ride Lifecycle

### Timeline

Days 7-11.

### Goal

Complete the core ride flow before integrating Moolre.

### Steps

1. Implement fare calculation from selected pickup and drop-off.
2. Create ride request:
   * `status = requested`.
   * `payment_status = pending`.
   * `rider_id`.
   * `pickup_location_id`.
   * `dropoff_location_id`.
   * `fare`.
   * `requested_at`.
3. Show requested ride to available operators.
4. Implement operator availability toggle.
5. Implement ride acceptance:
   * Set `operator_id`.
   * Set `status = accepted`.
   * Set `accepted_at`.
6. Implement legal ride status transitions:
   * `requested` to `accepted`.
   * `accepted` to `arrived`.
   * `arrived` to `in_progress`.
   * `in_progress` to `completed`.
   * Any active state to `cancelled` if cancellation is included.
7. Update rider active ride screen in real time or near-real time.
8. Update admin dashboard when ride status changes.
9. On completion, calculate:
   * Gross fare.
   * Operator commission.
   * Platform share.
10. Store `operator_earnings` record.

### Exit Criteria

* Rider can request a ride.
* Operator can accept it.
* Operator can move it through all ride statuses.
* Rider sees the ride progress.
* Admin sees the ride.
* Operator commission is calculated.
* The flow works without payment.

---

## Phase 5: Moolre Payment Adapter

### Timeline

Days 12-15.

### Goal

Add Moolre safely behind backend API routes.

### Steps

1. Create a payment service module with a provider interface:
   * `createPayment`.
   * `checkPaymentStatus`.
   * `handleWebhook`.
2. Add two implementations:
   * `moolreProvider`.
   * `demoProvider`.
3. Create backend route to initiate payment:
   * Example: `POST /api/payments/initiate`.
4. Backend validates:
   * User is the ride rider.
   * Ride exists.
   * Ride is not already paid.
   * Fare amount matches server-side value.
5. Backend creates a `payments` document:
   * `status = pending`.
   * `provider = moolre`.
   * `external_reference`.
   * `ride_id`.
   * `amount`.
6. Backend calls Moolre payment or payment link API.
7. Store returned Moolre data:
   * `moolre_reference`.
   * `checkout_url`.
   * Raw response summary if useful for debugging.
8. Return checkout URL or payment instruction to frontend.
9. Add rider payment screen:
   * Pay button.
   * Payment processing state.
   * Payment failed state.
   * Payment status refresh button.

### Exit Criteria

* Moolre secrets are never exposed in frontend code.
* Rider can initiate a payment.
* Payment document is stored.
* Moolre reference or checkout URL is visible in admin.
* Demo provider can be used if Moolre API access fails.

---

## Phase 6: Payment Confirmation

### Timeline

Days 16-18.

### Goal

Mark rides as paid only after confirmation.

### Steps

1. Create backend route:
   * Example: `POST /api/payments/check-status`.
2. Backend calls Moolre payment status API using:
   * Moolre reference, or
   * External reference.
3. Update payment document:
   * `pending`.
   * `processing`.
   * `paid`.
   * `failed`.
4. Update ride document:
   * `payment_status = paid` only after confirmation.
5. Add webhook endpoint if Moolre supports it reliably:
   * Example: `POST /api/webhooks/moolre`.
6. Validate webhook payload as much as the docs allow.
7. Make webhook idempotent:
   * Repeated webhook calls should not duplicate earnings.
8. Add manual status refresh for demo reliability.
9. Add admin payment status display.

### Exit Criteria

* Payment status can be confirmed.
* Paid rides show transaction reference.
* Failed payments do not mark rides as paid.
* Admin can distinguish pending, paid, and failed payments.
* Demo still works if webhook is unavailable.

---

## Phase 7: Admin Finance and Optional Payout

### Timeline

Days 19-21.

### Goal

Make the admin dashboard show why Moolre matters operationally.

### Steps

1. Add revenue metrics:
   * Total collected.
   * Pending payments.
   * Failed payments.
   * Platform share.
   * Operator commission.
2. Add ride detail view:
   * Rider.
   * Operator.
   * Route.
   * Fare.
   * Payment status.
   * Moolre reference.
   * Timestamps.
3. Add operator earnings table.
4. Add payout status field:
   * `pending`.
   * `queued`.
   * `paid`.
   * `failed`.
5. If time and API access allow, add Moolre disbursement:
   * Admin clicks "queue payout".
   * Backend calls Moolre transfer/disbursement API.
   * Store payout reference.
6. If disbursement is too risky, add a simulated payout with clear demo labeling.

### Exit Criteria

* Admin can explain every ride financially.
* Operator commission is visible.
* Moolre transaction references are visible.
* Optional payout flow is present only if stable.

---

## Phase 8: Demo Hardening

### Timeline

Days 22-25.

### Goal

Make the live demo reliable.

### Steps

1. Add deterministic demo data:
   * One rider.
   * One available operator.
   * One admin.
   * One unpaid ride.
   * One paid completed ride.
2. Add safe demo reset action if needed.
3. Add fallback payment mode:
   * Demo payment success.
   * Demo transaction reference.
   * Clear internal flag so it is not confused with live Moolre.
4. Add empty states:
   * No active ride.
   * No operators available.
   * No payment yet.
5. Add loading states for API calls.
6. Add error states for failed Moolre calls.
7. Test complete flow repeatedly:
   * Rider request.
   * Operator accept.
   * Rider pay.
   * Operator complete.
   * Admin inspect.
8. Test on:
   * Mobile browser.
   * Desktop browser.
   * Weak network if possible.

### Exit Criteria

* Full demo takes under 5 minutes.
* Failed payment does not break the app.
* Admin dashboard remains useful with seeded data.
* The app can recover from a bad test ride.

---

## Phase 9: UI Polish and Submission Package

### Timeline

Days 26-30.

### Goal

Improve presentation quality and prepare submission materials.

### Steps

1. Polish rider mobile UI:
   * Clear location selection.
   * Strong fare display.
   * Obvious ride status.
   * Clear payment action.
2. Polish operator UI:
   * Large ride action buttons.
   * Clear next step.
   * Earnings summary.
3. Polish admin UI:
   * Simple metrics.
   * Readable tables.
   * Clear Moolre references.
4. Remove confusing unfinished features.
5. Add final copy:
   * Product one-liner.
   * Campus-specific value proposition.
   * Moolre integration explanation.
6. Record backup demo video.
7. Prepare final pitch:
   * Problem.
   * Solution.
   * Why Moolre.
   * Demo.
   * Business model.
   * Roadmap.
8. Final deployment.
9. Freeze demo data.
10. Run final smoke test.

### Exit Criteria

* App is deployed.
* Demo credentials are ready.
* Backup video exists.
* Pitch script is ready.
* No unstable optional feature is visible in the demo.

---

## 8. Recommended Calendar

| Days | Phase | Output |
| ---- | ----- | ------ |
| 0-1 | Phase 0 | Scope, Moolre access status, demo script |
| 1-2 | Phase 1 | Deployed empty app with Firebase connected |
| 3-4 | Phase 2 | Auth, roles, seed data |
| 5-6 | Phase 3 | Static rider, operator, and admin UI |
| 7-11 | Phase 4 | Complete no-payment ride lifecycle |
| 12-15 | Phase 5 | Moolre payment initiation |
| 16-18 | Phase 6 | Payment confirmation and status handling |
| 19-21 | Phase 7 | Admin finance and optional payout |
| 22-25 | Phase 8 | Demo hardening and fallback mode |
| 26-30 | Phase 9 | UI polish, pitch, video, final submission |

---

## 9. Demo Script

### Scene 1: Problem Setup

Explain:

* Students walk long distances across campus.
* Late-night movement creates safety concerns.
* Existing ride apps are not optimized for short campus trips.
* Informal cash payments make operations hard to track.

### Scene 2: Rider Requests Ride

Demo:

* Log in as rider.
* Select pickup: Balme Library.
* Select drop-off: Jean Nelson Hall.
* Show fare: GHS 3.
* Request ride.

### Scene 3: Operator Accepts Ride

Demo:

* Switch to operator.
* Show operator is available.
* Accept pending ride.
* Mark arrived.
* Start ride.

### Scene 4: Moolre Payment

Demo:

* Rider initiates payment.
* Moolre payment reference is created.
* Payment status updates to paid.

### Scene 5: Ride Completion

Demo:

* Operator completes ride.
* Operator sees commission.
* Rider sees receipt.

### Scene 6: Admin Visibility

Demo:

* Admin sees completed ride.
* Admin sees revenue.
* Admin sees operator commission.
* Admin sees Moolre transaction reference.

### Closing Message

CampusRide is a Moolre-powered campus mobility network that keeps payments transparent, operators accountable, and student movement safer.

---

## 10. Moolre Integration Plan

## Minimum Integration

### Required

* Payment initiation.
* Payment reference storage.
* Payment status check.
* Admin visibility.

### Flow

1. Rider requests ride.
2. Backend creates payment record.
3. Backend calls Moolre payment API.
4. Moolre returns checkout/payment reference.
5. Rider completes payment.
6. App checks payment status.
7. Ride is marked paid.
8. Admin sees transaction.

---

## Strong Integration

### Add

* Webhook payment confirmation.
* Operator commission ledger.
* Operator payout/disbursement.

### Flow

1. Ride is paid and completed.
2. System calculates 30% commission.
3. Admin queues payout.
4. Moolre disbursement API sends or simulates operator payout.
5. Operator payout status updates.

---

## Best Integration

### Add

* USSD ride/payment prototype.

### Possible USSD Flow

1. Student dials CampusRide USSD short code.
2. Selects pickup zone.
3. Selects destination zone.
4. Confirms fare.
5. Receives payment prompt or ride code.
6. Admin/operator dashboard shows USSD-originated request.

This would strongly differentiate CampusRide because it shows the product can serve students without smartphones or mobile data.

---

## 11. Technical Milestones

### Milestone 1

Foundation complete.

Due:

* End of Week 1.

Evidence:

* Deployed app.
* Role-based dashboards.
* Seeded data.

### Milestone 2

Ride flow complete.

Due:

* End of Week 2.

Evidence:

* Rider can request ride.
* Operator can accept and complete ride.
* Admin can see ride record.

### Milestone 3

Moolre payment flow complete.

Due:

* End of Week 3.

Evidence:

* Payment reference stored.
* Payment status visible.
* Admin can inspect transaction.

### Milestone 4

Demo-ready MVP.

Due:

* End of Week 4.

Evidence:

* Polished UI.
* Stable deployed demo.
* Working pitch flow.
* Fallback demo path.

---

## 12. Acceptance Criteria

The MVP is complete when:

* Rider can request a ride.
* Operator can accept the ride.
* Ride can move through the required statuses.
* Rider can initiate payment through Moolre or a Moolre-backed demo flow.
* Payment status is stored and visible.
* Admin can view ride, revenue, commission, and transaction reference.
* Operator can see earned commission.
* Demo data is reliable.
* App is usable on mobile.
* App is deployed.
* Buildathon pitch is ready.

---

## 13. Key Risks and Mitigations

### Risk: Moolre API Access Is Delayed

Mitigation:

* Build all ride flows first.
* Add a payment adapter interface.
* Use simulated payment provider until credentials arrive.

### Risk: Payment Webhook Is Hard To Test

Mitigation:

* Use payment status polling as fallback.
* Keep webhook as a bonus feature.

### Risk: Scope Expands Too Much

Mitigation:

* Keep native apps, GPS hardware, and complex dispatch out of scope.
* Use the cut list aggressively.

### Risk: Demo Fails Due To API Sandbox

Mitigation:

* Seed paid ride examples.
* Add demo mode payment success.
* Record backup demo video.

### Risk: Product Looks Generic

Mitigation:

* Make campus locations prominent.
* Show verified student identity.
* Show operator commission.
* Show admin audit trail.
* Mention checkpoint/key controls in roadmap, not as a full build.

---

## 14. Final Submission Checklist

### Product

* Deployed app URL.
* Demo credentials.
* Stable demo ride flow.
* Admin dashboard.
* Payment/API integration.

### Technical

* Source code repository.
* Environment variable documentation.
* Database schema.
* Seed data instructions.
* API integration notes.

### Pitch

* One-line description.
* Problem statement.
* Solution explanation.
* Moolre integration explanation.
* Business model.
* Roadmap.
* Demo script.
* Backup demo video.
