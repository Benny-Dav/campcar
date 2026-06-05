---
name: Vibrant Transit
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daea'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eefe'
  surface-container-high: '#e2e8f8'
  surface-container-highest: '#dce2f3'
  on-surface: '#151c27'
  on-surface-variant: '#5c3f40'
  inverse-surface: '#2a313d'
  inverse-on-surface: '#ebf1ff'
  outline: '#906f70'
  outline-variant: '#e5bdbe'
  surface-tint: '#be0037'
  primary: '#b80035'
  on-primary: '#ffffff'
  primary-container: '#e11d48'
  on-primary-container: '#fffaf9'
  inverse-primary: '#ffb3b6'
  secondary: '#575e70'
  on-secondary: '#ffffff'
  secondary-container: '#d9dff5'
  on-secondary-container: '#5c6274'
  tertiary: '#a42f46'
  on-tertiary: '#ffffff'
  tertiary-container: '#c5485d'
  on-tertiary-container: '#fffaf9'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdada'
  primary-fixed-dim: '#ffb3b6'
  on-primary-fixed: '#40000c'
  on-primary-fixed-variant: '#920028'
  secondary-fixed: '#dce2f7'
  secondary-fixed-dim: '#c0c6db'
  on-secondary-fixed: '#141b2b'
  on-secondary-fixed-variant: '#404758'
  tertiary-fixed: '#ffdadc'
  tertiary-fixed-dim: '#ffb2b9'
  on-tertiary-fixed: '#400010'
  on-tertiary-fixed-variant: '#891933'
  background: '#f9f9ff'
  on-background: '#151c27'
  surface-variant: '#dce2f3'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  display-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '700'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  page-margin: 16px
  gutter: 12px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
  sheet-padding: 20px
---

## Brand & Style

The design system is built to balance the energy of university life with the rigorous safety standards required for transportation. It targets a demographic of digital-native students and faculty who prioritize speed, reliability, and modern aesthetics.

The visual style is **Corporate Modern with a Vibrant Edge**. It leverages a "Map-first" philosophy where the interface breathes through floating surfaces, high-contrast action points, and a light-flooded environment. By mixing deep, authoritative tones with high-energy pinks, the system communicates a premium service that remains culturally resonant and accessible. The interface should feel breezy and rhythmic, utilizing large touch targets and generous whitespace to reduce cognitive load during quick campus commutes.

## Colors

The palette is anchored by **Deep Pink**, a color that signals action, movement, and vibrancy. This is the "Pulse" of the design system, used for high-intent actions, route indicators, and brand identification.

To maintain a "Premium" feel, **Dark Trust Color** is used for typography and high-level structural elements, providing a grounded contrast to the energetic primary hue. **Soft Pink** serves as a functional tint for selection states and background accents, ensuring the UI feels cohesive rather than fragmented. A specialized **Blush Background** differentiates the product from standard white-label apps, giving it a unique, warm character that feels inviting on high-resolution mobile displays.

## Typography

The design system utilizes **Inter** exclusively to ensure maximum legibility and a systematic, clean aesthetic. The typographic hierarchy is designed for "glanceability"—essential for users who are often moving between classes or checking ride status outdoors.

- **Display levels** use tight letter-spacing and heavy weights to command attention on screen titles.
- **Body text** is kept at 14px to allow for dense information (like ride details or price breakdowns) without feeling cluttered.
- **Buttons** utilize a slightly larger 15px bold type to ensure they are the clear primary focus of every view.
- **Metadata** is optimized for secondary information like license plate numbers or estimated time of arrival (ETA).

## Layout & Spacing

The layout philosophy follows a **Mobile-First Floating Grid**. On mobile devices, the base layer is almost always a map, with UI elements appearing as "floating" modules or bottom sheets. 

1.  **Margins**: A consistent 16px page margin is enforced for all floating elements and content containers.
2.  **Bottom Sheets**: These are the primary interaction containers. They use a 20px top-corner radius to create a soft, non-intrusive transition from the map.
3.  **The Grid**: For the admin dashboard and web views, a 12-column fluid grid is used with 24px gutters. Cards on the dashboard use the Blush background as a canvas to pop forward.
4.  **Touch Targets**: All interactive elements (buttons, chips, inputs) maintain a minimum height of 48px to ensure accessibility for users on the move.

## Elevation & Depth

This design system uses **Ambient Shadows** to create a sense of layering without the harshness of heavy borders. Depth is used functionally to indicate the hierarchy of information:

- **Level 0 (Map/Canvas):** The lowest layer.
- **Level 1 (Cards/Inputs):** Subtle 4px blur shadows to lift elements slightly off the blush background.
- **Level 2 (Bottom Sheets/Floating Action Buttons):** More pronounced 12px-16px blur shadows with a low-opacity neutral tint. This makes the sheet feel like it is hovering physically over the map, emphasizing its temporary and interactive nature.

The use of high-contrast outlines is avoided; instead, soft 1px borders in `#E5E7EB` are used only when necessary to define boundaries between similar white surfaces.

## Shapes

The shape language is **Friendly and Modern**. 

The standard corner radius for components (buttons, input fields, cards) is **12px**. This provides a softer look than traditional corporate software while remaining more structured than a full "pill" aesthetic. 

**Exceptions:**
- **Bottom Sheets**: Use a **20px** radius on top-left and top-right corners to emphasize the "container" feel.
- **Location Pins/Icons**: May use circular (pill) shapes to differentiate them from interactive UI components.

## Components

### Buttons
- **Primary**: Deep Pink background with White text. Bold 15px type. 12px radius. Full-width on mobile bottom sheets.
- **Secondary**: Dark Trust Color background for high-authority actions (e.g., "Confirm Ride").
- **Ghost/Outline**: Transparent background with 1px Border and Deep Pink text for less urgent actions.

### Bottom Sheets
The signature component. It must feature a "grabber" handle (40px wide, 4px tall, muted color) at the top center. Content inside should follow the 16px padding rule.

### Input Fields
Soft white surfaces with 12px radius and 1px light gray border. On focus, the border transitions to Deep Pink with a subtle outer glow.

### Chips & Filters
Used for selecting ride types (e.g., Economy, Premium, Electric). Selected states use the **Soft Pink** background with a **Deep Pink** border and text. Unselected states use a light gray border and muted text.

### Cards
Dashboard cards should be pure white (`#FFFFFF`) with a 12px radius. Use the Card Title (16px/600) for headers and 12px metadata for secondary labels.

### Map Markers
The pickup marker should be the Deep Pink color with a pulse animation to indicate current location. Destination markers are solid Dark Trust Color to signify the "goal" or "end point."