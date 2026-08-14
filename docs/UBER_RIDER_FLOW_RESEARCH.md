# Uber Rider Flow Research

Date: 2026-06-14

## Research Goal

Understand the rider-facing Uber flow from post-login home through destination entry, pickup confirmation, ride option selection, driver arrival, trip, drop-off, payment, and rating. The goal is not to copy Uber branding, but to mimic the familiar interaction pattern so CampusRide riders immediately understand the product.

## Sources Reviewed

- Uber, "A guide for how to use Uber": https://www.uber.com/us/en/ride/how-it-works/
- Uber, "Uber's upfront pricing, explained": https://www.uber.com/us/en/ride/how-it-works/upfront-pricing/
- Uber, "Edit pickup points": https://www.uber.com/us/en/ride/how-it-works/change-location/
- Uber, "Go with Uber" ride options: https://www.uber.com/us/en/ride/ride-options/
- Uber, "Ride with confidence": https://www.uber.com/us/en/ride/safety/

## Phase 1: Post-Login Home

Uber's rider home is centered around map context and destination intent. The visible entry point is the "Where to?" destination box. The home screen does not start with a full request form. It lets the rider express intent first, then gradually asks for pickup confirmation, ride choice, and confirmation.

Observed pattern:

- Map or location context is active behind the content.
- Primary input is destination-first: "Where to?"
- Pickup is inferred from location services but remains editable.
- Saved places, recent places, and suggestions reduce typing.
- Additional service tiles may exist, but the ride flow remains destination-led.

CampusRide implication:

- Rider home should show a map-like campus context.
- Current location should be shown and editable.
- Destination should be the main action.
- Avoid large destination cards that look like unrelated feature tiles.

## Phase 2: Destination And Pickup Entry

Uber describes the rider entering the destination in the "Where to?" box, then confirming pickup location before being matched. Uber also documents pickup editing by tapping Edit or dragging the pin on the map within an allowed area.

Observed pattern:

- Destination selection opens a focused search/planning view.
- Current/pickup location appears above destination.
- Pickup can be changed by text input or map pin adjustment.
- The app distinguishes "where I am" from "where I want to go."
- Map remains important during pickup refinement.

CampusRide implication:

- Provide two stacked location fields:
  - Current location / pickup
  - Destination
- Default pickup can be GPS-derived or a campus location guess.
- User can review and change pickup before requesting.
- In MVP, "drag pin" can be simulated with selectable campus points.

## Phase 3: Upfront Price And Ride Options

Uber states that before requesting a ride, the app shows an upfront price estimate for the destination. Uber also presents ride options such as UberX, Comfort, Green, Taxi, Moto, Reserve, and others depending on location. The rider compares options before confirming.

Observed pattern:

- Price appears before final confirmation.
- Ride options are presented as a selectable list.
- Each option communicates name, ETA, capacity/type, and price.
- The selected option controls the final CTA.
- Availability varies by location.

CampusRide implication:

- For the prototype, show at least one primary option: `Campus Ride`.
- Optional future options:
  - `Campus Ride`
  - `Shared Campus Ride`
  - `Reserve Campus Ride`
- Each option should show:
  - ETA
  - max trip duration
  - fare
  - payment timing: pay at ride end

## Phase 4: Request And Matching

After pickup and ride option confirmation, Uber matches the rider to a nearby driver. The map stays active while the app communicates matching progress and then driver assignment.

Observed pattern:

- Confirmation triggers a matching/loading state.
- The map remains central.
- Assignment reveals driver/operator, vehicle, ETA, and route context.
- Rider can track the driver's approach.

CampusRide implication:

- `Choose Campus Ride` should move to a matching screen.
- Matching screen should show active map, route/pins, and "finding operator nearby."
- Assigned operator card should show name, student verification, vehicle ID, and ETA.

## Phase 5: Driver Arrival And Pickup

Uber emphasizes meeting the driver at the pickup location and verifying the ride before entering. Uber instructs riders to match license plate, make/model, and driver photo with what appears in the app.

Observed pattern:

- Arrival state is distinct from "driver on the way."
- Vehicle/driver identity is visible.
- Map and ETA remain visible.
- Safety/verification content is not hidden in settings.

CampusRide implication:

- Arrival state should show:
  - operator name/photo initials
  - vehicle ID
  - pickup location
  - "Confirm this is your operator/vehicle"
- CampusRide can use vehicle code and operator name instead of car license plate.

## Phase 6: During Trip

Uber keeps safety and map tracking available during the trip. Uber's safety page describes GPS tracking, emergency support, location/trip detail sharing, phone-number privacy, and safety toolkit access.

Observed pattern:

- During trip, the map remains active.
- The rider sees route progress and destination.
- Safety/help affordance is available.
- Contact/share trip features are visible or reachable.

CampusRide implication:

- In-trip screen should show:
  - active route map
  - destination
  - operator/vehicle details
  - trip timer capped at 10 minutes
  - emergency/help/share affordance, even if simulated

## Phase 7: Drop-Off, Payment, Receipt, Rating

Uber notes payment is easy on arrival and may use cash or stored payment methods depending on region. Uber also asks for post-trip ratings/feedback. CampusRide differs operationally because payment should happen at ride end before the rider leaves the vehicle.

Observed pattern:

- Arrival/drop-off transitions into payment/receipt/rating.
- Payment status and record are visible.
- Rider can rate or review the trip afterward.
- Trip details remain accessible later.

CampusRide implication:

- At drop-off, show `Payment due` before `Completed`.
- Rider pays official CampusRide MoMo/account.
- Operator confirms payment or payment callback confirms it.
- Receipt includes ride ID, amount, operator, vehicle, and payment reference.
- Rating can be added later; not required for first prototype.

## Current CampusRide Gaps

- The rider home still presents shortcuts as large cards, which does not feel like the familiar Uber/Bolt/Yango destination-first flow.
- The current location/pickup is not prominent above destination on home.
- Bottom navigation is text-only and visually heavy/dark.
- Typography should stay on the app's system/Inter-style stack and avoid excessive bold weights on dense rider screens.
- The map is decorative rather than an active participant in each ride state.
- Ride option selection is thin; the current route preview has only one option-like row.

## Mimic Principles

- Mimic the rider interaction model, not Uber's brand.
- Keep map context visible throughout the flow.
- Ask for destination first, but always show/edit pickup before final confirmation.
- Show price and ride option before request.
- Separate states clearly: home, search, confirm pickup, choose ride, matching, driver arriving, arrived, in trip, payment due, receipt.
- Keep CampusRide-specific differences for payment timing, student verification, and vehicle custody in the data/model layer and operator/admin interfaces.
