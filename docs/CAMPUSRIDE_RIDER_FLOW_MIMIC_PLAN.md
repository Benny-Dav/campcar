# CampusRide Rider Flow Mimic Plan

Date: 2026-06-14

## Product Direction

CampusRide's rider face should feel familiar to users of Uber, Bolt, and Yango. The rider should not feel like they are learning an operations platform. The operational differences should live behind the scenes and in the operator/admin interfaces.

Core principle:

> The rider experience is a familiar ride-hailing flow with CampusRide branding, campus-specific locations, student verification, and pay-at-drop-off rules.

## Target Rider Flow

## 1. Home

Purpose: let the rider quickly say where they want to go.

UI:

- Full-screen mobile map/campus map context.
- Floating top row with profile/menu and notification/help.
- Bottom white sheet, not dark navigation.
- Main field: `Where to?`
- Recent/saved campus places as compact rows, not large cards.
- Bottom nav uses modern line icons plus labels.

Behavior:

- GPS-derived pickup defaults to likely current campus location.
- Rider can tap destination to search/select a campus point.
- Pickup is not prominent on the first home screen.

## 2. Location Picker

Purpose: set the destination.

UI:

- Top map remains visible.
- Bottom sheet contains the destination field.
- Field style resembles ride-hailing search rows.
- Search suggestions/recent campus places appear under fields.

MVP simplification:

- Use predefined campus locations instead of live address search.
- Simulate GPS by defaulting current location to `Jean Nelson Hall`.

## 3. Ride Options

Purpose: show price and let the rider choose the available ride.

UI:

- Map route preview remains visible.
- Nearby available vehicles appear on the map.
- Bottom sheet shows:
  - route summary
  - ride option row: `Campus Ride`
  - ETA
  - fare
  - payment note: `Pay at ride end`
  - CTA: `Select Campus Ride`

MVP rule:

- Only one enabled option is required, but it should still look like a selectable ride option list.
- Do not show disabled future options in the MVP rider flow unless needed for a pitch walkthrough.

## 4. Confirm Pickup

Purpose: let the rider review the GPS-derived pickup before request.

UI:

- Map zooms into the pickup area and occupies more vertical height.
- Pickup field is visible and editable.
- Final price remains visible.
- CTA: `Confirm trip`

## 5. Matching

Purpose: show that the trip has been requested and the system is finding a verified student operator.

UI:

- Map stays active with route and vehicle context.
- Bottom sheet says `Trip requested`.
- Show estimated pickup time.
- Show pickup/destination summary.
- CTA: `Cancel`

## 6. Operator Assigned / On The Way

Purpose: track operator arrival.

UI:

- Map with operator vehicle marker moving toward pickup.
- Bottom sheet includes:
  - ETA
  - operator name
  - student verification badge
  - vehicle ID
  - call/message icons
  - pickup location

Behavior:

- Status transitions from `accepted` to `arrived`.

## 7. Operator At Pickup

Purpose: make sure the rider can identify the correct operator and vehicle while the operator/GPS controls the state transition.

UI:

- Strong text: `Your operator has arrived`
- Vehicle ID and operator details visible.
- Pickup point visible.
- No rider CTA to start the trip.

CampusRide-specific:

- Show operator name and vehicle code.
- Later: add student ID verification or operator profile.
- Operator marks arrival and starts the ride, or GPS automation does this later.

## 8. In Trip

Purpose: track the active ride.

UI:

- Map route remains dominant.
- Bottom sheet shows:
  - destination
  - elapsed trip time
  - max 10-minute trip rule
  - operator/vehicle mini card
  - safety/help/share trip icon

Behavior:

- Status transitions to `payment_due` at drop-off.
- Rider does not complete the trip manually.

## 9. Drop-Off / Payment Due

Purpose: collect payment before rider leaves.

UI:

- Map remains visible but bottom sheet becomes payment-focused.
- Show:
  - amount due
  - official payment destination
  - payment reference
  - no personal MoMo warning, phrased simply
  - CTA: `Pay now` or `Confirm payment`

CampusRide rule:

- Ride cannot become completed until payment is confirmed.

## 10. Receipt

Purpose: close the ride and keep a record.

UI:

- Receipt view with:
  - paid status
  - ride ID
  - operator
  - vehicle
  - route
  - amount
  - payment reference
- CTA: `Done`

Future:

- Rating/feedback can appear after receipt.

## Implementation Sequence

## Phase A: Immediate UI Fixes

- Replace rider home shortcuts with familiar destination/search rows.
- Add editable current location field above destination.
- Remove dark bottom nav background.
- Add icons to bottom nav.
- Load the intended font consistently using `next/font`.
- Keep map visible on the rider home and planning states.

## Phase B: Ride Planning Flow

- Split rider planning into:
  - home
  - location picker
  - ride option selection
- Replace the current route preview with a ride option sheet.
- Make `Campus Ride` a selectable option.

## Phase C: Active Ride Flow

- Expand states:
  - matching
  - operator assigned
  - operator at pickup
  - in trip
  - payment due
  - receipt
- Keep the map active in every state.
- Add safety/help/share affordance.
- Do not expose operator-only transition buttons to riders.

## Phase D: Data Model Alignment

- Keep rider records simple.
- Store pickup/destination, selected option, fare, payment status, operator, vehicle, timestamps.
- Keep custody/handover logic outside the rider face except for vehicle/operator identity.

## Design Rules

- Rider interface should use familiar ride-hailing layout patterns.
- Do not show operator/admin controls to riders.
- Avoid large decorative cards for destinations.
- Avoid dark nav bars on rider screens.
- Use icons plus labels in navigation.
- Use CampusRide red as accent, not page background.
- Use map as a real context layer, even if the MVP map is simulated.

## Map Implementation

- Use MapLibre GL JS for the active prototype map.
- Store known campus places as seeded coordinates.
- Draw pickup and destination markers from selected campus points.
- Draw a route line as local GeoJSON for MVP behavior.
- Show nearby operator vehicle markers during trip choice and request states.
- Use camera changes to mimic Uber behavior:
  - broad route view during vehicle option selection
  - zoomed pickup view during pickup confirmation
  - active route/operator context after trip request
- Replace the local GeoJSON route with a real routing service later if road-accurate routing is required.
