# CampusRide — Product Requirements Document (PRD)

## 1. Project Overview

### Product Name

CampusRide

### Product Type

Student-focused campus mobility platform.

### Product Category

MobilityTech / Campus Infrastructure / Student Transportation.

### Vision

To build a safe, convenient, affordable, student-centered mobility system for African university campuses using technology, lightweight operations, and environmentally friendly transportation.

### Mission

Reduce transportation stress and walking fatigue on large university campuses while creating controlled, flexible earning opportunities for students.

---

# 2. Problem Statement

University students in Ghana frequently experience:

* Long walking distances between lecture halls, hostels, libraries, and commercial areas.
* Transportation delays during peak lecture hours.
* Safety concerns during late evening movement.
* Difficulty moving with groceries, luggage, laundry, or heavy items.
* Limited affordable short-distance transportation options.
* Lack of structured on-campus ride systems.

Existing alternatives such as taxis, Bolt, Yango, and campus shuttles are often:

* Too expensive for short trips.
* Inconvenient for intra-campus movement.
* Unpredictable during rush periods.
* Not optimized for student schedules.

Additionally, students seeking flexible income opportunities often struggle to find work compatible with academic schedules.

---

# 3. Proposed Solution

CampusRide is a student-focused ride-hailing and campus mobility platform that enables verified students to:

* Request short-distance rides within campus.
* Travel safely and conveniently.
* Pay digitally through Mobile Money.

The platform also enables verified student operators to:

* Earn controlled flexible income.
* Operate campus mobility vehicles during approved availability windows.

The system combines:

* A ride-hailing mobile application.
* Administrative monitoring dashboards.
* GPS tracking.
* Key checkpoint systems.
* Role-based operational controls.

---

# 4. Target Market

## Primary Market

University students living:

* On campus.
* Near campus.
* In student hostels.

## Initial Pilot Market

University of Ghana (Legon).

## Potential Expansion Markets

* UPSA
* Ashesi
* Central University
* KNUST
* UCC
* Academic City
* Wisconsin International University College

---

# 5. Core Use Cases

Students may use CampusRide for:

## Academic Movement

* Hostel to lecture hall.
* Lecture hall to library.
* Library to hostel.

## Convenience Movement

* Grocery shopping.
* Food pickups.
* Laundry runs.
* Movement during rain.
* Transporting heavy bags.

## Safety-Oriented Movement

* Late evening movement.
* Night study returns.
* Safer alternatives to walking alone.

## Social Movement

* Moving between halls.
* Visiting friends.
* Campus events.
* Club meetings.

## Errand-Based Use Cases

Potential future expansion:

* Student delivery services.
* Package pickup.
* Food delivery.
* Inter-hostel deliveries.

---

# 6. Vehicle Strategy

## Initial Consideration

Three-seater or compact campus EV vehicle.

## Strategic Direction

The project currently leans toward:

* Compact EV vehicles.
* Sustainable transportation branding.
* Modern student-friendly mobility.

## Reasons for EV Preference

* Lower operational costs compared to fuel.
* Sustainability positioning.
* Stronger investor appeal.
* Climate-tech positioning.
* Innovation differentiation.
* Easier driving experience.
* Quieter operation.
* Lower theoretical maintenance.

## Risks of EV Adoption

* High initial acquisition costs.
* Battery replacement concerns.
* Limited EV repair ecosystem in Ghana.
* Parts availability concerns.
* Charging infrastructure limitations.
* Longer break-even period.

## Unresolved Questions

* Should the MVP begin with EV or petrol vehicles?
* Can affordable auctioned EVs be sourced sustainably?
* Is the EV branding advantage financially worth the higher capital expenditure?

---

# 7. Business Model

## Revenue Sources

### Primary Revenue

Ride fares.

### Secondary Revenue Opportunities

Potential future additions:

* In-app advertisements.
* Vehicle exterior branding.
* Brand sponsorships.
* Subscription packages.
* Priority memberships.
* Event partnerships.
* Delivery services.
* Sponsored campus routes.

---

# 8. Pricing Model

## Current Fare Assumptions

### Short Distance Rides

₵1–₵2 per passenger.

### Longer Distance Rides

₵3–₵4 per passenger.

## Revenue Logic

Pricing is per passenger, not per trip.

Example:

* 3 passengers.
* ₵3 each.
* Total trip revenue = ₵9.

---

# 9. Financial Model

## Initial Estimated Capital Expenditure

| Item                  | Estimated Cost |
| --------------------- | -------------- |
| EV Vehicle            | ₵170,000       |
| GPS Tracker           | ₵1,500–₵5,000  |
| Dashcam               | ₵1,000–₵3,000  |
| Branding & Setup      | ₵5,000         |
| Total Estimated CapEx | ~₵180,000      |

---

## Operating Costs

| Expense       | Monthly Estimate |
| ------------- | ---------------- |
| Charging      | ~₵1,035          |
| Maintenance   | ~₵1,000          |
| Miscellaneous | ~₵500            |

---

## Driver Compensation Model

### Finalized Approach

Drivers are NOT salaried employees.

Instead:

* Student operators earn commissions per ride.
* Drivers receive a percentage of completed ride revenue.

### Proposed Example

* Ride revenue = ₵10.
* Driver commission = 30%.
* Driver earns ₵3.
* Platform keeps ₵7.

## Benefits of Commission-Based Model

* Lower fixed costs.
* Better scalability.
* Stronger operator motivation.
* Better protection during low-demand periods.
* Startup-friendly cost structure.

---

# 10. Ride Volume Assumptions

## Estimated Daily Capacity

* Approximately 20–30 rides/day.

## Logic

Assumptions:

* 5–10 minute rides.
* 15 minute operational cycle.
* 4 rides/hour.
* 6–8 operating hours/day.

## Feasibility Conclusion

30 rides/day is operationally feasible under strong demand.

---

# 11. Break-Even Insights

## Initial Findings

Using:

* ₵170k EV.
* 30 rides/day.
* Average trip revenue assumptions.

Estimated break-even:

* Approximately 2–4 years depending on utilization.

## Key Financial Insight

The biggest challenge is:

* High vehicle acquisition cost.

## Strategic Financial Conclusions

The project becomes stronger if:

* Vehicle acquisition cost decreases.
* Ride volume increases.
* Premium convenience pricing is accepted.
* Multiple vehicles operate simultaneously.

---

# 12. Product Scope

## Student Rider Application

Platform for students requesting rides.

## Student Operator Application

Platform for student mobility operators.

## Admin Dashboard

Platform for management, monitoring, and operational oversight.

## Patron/Checkpoint Dashboard

Limited access dashboard for key checkpoint management.

---

# 13. Platform Decisions

## Student-Facing Platform

Mobile application.

Reasoning:

* Better real-time interaction.
* Better ride notifications.
* Better ride experience.
* Familiar ride-hailing UX.

Potential technologies:

* React Native.
* Flutter.

---

## Admin Platform

Web dashboard / PWA.

Reasoning:

* Easier operational management.
* Easier desktop monitoring.
* Lightweight access.
* Installable as progressive web app.

---

# 14. Core MVP Features

## User Authentication

* Student signup.
* Student login.
* Student ID verification.
* University email verification.

---

## Role-Based Access

Roles include:

* Rider.
* Student operator.
* Admin.
* Patron/checkpoint operator.

---

## Ride Booking

Features:

* Pickup selection.
* Drop-off selection.
* Ride request.
* Ride assignment.
* Ride completion.

---

## Payment System

Primary payment method:

* Mobile Money.

Potential providers:

* MTN MoMo.
* Vodafone Cash.
* AirtelTigo Money.

### Core Rule

All payments should occur within the system.

Reasoning:

* Prevent payment leakage.
* Prevent driver theft.
* Maintain accounting transparency.

---

## Driver Availability Scheduling

Student operators:

* Pre-set availability windows.
* Only operate during approved times.

---

## Daily Hour Restriction

Proposed control:

* Maximum 2 operating hours/day.

Purpose:

* Protect academics.
* Prevent overworking.
* Position platform as supplemental income.

---

## GPS Tracking

Purpose:

* Theft prevention.
* Vehicle monitoring.
* Geo-fencing.
* Operational visibility.

---

## Dashcam Integration

Purpose:

* Safety.
* Accountability.
* Incident review.
* Theft deterrence.

---

## Ride Logs

System stores:

* Driver.
* Passenger.
* Time.
* Pickup/dropoff.
* Amount paid.

---

## Admin Dashboard Features

Admins can:

* Monitor rides.
* View revenue.
* Track drivers.
* Monitor vehicle location.
* View operator schedules.
* Manage users.

---

## Patron Dashboard Features

Checkpoint operators can:

* Track key handovers.
* Confirm pickup/dropoff of keys.
* View assigned operator.

---

# 15. Operational Model

## Key Control System

One major operational concern discussed:

* Students taking keys to class.
* Vehicle abandonment.
* Scheduling conflicts.

### Finalized Operational Logic

Vehicle keys are stored at designated checkpoints.

Potential checkpoint locations:

* SRC office.
* Hall JCR.
* Hall president office.
* Security post.

### Workflow

1. Student operator books availability.
2. Assigned operator picks key from checkpoint.
3. Operator returns key after session.
4. Next operator retrieves key.

---

# 16. Academic Protection Measures

The platform is designed NOT to interfere with academics.

## Measures Discussed

### Availability Scheduling

Students operate only during chosen windows.

### Daily Hour Limits

Maximum operational hours/day.

### Flexible Scheduling

No rigid fixed shifts.

### Exam Restrictions

Potential reduction or suspension during exams.

### Monitoring Dashboard

Admin oversight of operator activity.

---

# 17. Safety & Fraud Prevention

## Theft Prevention

Measures:

* GPS tracker.
* Geo-fencing.
* Verified student operators.
* Key checkpoints.

---

## Payment Fraud Prevention

Measures:

* In-app MoMo payments.
* Ride logging.
* Cash restriction.
* Centralized payment tracking.

---

## Crime & Misconduct Prevention

Measures:

* Student ID verification.
* Dashcam.
* Ride logs.
* Ratings system.
* Accountability tied to academic identity.

---

# 18. University Relationship Strategy

## Expected Stakeholders

Potential university stakeholders:

* SRC.
* Dean of Students.
* Campus security.
* Transport/logistics department.

---

## Strategic Positioning

CampusRide should be presented as:

* student welfare infrastructure,
* sustainable mobility,
* campus innovation,
* flexible student employment.

---

## Current Strategic Decision

University discussions may happen AFTER:

* proof of demand,
* prototype creation,
* pitch participation,
* mentorship acquisition.

Reasoning:
Approaching too early may reduce credibility.

---

# 19. Market Validation

## Current Research

Initial Google Form survey:

* 3 responses.
* Positive indicators.
* Interest in low-cost campus mobility.

## Current Conclusion

Current data is insufficient for strong investor confidence.

---

## Recommended Next Steps

Conduct:

* in-person surveys,
* 50–100 student interviews,
* campus observation,
* route demand analysis.

---

# 20. Branding & Positioning

## Strategic Branding Insight

CampusRide should NOT be positioned as:

* “cheap campus transport,”
* “small Bolt clone,”
* or “campus taxi.”

Instead position as:

# “A sustainable student mobility network designed specifically for African university campuses.”

---

# 21. Competitive Differentiation

## Main Differentiators

* Campus-specific.
* Student-only ecosystem.
* Student verification.
* Flexible student operator system.
* Sustainability angle.
* Academic-sensitive scheduling.
* Safer controlled environment.
* Community familiarity.

---

# 22. Major Risks

## Financial Risks

* Long break-even timeline.
* High vehicle acquisition costs.
* Low fare pricing pressure.
* Low early adoption.

---

## Operational Risks

* Key mismanagement.
* Driver unreliability.
* Scheduling conflicts.
* Vehicle damage.
* Maintenance difficulties.

---

## Regulatory Risks

* University rejection.
* Campus transport conflicts.
* Liability concerns.

---

## Product Risks

* Students bypassing app payments.
* Informal side arrangements.
* Student embarrassment/perception concerns.
* Low consistency in demand.

---

# 23. Unanswered Questions

## Business Questions

* What exact fare structure balances affordability and profitability?
* Should there be subscriptions?
* Should rides be pooled or exclusive?
* How many vehicles are needed for true operational efficiency?

---

## Product Questions

* Native app vs PWA for MVP?
* Real-time tracking complexity?
* Should cash ever be permitted?
* How should emergency handling work?

---

## Operational Questions

* Who manages checkpoints daily?
* Who resolves disputes?
* How are operator penalties handled?
* What happens during school vacations?
* Should off-campus rides be allowed?

---

## Financial Questions

* Can cheaper EVs be sourced sustainably?
* Are there EV sponsorship opportunities?
* Can climate-tech grants be leveraged?
* What financing model best supports scaling?

---

# 24. Pitch Readiness Requirements

Before pitching, recommended deliverables include:

## Essential Assets

* Market research data.
* Financial model.
* Figma prototype.
* Business model.
* Operations plan.
* Competitive analysis.
* Risk mitigation strategy.

---

# 25. Long-Term Vision

Potential future expansion includes:

* Multi-campus operations.
* Delivery services.
* Student logistics.
* Shuttle partnerships.
* Fleet management systems.
* Smart campus infrastructure integration.
* Sustainable mobility networks.

---

# 26. Strategic Insight

CampusRide is ultimately NOT just:

* a car,
* an EV project,
* or a ride-hailing clone.

It is:

# a campus mobility infrastructure platform.

The vehicle is merely the operational tool enabling the larger system.
