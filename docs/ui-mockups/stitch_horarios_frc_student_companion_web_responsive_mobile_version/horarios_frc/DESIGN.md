---
name: Horarios FRC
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
  secondary: '#ffb866'
  on-secondary: '#482900'
  secondary-container: '#cb8011'
  on-secondary-container: '#3f2300'
  tertiary: '#c8c6c5'
  on-tertiary: '#303030'
  tertiary-container: '#929090'
  on-tertiary-container: '#2a2a2a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#acc7ff'
  on-primary-fixed: '#001a40'
  on-primary-fixed-variant: '#004591'
  secondary-fixed: '#ffddba'
  secondary-fixed-dim: '#ffb866'
  on-secondary-fixed: '#2b1700'
  on-secondary-fixed-variant: '#673d00'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1b1b1c'
  on-tertiary-fixed-variant: '#474746'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 32px
  container-max-width: 1200px
---

## Brand & Style
The design system is engineered for technical focus and high-performance academic management. It targets engineering students who value efficiency and clarity over administrative bloat. The visual style is **Corporate Modern** with a lean towards **Minimalism**, stripping away unnecessary decorative elements to prioritize data density and schedule visibility.

The interface evokes a sense of "dark mode IDE" familiarity, providing a low-strain environment for long study sessions. It is sleek, non-bureaucratic, and independent in spirit—moving away from the traditional, dated aesthetics of institutional academic software.

## Colors
The palette is centered on a deep, obsidian foundation to minimize eye fatigue. 
- **Primary Background (#121212):** Used for the base application canvas.
- **Surface Background (#1E1E1E):** Used for cards, containers, and elevated navigation elements.
- **Electric Blue (#3D8BFF):** Reserved for primary actions, active states, and highlighting the current "now" in schedules.
- **Warm Amber (#FFAB40):** A functional secondary used for warnings, upcoming deadlines, or high-priority exam alerts.
- **Typography:** Uses a strict hierarchy of #FFFFFF for headers and primary information, and #B0B0B0 for metadata, labels, and secondary descriptions.

## Typography
The system utilizes **Inter** for its systematic, utilitarian qualities. It offers excellent legibility at small sizes, which is critical for dense course schedules and complex tables. 

- **Headlines:** Bold and slightly tracked-in to create a confident, technical feel.
- **Labels:** Uppercase labels with slight letter spacing are used for categorizing subjects (e.g., "ALGEBRA", "FISICA") to differentiate from general body text.
- **Line Height:** Generous line heights are maintained to ensure readability within tight grid structures.

## Layout & Spacing
This design system employs a **Fluid Grid** model with a 4px baseline rhythm. 
- **Grid:** A 12-column layout for desktop and a 4-column layout for mobile. 
- **Gutters:** Standardized at 16px to maintain a compact, information-rich environment. 
- **Adaptation:** On mobile, side-by-side card layouts reflow into a single vertical stack. Schedule views transition from a multi-column "Week View" on desktop to a "List/Agenda View" on mobile for better thumb-driven navigation.

## Elevation & Depth
Depth is communicated through **Tonal Layering** rather than heavy shadows. 
- **Level 0 (Base):** #121212.
- **Level 1 (Cards/Sidebar):** #1E1E1E with a 1px subtle border (#2C2C2C).
- **Level 2 (Modals/Popovers):** #252525 with a soft, diffused black shadow (0px 8px 24px rgba(0,0,0,0.5)).

Interactions use subtle "glow" effects—primary buttons may have a soft blue outer glow when focused to reinforce the "Electric Blue" theme.

## Shapes
The shape language is consistently **Rounded**. Standard components like cards and input fields use a 12px (0.75rem) radius, while larger containers or prominent dashboard elements use 16px (1rem). 

The use of rounded corners softens the dark, technical aesthetic, making the application feel more modern and approachable compared to traditional sharp-edged engineering software.

## Components
- **Buttons:** Primary buttons are solid Electric Blue with white text. Secondary buttons use a thin 1px outline of the text color. All buttons use 12px corner radius.
- **Cards:** Cards are the primary vessel for course information. They use the #1E1E1E background and a 12px radius. Internal padding should be 20px.
- **Chips:** Used for "Subject Tags" or "Class Type" (e.g., Theoretical vs. Practical). Chips use a subtle background tint of the category color with high-contrast text.
- **Inputs:** Fields are dark (#181818) with a 1px border. On focus, the border transitions to Electric Blue.
- **Icons:** Use thin (1.5px - 2px) stroke icons. Avoid solid/filled icons unless used for active navigation states.
- **Progress Bars:** Thin, linear bars used for "Semester Completion" or "Course Load," utilizing the Electric Blue for progress and #2C2C2C for the track.