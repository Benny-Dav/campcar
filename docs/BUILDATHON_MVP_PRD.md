# CampusRide Buildathon MVP PRD

## 1. Product Overview

### Product Name

CampusRide

### MVP Type

Mobile-first web app / Progressive Web App built for a one-month startup buildathon.

### Buildathon Context

CampusRide is entering a startup buildathon where teams are expected to build with the organizer's APIs and compete for a cash prize of approximately GHS 30,000 to GHS 80,000.

Because the build window is short, this MVP is not intended to represent the full operational CampusRide system. It is a lean proof-of-concept that demonstrates the core campus ride workflow, validates the product story, and shows meaningful use of the required APIs.

### MVP Goal

Demonstrate that a verified student can request a short-distance campus ride, be matched to a student operator, complete digital payment, and generate an auditable ride record visible to administrators.

---

## 2. Product Positioning

CampusRide should be positioned as:

> A student-verified campus mobility network designed for safe, affordable, short-distance movement across African university campuses.

It should not be positioned as:

* A generic Bolt or Uber clone.
* A cheap taxi app.
* A vehicle rental service.
* A full fleet management platform.

The buildathon MVP should emphasize:

* Student welfare.
* Campus safety.
* Digital payment transparency.
* Controlled student operator income.
* Practical campus infrastructure.

---

## 3. MVP Strategy

### Strategic Decision

Build a mobile-first PWA instead of native mobile apps.

### Reasoning

For a one-month buildathon, a PWA provides the best balance of speed, demo quality, and operational realism.

Benefits:

* Faster to build than native mobile apps.
* Easier to demo to judges.
* Works on mobile browsers.
* Can support rider, operator, and admin views from one codebase.
* Avoids app store, build, and device deployment overhead.
* Can later be replaced or extended with React Native or Flutter if traction is proven.

### Long-Term Platform Direction

If CampusRide continues after the buildathon, the student-facing experience may eventually move to a native mobile app. The buildathon MVP should not block that future migration.

---

## 4. Target Users

### Primary User

Verified university student requesting rides across campus.

### Secondary User

Verified student operator accepting and completing ride requests.

### Administrative User

CampusRide team member monitoring rides, users, payments, and basic operations.

### Demo User

Buildathon judge or evaluator testing the experience through seeded demo accounts.

---

## 5. MVP Scope

### In Scope

The MVP includes:

* Student authentication.
* Role-based views.
* Campus pickup and drop-off selection.
* Fare estimate.
* Ride request creation.
* Simple ride matching.
* Operator ride acceptance.
* Ride status updates.
* Digital payment flow using the required buildathon API where applicable.
* Ride completion.
* Ride logs.
* Basic admin dashboard.
* Demo-friendly seeded campus locations and users.

### Out of Scope

The MVP excludes:

* Native iOS or Android apps.
* Real GPS hardware tracker integration.
* Dashcam integration.
* Full university approval workflow.
* Full checkpoint operations.
* Complex driver scheduling.
* Live fleet dispatch optimization.
* Real vehicle acquisition.
* Multi-campus operations.
* Production-grade identity verification.
* Production-grade fraud detection.
* Real emergency response operations.

---

## 6. Core User Flows

## 6.1 Rider Flow

### Goal

Allow a student to request and pay for a short campus ride.

### Flow

1. Student logs in.
2. Student selects pickup location.
3. Student selects drop-off location.
4. System displays estimated fare.
5. Student requests ride.
6. System assigns or broadcasts ride to available operator.
7. Student sees ride status.
8. Student completes payment through integrated API or simulated payment confirmation.
9. Operator completes ride.
10. Student sees completed ride receipt.

### Required Rider Features

* Mobile phone OTP login/signup screen.
* Campus location selector.
* Fare estimate display.
* Request ride button.
* Active ride screen.
* Assigned operator details.
* Ride status timeline.
* Payment status.
* Completed ride receipt.

---

## 6.2 Operator Flow

### Goal

Allow a student operator to receive, accept, and complete campus ride requests.

### Flow

1. Operator logs in.
2. Operator toggles availability on.
3. Operator receives pending ride request.
4. Operator accepts ride.
5. Operator marks arrival at pickup.
6. Operator starts ride.
7. Operator completes ride.
8. Operator sees commission/earnings update.

### Required Operator Features

* Restricted operator access provisioned off-app for the MVP.
* Availability toggle.
* Pending ride card.
* Accept ride action.
* Ride status controls.
* Completed rides list.
* Daily earnings summary.

---

## 6.3 Admin Flow

### Goal

Allow the CampusRide team to monitor basic platform activity.

### Flow

1. Admin logs in.
2. Admin views ride dashboard.
3. Admin monitors active and completed rides.
4. Admin views operators and rider accounts.
5. Admin views revenue and payment status.
6. Admin reviews ride logs.

### Required Admin Features

* Restricted admin access provisioned off-app for the MVP.
* Admin dashboard overview.
* Active rides table.
* Completed rides table.
* Revenue summary.
* Operator status list.
* Ride log detail view.
* Basic user management view.

---

## 7. Required API Usage

The MVP must use the buildathon organizer's APIs in a way that is central to the product demo.

Because the exact API requirements may vary, the implementation should prioritize one or more of the following depending on the provided API capabilities:

### Preferred API Integration Areas

1. Payments
   * Mobile Money payment initiation.
   * Payment confirmation.
   * Transaction reference storage.

2. Identity or Verification
   * Student account verification.
   * Phone number verification.
   * Email verification.

3. Notifications
   * Ride request alerts.
   * Operator assignment alerts.
   * Payment confirmation alerts.

4. Maps or Location
   * Campus location search.
   * Route estimate.
   * Distance-based fare calculation.

5. AI or Automation
   * Demand insights.
   * Route recommendation.
   * Admin summary generation.

### API Integration Rule

The API usage should not feel decorative. It should support a core CampusRide workflow, ideally payment, verification, notification, or ride matching.

---

## 8. Functional Requirements

## 8.1 Authentication

### Requirements

* Users can sign up or log in.
* Users have one assigned role:
  * Rider.
  * Operator.
  * Admin.
* Demo accounts are available for judges.

### MVP Simplification

Full student ID verification can be simulated with university email format, demo credentials, or a manual verification flag.

---

## 8.2 Campus Locations

### Requirements

* App includes predefined campus pickup/drop-off locations.
* Locations should be recognizable within the pilot campus context.
* Riders cannot request rides outside the supported campus area in the MVP.

### Example Locations

* Main Gate.
* Balme Library.
* Commonwealth Hall.
* Legon Hall.
* Jean Nelson Hall.
* Business School.
* Night Market.
* SRC Union.
* Athletic Oval.

---

## 8.3 Fare Estimation

### Requirements

* System calculates a fare before ride request.
* Fare is shown clearly to rider.
* Fare is stored on the ride record.

### MVP Fare Model

Use fixed zone-based pricing:

* Short ride: GHS 2.
* Medium ride: GHS 3.
* Long ride: GHS 4.

### Future Improvement

Distance-based pricing may be added after real route and demand data is collected.

---

## 8.4 Ride Matching

### Requirements

* Rider can create a ride request.
* Available operator can accept the ride.
* Ride status updates in the system.

### MVP Matching Logic

Use simple manual or first-available matching:

* If an operator is available, show ride request to operator.
* First operator to accept gets assigned.
* If no operator is available, ride remains pending or shows unavailable state.

---

## 8.5 Ride Statuses

### Required Statuses

* Requested.
* Accepted.
* Arrived.
* In Progress.
* Completed.
* Cancelled.

### Requirements

* Status changes are visible to rider, operator, and admin.
* Each status update records timestamp and actor where possible.

---

## 8.6 Payments

### Requirements

* Rider can initiate payment.
* Payment status is linked to ride.
* Admin can view payment state.
* Completed ride has amount and transaction reference.

### MVP Payment States

* Pending.
* Processing.
* Paid.
* Failed.

### Important Rule

All MVP payment messaging should reinforce that payments happen inside the system to reduce leakage and improve accountability.

---

## 8.7 Operator Earnings

### Requirements

* Operator sees completed rides.
* Operator sees estimated commission.
* Admin sees platform revenue and operator commission.

### MVP Commission Rule

* Operator commission: 30%.
* Platform share: 70%.

---

## 8.8 Admin Dashboard

### Requirements

Admin dashboard shows:

* Total rides.
* Active rides.
* Completed rides.
* Total revenue.
* Paid vs unpaid rides.
* Available operators.
* Recent ride logs.

### Demo Goal

Judges should immediately understand that CampusRide produces operational visibility, not just ride requests.

---

## 9. Non-Functional Requirements

### Performance

* App should load quickly on mobile internet.
* Main demo flows should complete with minimal delay.

### Responsiveness

* UI must be optimized for mobile screens first.
* Admin dashboard may be optimized for desktop/tablet but should remain usable on mobile.

### Reliability

* Demo accounts and seeded data should work consistently.
* App should handle failed payment/API states gracefully.

### Security

* User roles must restrict access to role-specific views.
* Sensitive payment data should not be stored unless required.
* API keys must not be exposed in frontend code if the API requires secrets.

### Auditability

* Ride and payment records should be stored with timestamps.
* Admin should be able to inspect basic ride history.

---

## 10. Data Model

### User

Fields:

* id
* name
* email
* phone
* role
* university
* verified
* createdAt

### CampusLocation

Fields:

* id
* name
* zone
* latitude
* longitude

### Ride

Fields:

* id
* riderId
* operatorId
* pickupLocationId
* dropoffLocationId
* fare
* status
* paymentStatus
* transactionReference
* requestedAt
* acceptedAt
* startedAt
* completedAt

### Payment

Fields:

* id
* rideId
* amount
* provider
* status
* transactionReference
* createdAt
* updatedAt

### OperatorSession

Fields:

* id
* operatorId
* available
* startedAt
* endedAt

---

## 11. Demo Requirements

The buildathon demo should include:

1. Rider requests a ride from one campus location to another.
2. Operator receives and accepts the ride.
3. Rider sees assigned operator and status updates.
4. Payment is initiated and confirmed.
5. Operator completes ride.
6. Admin dashboard updates with ride, revenue, and operator data.

### Seeded Demo Accounts

Recommended demo accounts:

* Rider account.
* Operator account.
* Admin account.

### Demo Data

Recommended seeded data:

* 8-12 campus locations.
* 2-3 operators.
* 5-10 historical rides.
* 1-2 active/pending ride examples.

---

## 12. Success Metrics

### Buildathon Success Metrics

* Full ride flow can be completed during demo.
* Required API is used in a core workflow.
* Judges understand the campus-specific problem within 60 seconds.
* Admin dashboard shows operational credibility.
* MVP looks usable on a mobile device.

### Product Learning Metrics

If tested with students:

* Number of students willing to request a ride.
* Preferred pickup/drop-off routes.
* Acceptable fare range.
* Safety concerns.
* Willingness to pay digitally.
* Willingness of students to operate vehicles.

---

## 13. Build Priorities

### Priority 1

Must be completed:

* Authentication/demo login.
* Role-based routing.
* Rider ride request flow.
* Operator acceptance/completion flow.
* Admin ride monitoring.
* Required API integration.
* Seeded demo data.

### Priority 2

Should be completed if time allows:

* Payment callback/webhook handling.
* Notification alerts.
* Better admin analytics.
* Operator earnings history.
* Ride cancellation.
* Basic map display.

### Priority 3

Only if the core demo is already stable:

* Key checkpoint status.
* Rating system.
* Advanced scheduling.
* Demand heatmap.
* AI-generated admin insights.

---

## 14. Buildathon Cut List

The following should not be built during the buildathon unless required by the API sponsor:

* Native mobile app.
* Real GPS tracking hardware.
* Dashcam integration.
* Production student verification.
* Full payment reconciliation system.
* Multi-campus support.
* Complex dispatch algorithm.
* Real university stakeholder workflow.

---

## 15. Recommended Tech Direction

### Frontend

Mobile-first web app / PWA.

Recommended:

* Next.js.
* React.
* Tailwind CSS.

### Backend

Lightweight API layer for secure Moolre integration.

Recommended:

* Next.js API routes.

Reasoning:

* Keeps Moolre secret keys off the frontend.
* Works naturally with a Next.js PWA.
* Avoids extra backend infrastructure during the buildathon.

### Database

Use Firebase for the buildathon prototype.

Recommended:

* Firebase Authentication.
* Cloud Firestore.

Reasoning:

* Fast setup for prototype accounts and demo data.
* No relational database capacity requirement.
* Good enough for rider, operator, admin, ride, payment, and earnings records.
* Easy to keep using during judging without managing database servers.

Future production option:

* Supabase Postgres or another relational database may be reconsidered after the buildathon if the project needs stronger relational reporting, financial reconciliation, or complex operational queries.

### Deployment

Recommended:

* Vercel for the Next.js app.
* Firebase for authentication and database.

### API Integration

Prioritize the buildathon API as the centerpiece of payment, verification, notification, or location functionality.

---

## 16. Risks

### Product Risks

* MVP may look like a generic ride-hailing clone if campus-specific controls are not visible.
* Web app may feel less realistic than native mobile app if UI is not mobile-first.
* Payment integration may consume too much time.

### Operational Risks

* Real-world vehicle operations are not validated by the software demo.
* University permissions remain unresolved.
* Driver reliability is not proven.

### Technical Risks

* API documentation may be incomplete.
* API sandbox may be unstable.
* Real-time ride updates may be overbuilt.

### Mitigation

* Keep scope narrow.
* Use seeded demo data.
* Make the admin dashboard show the operational model clearly.
* Implement graceful fallback for API failures.
* Focus the pitch on the full vision while demoing the lean workflow.

---

## 17. One-Month Build Plan

### Week 1

* Finalize API requirements.
* Choose tech stack.
* Design core screens.
* Set up project, database, auth, and seed data.
* Build rider request flow skeleton.

### Week 2

* Build operator dashboard.
* Build ride status system.
* Build admin dashboard.
* Implement first version of API integration.

### Week 3

* Complete payment/API flow.
* Add ride logs and revenue summary.
* Improve mobile UI.
* Add demo data and error states.

### Week 4

* Polish demo flow.
* Test end-to-end.
* Prepare pitch narrative.
* Prepare fallback demo data in case API sandbox fails.
* Rehearse live demo.

---

## 18. Pitch Narrative

### Problem

Students on large campuses walk long distances, struggle with late-night safety, face delays during peak lecture hours, and lack affordable short-distance mobility.

### Solution

CampusRide provides a verified, low-cost, student-centered campus ride network with digital payments and administrative oversight.

### Why Now

African universities are growing, campus mobility remains underdeveloped, students increasingly use digital payments, and universities are under pressure to improve student welfare and safety.

### Why CampusRide Wins

CampusRide is campus-specific, student-verified, operationally controlled, and designed around academic life rather than generic city ride-hailing.

### Buildathon Demo Message

In the demo, a student requests a ride, a student operator accepts it, payment is completed digitally, and the admin dashboard captures the full operational record.

---

## 19. Definition of Done

The buildathon MVP is done when:

* A rider can request a ride.
* An operator can accept and complete the ride.
* Payment can be initiated or simulated through the required API flow.
* An admin can see the completed ride and revenue.
* Demo accounts work reliably.
* The app is usable on mobile screens.
* The pitch clearly connects the lean MVP to the larger CampusRide vision.
