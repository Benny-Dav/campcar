# CampusRide Buildathon Design Plan

## 1. Design Objective

CampusRide should feel like trusted campus infrastructure with youthful energy.

The UI should communicate:

* Trust.
* Safety.
* Reliability.
* Sustainability.
* Youthfulness.
* Vibrancy.
* Operational clarity.

The product should not feel like a generic taxi app, a luxury ride-hailing clone, or a marketing landing page. It should feel like a mobile-first campus utility that students can trust and administrators can monitor.

---

## 2. Research-Informed Principles

This design plan is informed by mobile PWA guidance, accessibility guidance, and common mobile component patterns:

* PWA experiences should behave like app-like, responsive experiences across device sizes.
* Normal text should target at least 4.5:1 contrast.
* UI components, focus states, and visual boundaries should remain clear.
* Cards should group related content, not become decorative containers for whole pages.
* Buttons should represent clear actions.
* Status and progress indicators should make the system state visible.
* Touch targets should be large enough for comfortable mobile use.

Reference anchors:

* WCAG contrast guidance: https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html
* WCAG 2.2: https://www.w3.org/TR/WCAG22/
* web.dev PWA guide: https://web.dev/learn/pwa/getting-started/
* MDN PWA installability: https://developer.mozilla.org/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
* Material component guidance: https://developer.android.com/design/ui/mobile/guides/components/material-overview

---

## 3. Brand Direction

### Brand Personality

CampusRide should feel:

* Safe but not boring.
* Youthful but not childish.
* Vibrant but not noisy.
* Operational but not cold.
* African campus-specific, not copied from global ride-hailing apps.

### Design Metaphor

The app should feel like:

> A trusted campus mobility desk in your pocket.

### Visual Strategy

Use a neutral transport palette for trust, clarity, and broad student appeal. White and blue-gray surfaces should carry most of the interface. Use deep CampusRide red as a brand/action accent for primary CTAs, selected states, map pins, and critical brand moments. Use campus green for environmental/map accents and amber only for warning, pending, or attention states.

Do not let rose, pink, or red dominate the environment. Large pink backgrounds can make the product feel more like a lifestyle or social app than a campus mobility service. The product should feel operational, safe, and useful first; the red brand color should add recognition and momentum without taking over the whole screen.

---

## 4. Color System

### Core Brand Colors

| Role | Color | Usage |
| ---- | ----- | ----- |
| Primary | `#B80035` | Primary CTA background, selected state fill, brand highlights |
| Secondary | `#243447` | Navigation, vehicle markers, trust/operations surfaces |
| Background | `#F8FAFC` | App page background |
| Accent | `#5F8F68` | Campus/map accents, route context, environmental detail |

### Extended UI Colors

```ts
colors: {
  primary: "#B80035",
  primaryHover: "#97002B",
  secondary: "#243447",
  background: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceLow: "#EEF2F6",
  accent: "#5F8F68",
  primarySoft: "#FBE8EE",
  muted: "#64748B",
  border: "#D8E0EA",
  inputBorder: "#CBD5E1",
  disabledBg: "#E2E8F0",
  disabledText: "#94A3B8",
  success: "#15803D",
  danger: "#BA1A1A",
  info: "#2563EB",
  warning: "#B45309"
}
```

### Color Rules

* Use `#F8FAFC` for the global app background.
* Use `#FFFFFF` for cards, forms, and tables.
* Use `#151C27` for primary text.
* Use `#64748B` for secondary text.
* Use `#D8E0EA` for borders and dividers.
* Use `#B80035` as a filled surface with white text for primary actions.
* Use `#FBE8EE` as the soft selected-state background.
* Use campus green `#5F8F68` for map/environment accents, not for primary CTAs.
* Do not use pale rose, green, or amber as small text on white.
* Do not rely on color alone for statuses. Always pair color with readable text.
* Use green only for success/available/paid/completed.
* Use red only for failed/cancelled/destructive actions.
* Use blue for neutral processing/information states.
* Use amber only for warning or pending states.

---

## 5. Typography

### Font

Use `Inter` for the entire MVP.

Reasoning:

* Clean and modern.
* Highly readable in dashboards and mobile UI.
* Easy to implement with `next/font/google`.
* Avoids spending time tuning multiple font personalities.

Do not add a second font for the buildathon unless the core UI is already stable.

### Type Scale

| Use | Size / Line Height | Weight |
| --- | ------------------ | ------ |
| Page title | `24px / 32px` | `700` |
| Section title | `18px / 28px` | `700` |
| Card title | `16px / 24px` | `600` |
| Body | `14px / 22px` | `400` |
| Metadata | `12px / 18px` | `500` |
| Button | `14px / 20px` | `700` |
| KPI number | `24px / 32px` | `700` |

### Typography Rules

* Do not use oversized hero text inside the app.
* Keep rider/operator headings compact and tool-like.
* Use sentence case for most UI labels.
* Use short, direct language.
* Avoid long explanatory paragraphs inside the app.

---

## 6. Layout System

### Breakpoints

Clarification saved on June 5, 2026:

All CampusRide product interfaces must be mobile-first and remain mobile-view sized even on larger screens. Desktop and tablet screens may center the mobile viewport or show non-product demo controls outside it, but the rider, operator, and admin product UI itself should not expand into a desktop dashboard layout during the MVP phase.

| Screen | Target |
| ------ | ------ |
| `360px-430px` | Primary product viewport for rider, operator, and admin |
| `768px+` | Centered mobile product viewport, optional external demo controls |
| `1024px+` | Centered mobile product viewport, optional external demo controls |

### Global Layout

Rider, operator, and admin:

```txt
max-width: 430px;
margin: 0 auto;
min-height: 100dvh;
background: #F8FAFC;
```

### Spacing

| Token | Value |
| ----- | ----- |
| Mobile page padding | `16px` |
| Desktop dashboard padding | `24px` |
| Section gap | `20px` |
| Card padding | `16px` |
| Card radius | `8px` |
| Button/input height | `48px` |
| Icon button size | `44px` |
| Bottom nav height | `64px` |

### Layout Rules

* Use one main column for rider/operator/admin pages.
* Use a persistent mobile app shell for rider/operator/admin.
* Use a top bar with page title and verification/safety indicator.
* Use bottom navigation only for rider/operator.
* Do not use an admin sidebar for the MVP; admin should use compact mobile tabs or segmented navigation.
* Avoid cards inside cards.
* Use dividers or grouped rows inside a card instead of nesting.
* Keep fixed primary CTAs near the bottom only when useful and not blocking content.

---

## 7. Component System

Build a small component system before full pages.

Required components:

* `Button`
* `Card`
* `Badge`
* `Input`
* `SelectCard`
* `SegmentedControl`
* `StatusTimeline`
* `RideCard`
* `OperatorCard`
* `PaymentCard`
* `PaymentStatusCard`
* `MetricCard`
* `AppShell`
* `BottomNav`
* `AdminShell`
* `EmptyState`
* `LoadingState`
* `ErrorState`

---

## 8. Cards

### Base Card

```txt
background: #FFFFFF;
border: 1px solid #E5E7EB;
border-radius: 8px;
box-shadow: 0 1px 2px rgba(17, 24, 39, 0.04);
padding: 16px;
```

### Card Rules

* Use cards for grouped operational information.
* Do not use cards as full-page decorative sections.
* Do not nest cards.
* Use compact headings.
* Use dividers for internal row separation.
* Use status badges in the top-right only when it improves scanning.

### Card Types

#### RideCard

Use for route, fare, ride status, and primary ride action.

Must include:

* Pickup.
* Drop-off.
* Fare.
* Ride status.
* Payment status if relevant.
* CTA when action is available.

#### OperatorCard

Use for assigned operator or operator list.

Must include:

* Name.
* Availability.
* Vehicle/checkpoint label if available.
* Trust marker such as `Verified operator`.

#### PaymentCard

Use for rider payment and admin payments.

Must include:

* Amount.
* Provider.
* Payment status.
* External reference.
* Moolre reference if available.
* Transaction ID if available.

#### MetricCard

Admin only.

Must include:

* Label.
* Number.
* Optional small context line.

Keep metrics compact. Avoid decorative chart cards unless core flow is already done.

---

## 9. Buttons

### Primary Button

Use for the main action on a screen.

```txt
height: 48px;
border-radius: 8px;
background: #B80035;
color: #FFFFFF;
font-weight: 700;
```

States:

```txt
hover: #BE123C;
focus: 2px ring #111827 with offset;
disabled background: #E5E7EB;
disabled text: #9CA3AF;
```

Examples:

* `Request ride`
* `Accept ride`
* `Pay GHS 3.00`
* `Check payment status`

### Secondary Button

Use for important but non-primary actions.

```txt
height: 44px or 48px;
background: #FFFFFF;
border: 1px solid #D1D5DB;
color: #111827;
border-radius: 8px;
font-weight: 600;
```

Examples:

* `View details`
* `Request another ride`
* `Go back`

### Dark Button

Use when the action needs trust/authority.

```txt
background: #111827;
color: #FFFFFF;
height: 44px or 48px;
border-radius: 8px;
```

Examples:

* `Start ride`
* `Open admin`

### Danger Button

Use sparingly.

Preferred:

```txt
white background;
red border or red text;
```

Examples:

* `Cancel ride`
* `Report issue`

### Button Rules

* Use full-width primary buttons on mobile.
* Button labels must describe the action exactly.
* Do not use vague labels like `Submit` or `Continue` where a specific verb is available.
* Disabled buttons must have helper text explaining why they are disabled.

---

## 10. Forms and Inputs

### Input Style

```txt
height: 48px;
border-radius: 8px;
border: 1px solid #D1D5DB;
background: #FFFFFF;
padding: 0 12px;
font-size: 14px;
color: #111827;
```

Focus:

```txt
border: #111827;
ring: 2px #B80035;
```

### Form Rules

* Use visible labels.
* Do not rely on placeholder-only labels.
* Put helper text below fields.
* Put error text below fields in red.
* Keep forms short.
* Use select cards for important choices like campus locations and MoMo network.

### Payment Form

Fields:

* Mobile money phone number.
* Network selector:
  * MTN.
  * Telecel.
  * AirtelTigo.

Network selector style:

* Unselected: white card, gray border.
* Selected: soft brand-red tint background, brand-red border, check icon.

Payment CTA:

* Use `Pay GHS 3.00`.
* Do not use generic `Pay`.

---

## 11. Status System

### Ride Statuses

| System Status | User Label | Badge Color |
| ------------- | ---------- | ----------- |
| `requested` | Finding operator | Soft brand-red tint |
| `accepted` | Operator assigned | Soft blue |
| `arrived` | Operator at pickup | Soft amber |
| `in_progress` | Ride in progress | Dark |
| `completed` | Completed | Soft green |
| `cancelled` | Cancelled | Soft red |

### Payment Statuses

| System Status | User Label | Badge Color |
| ------------- | ---------- | ----------- |
| `unpaid` | Unpaid | Gray |
| `pending` | Pending | Amber |
| `processing` | Processing | Blue |
| `paid` | Paid | Green |
| `failed` | Failed | Red |

### Status Rules

* Always pair color with text.
* Use icons only as support, not as the only indicator.
* Show the next action clearly.
* Do not allow impossible state jumps in the UI.

Ride state machine:

```txt
requested -> accepted -> arrived -> in_progress -> completed
requested -> cancelled
accepted -> cancelled
```

Payment state machine:

```txt
unpaid -> pending -> processing -> paid
pending -> failed
processing -> failed
```

---

## 12. Icon System

Use `lucide-react`.

Recommended icons:

| Use | Icon |
| --- | ---- |
| Ride | `Car` |
| Safety | `ShieldCheck` |
| Payment | `Wallet` |
| Location | `MapPin` |
| Navigation | `Navigation` |
| Operator | `UserCheck` |
| Admin | `LayoutDashboard` |
| Revenue | `Coins` |
| Receipt | `Receipt` |
| Online/offline | `Power` |
| Success | `CheckCircle` |
| Warning | `TriangleAlert` |
| Time | `Clock` |

Icon rules:

* Use `18px` or `20px` icons.
* Use icons inside buttons only when they clarify the action.
* Avoid decorative icon clutter.
* Icons should inherit text color unless used in a status badge.

---

## 13. Voice and Content

### Voice

Use short, calm, campus-specific language.

Use:

* `operator`, not `driver`.
* `verified student`, not just `user`.
* `ride record`, not just `trip`.
* `campus ride`, not just `ride`.

### Good UI Copy

* `Request campus ride`
* `Finding operator`
* `Operator assigned`
* `Pay GHS 3.00`
* `Check payment status`
* `Verified student`
* `Mobile Money payment`
* `Ride record saved`

### Avoid

* `Book now!!!`
* `Cheap rides`
* `Taxi`
* `Driver`
* Long paragraphs explaining how the app works.

---

## 14. Page-by-Page Design Plan

## 14.1 Login Page

Route:

```txt
/login
```

Purpose:

Let demo users enter quickly as rider, operator, or admin.

Layout:

* Centered mobile panel.
* Dark brand header block or simple wordmark.
* Login form or demo role buttons.
* Trust cue row.

Elements:

* CampusRide wordmark.
* Short line: `Student campus mobility, powered by verified ride records.`
* Email field.
* Password field.
* Primary button: `Sign in`.
* Demo buttons:
  * `Continue as rider`.
  * `Continue as operator`.
  * `Continue as admin`.
* Trust cues:
  * `Verified students`.
  * `Cashless rides`.
  * `Campus-safe records`.

Design instructions:

* Do not make this a landing page.
* Keep copy short.
* Use brand red only for the main CTA and small brand mark.
* Keep background light.

---

## 14.2 Rider Home

Route:

```txt
/rider
```

Purpose:

Allow the student to request a campus ride.

Layout:

* Top bar with greeting and verified badge.
* Main ride request card.
* Fare preview.
* Payment method preview.
* Recent rides list.
* Bottom navigation.

Elements:

* Greeting: `Hi, Ama`.
* Context badge: `Legon Campus`.
* Safety badge: `Verified student`.
* Pickup selector.
* Drop-off selector.
* Fare estimate.
* Payment method: `Mobile Money`.
* Primary CTA: `Request ride`.
* Recent ride cards.

Design instructions:

* The ride request card should be the visual priority.
* Fare should be visible before request.
* The primary CTA should be full-width.
* Use location icons sparingly.
* Do not show a complex map in MVP unless core flow is done.

---

## 14.3 Rider Active Ride

Route:

```txt
/rider/ride/[rideId]
```

Purpose:

Show current ride progress and next action.

Layout:

* Status summary card.
* Timeline.
* Operator card.
* Route summary.
* Payment card.
* Safety/report action.

Elements:

* Current status label:
  * `Finding operator`.
  * `Operator assigned`.
  * `Operator at pickup`.
  * `Ride in progress`.
  * `Completed`.
* Status timeline:
  * Requested.
  * Accepted.
  * Started.
  * Completed.
* Operator card:
  * Name.
  * `Verified operator`.
  * Vehicle/checkpoint placeholder.
* Route summary.
* Payment banner:
  * `Payment pending`.
  * `Paid`.
* CTA:
  * `Pay now`.
  * `Check payment`.
  * `View receipt`.

Design instructions:

* The top of the page should always answer: what is happening now?
* Show only the most relevant next action.
* Keep safety/report visible but secondary.

---

## 14.4 Rider Payment

Route:

```txt
/rider/payment/[rideId]
```

Purpose:

Collect Mobile Money details and initiate/check Moolre payment.

Layout:

* Fare summary.
* Moolre/Mobile Money card.
* Phone input.
* Network selector.
* Payment CTA.
* Payment reference/status block after initiation.

Elements:

* Amount: `GHS 3.00`.
* Provider label: `Mobile Money via Moolre`.
* Phone number input.
* Network segmented control:
  * MTN.
  * Telecel.
  * AirtelTigo.
* Primary CTA: `Pay GHS 3.00`.
* After initiation:
  * External reference.
  * Moolre reference.
  * Payment status.
  * Button: `Check payment status`.

Design instructions:

* Payment amount must be the first thing the rider sees.
* Make the phone/network form feel secure and calm.
* Payment errors must be visible and recoverable.
* Demo payment fallback should only appear in demo/development mode.

---

## 14.5 Rider Receipt

Route:

```txt
/rider/receipt/[rideId]
```

Purpose:

Confirm ride completion and payment record.

Layout:

* Success state.
* Receipt card.
* Route details.
* Payment details.
* CTA to request another ride.

Elements:

* Success icon.
* `Ride completed`.
* Route.
* Fare.
* Operator.
* Payment status.
* External reference.
* Transaction ID if available.
* CTA: `Request another ride`.

Design instructions:

* Receipt should feel official and auditable.
* Avoid confetti or playful success visuals.
* Emphasize `Ride record saved`.

---

## 14.6 Operator Dashboard

Route:

```txt
/operator
```

Purpose:

Let operator go online, accept rides, and track earnings.

Layout:

* Availability control.
* Earnings summary.
* Pending ride card.
* Active ride card.
* Completed rides list.
* Bottom navigation.

Elements:

* Availability toggle:
  * Off: `You are offline`.
  * On: `Available for campus rides`.
* Today's earnings.
* Pending ride card:
  * Pickup.
  * Drop-off.
  * Fare.
  * Commission.
  * CTA: `Accept ride`.
* Active ride card.
* Completed ride list.

Design instructions:

* Availability must be the hero control.
* Only show one primary action at a time.
* Commission should be visible so operators understand the earning logic.

---

## 14.7 Operator Active Ride

Route:

```txt
/operator/ride/[rideId]
```

Purpose:

Let operator move a ride through valid statuses.

Layout:

* Status card.
* Rider summary.
* Route summary.
* Fare/commission summary.
* One valid next action button.

Elements:

* Status label.
* Rider first name.
* Pickup.
* Drop-off.
* Fare.
* Commission.
* Step buttons depending on state:
  * `Accept ride`.
  * `Mark arrived`.
  * `Start ride`.
  * `Complete ride`.

Design instructions:

* Show only the valid next action.
* Disable impossible actions.
* Use dark button for `Start ride`.
* Use primary brand-red button for `Accept ride` and `Complete ride`.

---

## 14.8 Operator Earnings

Route:

```txt
/operator/earnings
```

Purpose:

Show operator commission and completed ride history.

Layout:

* Today's commission card.
* Pending payout/demo payout card.
* Completed rides list.

Elements:

* Today commission.
* Completed ride count.
* Pending payout.
* Ride list:
  * Route.
  * Fare.
  * Commission.
  * Time.

Design instructions:

* No complex charts.
* Keep the earnings story clear and simple.

---

## 14.9 Admin Dashboard

Route:

```txt
/admin
```

Purpose:

Give judges and operators a clear view of CampusRide's operational control.

Layout:

* Desktop sidebar.
* Mobile top tabs.
* KPI row.
* Active rides table.
* Recent payments table.
* Operator availability panel.

Elements:

* KPI cards:
  * Active rides.
  * Completed today.
  * Revenue.
  * Pending payments.
* Active rides table.
* Payment health panel.
* Recent activity feed.
* Operator availability list.

Design instructions:

* Admin should be denser than rider/operator, but still clean.
* Use tables on desktop.
* Use stacked cards on mobile.
* Keep Moolre/payment visibility prominent.

---

## 14.10 Admin Rides

Route:

```txt
/admin/rides
```

Purpose:

Inspect ride records.

Layout:

* Filter tabs.
* Search/filter controls.
* Desktop table.
* Mobile cards.

Filters:

* Active.
* Completed.
* Cancelled.
* Payment pending.
* Paid.

Table columns:

* Ride ID.
* Rider.
* Operator.
* Route.
* Fare.
* Ride status.
* Payment status.
* Time.

Design instructions:

* Status badges are required.
* Use compact table rows.
* Ride detail should be one click away.

---

## 14.11 Admin Payments

Route:

```txt
/admin/payments
```

Purpose:

Show that Moolre is central to the MVP.

Layout:

* Payment metrics.
* Transaction table.
* Status actions.

Table columns:

* Ride ID.
* External reference.
* Moolre reference.
* Transaction ID.
* Payer.
* Network.
* Amount.
* Status.
* Last checked.

Actions:

* `Check status`.
* `Mark demo paid` only in demo mode.

Design instructions:

* This page is critical for buildathon judging.
* Make references easy to copy/read.
* Use payment status badges heavily.
* Do not hide failed/pending states.

---

## 14.12 Admin Operators

Route:

```txt
/admin/operators
```

Purpose:

Monitor student operator activity.

Layout:

* Operator table on desktop.
* Operator cards on mobile.

Fields:

* Name.
* Availability.
* Active ride.
* Completed rides.
* Commission earned.
* Last active.

Design instructions:

* Use green/amber/red status dots.
* Keep operator records audit-focused.
* Do not overbuild scheduling in MVP.

---

## 14.13 Admin Ride Detail

Route:

```txt
/admin/ride/[id]
```

Purpose:

Show one auditable ride record.

Layout:

* Ride summary.
* Audit timeline.
* Payment details.
* Operator details.
* Admin notes placeholder.

Timeline:

* Requested.
* Accepted.
* Arrived.
* Started.
* Paid.
* Completed.

Design instructions:

* This page should prove operational accountability.
* Use timestamps wherever available.
* Payment reference should be visible.

---

## 15. Navigation

### Rider Bottom Nav

Items:

* Home.
* Ride.
* Payments.
* Profile.

### Operator Bottom Nav

Items:

* Work.
* Ride.
* Earnings.
* Profile.

### Admin Navigation

Desktop sidebar:

* Dashboard.
* Rides.
* Payments.
* Operators.

Mobile admin:

* Use top tabs or compact horizontal nav.

Navigation rules:

* Keep nav labels short.
* Use icons plus text.
* Active item should use dark text and brand-red indicator.
* Inactive items should use muted text.

---

## 16. PWA Requirements

Add:

* `manifest.json`.
* App name: `CampusRide`.
* Short name: `CampusRide`.
* Theme color: `#B80035`.
* Background color: `#F8FAFC`.
* App icons.
* Responsive app shell.
* Basic offline/error fallback.

Do not overbuild offline sync for the buildathon. Graceful error states are enough.

---

## 17. Frontend Architecture Guidance

Recommended route structure:

```txt
src/app/(auth)/login/page.tsx
src/app/(rider)/rider/page.tsx
src/app/(rider)/rider/ride/[rideId]/page.tsx
src/app/(rider)/rider/payment/[rideId]/page.tsx
src/app/(rider)/rider/receipt/[rideId]/page.tsx
src/app/(operator)/operator/page.tsx
src/app/(operator)/operator/ride/[rideId]/page.tsx
src/app/(operator)/operator/earnings/page.tsx
src/app/(admin)/admin/page.tsx
src/app/(admin)/admin/rides/page.tsx
src/app/(admin)/admin/payments/page.tsx
src/app/(admin)/admin/operators/page.tsx
src/app/(admin)/admin/ride/[id]/page.tsx
```

Recommended folders:

```txt
src/components/ui
src/components/layout
src/features/rides
src/features/payments
src/features/operators
src/features/admin
src/lib/firebase
src/lib/payments
src/types
```

Payment adapter rule:

* UI screens must not know Moolre endpoint details.
* Screens should call generic payment actions only.
* Real Moolre integration can replace demo payment later.

Example interface:

```ts
type PaymentProvider = "demo" | "moolre";
type PaymentStatus = "unpaid" | "pending" | "processing" | "paid" | "failed";

interface PaymentAdapter {
  initiatePayment(input: InitiatePaymentInput): Promise<PaymentInitResult>;
  checkPaymentStatus(paymentId: string): Promise<PaymentStatusResult>;
}
```

---

## 18. Accessibility and Quality Rules

* Normal text should meet 4.5:1 contrast where possible.
* Do not use soft red tints or amber as small text on white.
* Touch targets should be at least `44px`, preferably `48px`.
* All inputs need visible labels.
* All buttons need clear text labels.
* Loading states must be shown for payment/API actions.
* Error states must tell the user what to do next.
* Do not rely on color alone for status.
* Focus states must be visible.
* Tables must have mobile card fallbacks.

---

## 19. Build Order for UI

Build in this order:

1. Design tokens and global styles.
2. Base components:
   * Button.
   * Card.
   * Badge.
   * Input.
   * SelectCard.
3. App shells:
   * Rider/operator mobile shell.
   * Admin shell.
4. Status components:
   * Ride status badge.
   * Payment status badge.
   * Status timeline.
5. Page skeletons:
   * Login.
   * Rider home.
   * Operator dashboard.
   * Admin dashboard.
6. Frontend-led vertical slice:
   * Rider request.
   * Operator accept.
   * Rider payment screen.
   * Admin payment record.
7. Secondary pages:
   * Receipt.
   * Operator earnings.
   * Admin rides.
   * Admin payments.
   * Admin operators.
8. Polish:
   * Empty states.
   * Error states.
   * Loading states.
   * Mobile spacing.
   * Demo fallback labels.

---

## 20. Design Risks

### Overusing Pink

Risk:

The app may feel childish or visually noisy.

Mitigation:

Use brand red mostly for CTAs, selected states, route accents, and brand highlights.

### Generic Ride-Hailing Feel

Risk:

The app may look like a small Bolt/Uber clone.

Mitigation:

Make campus locations, verified student identity, operator language, and audit records visible.

### Weak Payment Failure UX

Risk:

Demo feels fragile if only the happy path is designed.

Mitigation:

Design pending, processing, paid, and failed states from the start.

### Cluttered Admin

Risk:

Admin dashboard becomes hard to scan.

Mitigation:

Focus admin on ride status, payment status, operators, and Moolre references.

### Static Screens Without Real States

Risk:

Frontend looks polished but does not map to backend reality.

Mitigation:

Use realistic mock data shaped like Firestore and Moolre records.
