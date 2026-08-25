---
name: Horarios FRC Desktop
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c1c6d6'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8b919f'
  outline-variant: '#414754'
  surface-tint: '#acc7ff'
  primary: '#acc7ff'
  on-primary: '#002f67'
  primary-container: '#468fff'
  on-primary-container: '#00285a'
  inverse-primary: '#005cbd'
  secondary: '#ffb867'
  on-secondary: '#482900'
  secondary-container: '#845000'
  on-secondary-container: '#ffcb94'
  tertiary: '#acc7ff'
  on-tertiary: '#0f2f5e'
  tertiary-container: '#7691c6'
  on-tertiary-container: '#052957'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#acc7ff'
  on-primary-fixed: '#001a40'
  on-primary-fixed-variant: '#004591'
  secondary-fixed: '#ffddbb'
  secondary-fixed-dim: '#ffb867'
  on-secondary-fixed: '#2b1700'
  on-secondary-fixed-variant: '#673d00'
  tertiary-fixed: '#d7e2ff'
  tertiary-fixed-dim: '#acc7ff'
  on-tertiary-fixed: '#001a40'
  on-tertiary-fixed-variant: '#2a4676'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
  error-red: '#ffb4ab'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-sm:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.06em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-desktop: 40px
  margin-tablet: 24px
  sidebar-width: 260px
  max-container: 1440px
---

## Brand & Style

The design system is a high-performance adaptation of a technical academic management tool, tailored specifically for engineering environments. The brand personality is **precise, efficient, and sophisticated**, moving away from mobile-first simplicity toward a comprehensive desktop "command center" aesthetic.

The visual style is **Corporate Modern with a Minimalist focus**, drawing inspiration from modern Integrated Development Environments (IDEs). It utilizes a deep dark-mode foundation to reduce ocular strain during extended planning sessions. The transition to desktop emphasizes data density and spatial efficiency, ensuring that complex academic schedules are legible and navigable with mouse-and-keyboard precision.

## Colors

The palette is optimized for a dark-themed desktop environment, prioritizing high contrast for interactive elements and subtle tonal shifts for structural hierarchy.

- **Primary (#3D8BFF):** A vibrant "Electric Blue" used for active navigation states, primary call-to-actions, and current-time indicators in schedules.
- **Secondary (#FFB866):** An amber accent used for functional alerts, such as exam deadlines or urgent notifications.
- **Surface (#131313):** The foundational dark grey used for the main application canvas.
- **Surface Container (#201F1F):** Used for persistent desktop elements like the Sidebar and Card containers to provide a subtle lift from the background.
- **Typography:** Headlines and primary content utilize high-brightness greys (on-surface), while metadata and secondary labels use lower-contrast variants (on-surface-variant) to establish clear information hierarchy.

## Typography

This design system uses **Inter** exclusively for its utilitarian, neutral character and exceptional legibility in dense data environments. 

For the desktop web version, headline scales have been increased to take advantage of larger screen real estate. **Display-lg** is reserved for dashboard greetings or main section headers. **Label-caps** are utilized for "Subject Tags" and table headers to provide a distinct visual texture compared to standard body text. Line heights are specifically tuned to ensure that multi-line course descriptions remain readable even within compact grid cells.

## Layout & Spacing

The system transitions from mobile-stacking to a **12-column fluid grid** for desktop. 

- **Grid Model:** A standard 12-column system with 24px gutters. This allows for flexible dashboard layouts (e.g., a 9-column main schedule with a 3-column "Upcoming Events" sidebar).
- **Navigation:** The mobile BottomNavBar is replaced by a persistent **Left Sidebar** (260px). This sidebar houses high-level navigation, user profile, and quick filters.
- **Density:** Spacing is tightened for mouse-and-keyboard users, utilizing a 4px baseline. Desktop padding within cards is set to 24px (6 units) to balance data density with professional whitespace.
- **Breakpoints:** 
  - Desktop: 1200px+ (12 columns, 40px margins)
  - Tablet: 768px - 1199px (8 columns, 24px margins)
  - Mobile: <767px (4 columns, 16px margins)

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Subtle Outlines**, minimizing the use of heavy shadows to maintain a clean, technical appearance.

- **Level 0 (Canvas):** Base background at #131313.
- **Level 1 (Navigation/Sidebar):** Surface at #1C1B1B with a trailing 1px border (#2A2A2A) to define the vertical navigation boundary.
- **Level 2 (Cards):** Surface-container at #201F1F. Cards use a subtle 1px outline-variant border to separate content without needing deep shadows.
- **Level 3 (Modals/Popovers):** Surface-bright at #393939. These elements use a sharp, high-diffusion shadow (0px 12px 32px rgba(0,0,0,0.6)) to indicate temporary interaction layers.

## Shapes

The design system maintains the **ROUND_EIGHT** preference, translated here as a "Rounded" (Level 2) configuration. 

- **Standard Components:** Buttons, Input Fields, and Chips all use a 0.5rem (8px) radius.
- **Containers:** Dashboard cards and the Sidebar utilize 1rem (16px) for larger corner radii to provide a softer, modern framing for technical data.
- **Selection States:** Active states in the Sidebar or within list items use a 0.5rem radius for the background highlight to remain consistent with the primary button shape.

## Components

- **Buttons:** Primary buttons are solid Electric Blue (#3D8BFF) with high-contrast white text. For desktop, buttons include a subtle hover state with a 10% white overlay.
- **Sidebar:** A persistent left-hand navigation component. Active items use the Primary color for icons and a subtle background tint (8% opacity) for the container.
- **Course Cards:** The central unit of the schedule. Cards use the Level 2 surface (#201F1F) and preserve the 16px corner radius. They feature a 4px left-border accent to denote course categories.
- **Input Fields:** Desktop inputs use a compact height (40px) with a 1px #414754 border. On focus, the border expands to 2px in Electric Blue.
- **Data Tables:** Used for grades or detailed schedules. Headers use the `label-caps` style with a subtle #2A2A2A bottom border.
- **Chips:** Small, 8px-rounded badges used for status (e.g., "Virtual", "In-Person"). They use low-saturation backgrounds with high-saturation text for readability.