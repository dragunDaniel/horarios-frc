---
name: Monolith Dark
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#aec6ff'
  on-secondary: '#002e6b'
  secondary-container: '#508eff'
  on-secondary-container: '#00275e'
  tertiary: '#ffffff'
  on-tertiary: '#2f3131'
  tertiary-container: '#e2e2e2'
  on-tertiary-container: '#636565'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#aec6ff'
  on-secondary-fixed: '#001a43'
  on-secondary-fixed-variant: '#004397'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  mono:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 64px
---

## Brand & Style

The design system is rooted in **Modern Minimalism**, drawing heavy inspiration from high-end developer tools and engineering-led aesthetics. It prioritizes precision, sobriety, and extreme clarity. The goal is to create a UI that feels like a high-performance instrument—unobtrusive yet authoritative.

The style avoids all decorative fluff, relying instead on mathematical spacing, razor-sharp borders, and a monochromatic hierarchy. The atmosphere is professional and high-end, evoking the feeling of a premium workspace where the content is the protagonist.

**Key Stylistic Pillars:**
- **Monochromatic Foundation:** A palette of deep blacks and tactical greys.
- **Precision Engineering:** 1px borders and strict geometric alignment.
- **Functional Typography:** Large contrast between headers and metadata.
- **Negative Space:** Generous "air" around critical components to prevent visual noise.

## Colors

The palette is strictly functional. The primary "color" is White (#FFFFFF), used for high-impact text and primary actions. The background is a true matte black (#000000) to ensure perfect contrast and power efficiency on OLED screens.

**Color Usage:**
- **Primary:** White is used for active states and primary buttons.
- **Secondary (Accent):** A subtle high-tech blue (#0070f3) is reserved exclusively for critical focus states, loading indicators, or links.
- **Surfaces:** We use a tiered grey system (#0a0a0a to #171717) to define depth without using shadows.
- **Borders:** A consistent #333333 is used for all structural lines, ensuring they are visible but not distracting.

## Typography

This design system uses **Inter** for all standard UI elements due to its exceptional legibility in dark mode and modern, neutral character. For technical data or "label" roles, **Geist** (or a similar technical sans) is used to reinforce the high-tech, developer-centric aesthetic.

**Hierarchy Rules:**
- **Headlines:** Use tighter letter-spacing and lower line-height for a "compacted" professional look.
- **Body:** Standardized at 16px for optimal reading, using a slightly muted white (#a1a1aa) to reduce eye strain.
- **Labels:** Uppercase labels with slight tracking (letter-spacing) should be used for category headers or small metadata.

## Layout & Spacing

The layout follows a **Rigid Grid** philosophy. We use an 8px base grid, but allow 4px increments for fine-tuned component internal spacing. 

**Structure:**
- **Desktop:** A 12-column grid with a 1200px max-width, centered in the viewport.
- **Gutters:** Fixed 24px gutters create a clear vertical rhythm.
- **Sectioning:** Use horizontal rules (1px, #333) instead of large gaps to separate sections, maintaining the "compact tool" feel.
- **Alignment:** Everything must be left-aligned by default. Center alignment is reserved for specialized landing sections or modals.

## Elevation & Depth

In this design system, depth is achieved through **Tonal Layering** rather than ambient shadows. Shadows are almost entirely avoided to maintain a flat, architectural look.

**The Layering Logic:**
1.  **Level 0 (Floor):** #000000 - The base canvas.
2.  **Level 1 (Card/Section):** #0a0a0a - Used for primary content containers.
3.  **Level 2 (Popovers/Modals):** #111111 - Elevated elements that sit on top of Level 1.
4.  **Stroke-based Depth:** Instead of a shadow, use a 1px border of #333 to define the edges of an elevated element. For active or "hovered" states, the border may brighten to #444 or white.

## Shapes

The shape language is **Precision-Geometric**. To maintain a modern tech aesthetic, we use very small radii that appear sharp at a distance but feel refined up close.

- **Standard Elements:** 4px (Soft level 1) for buttons, inputs, and small cards.
- **Large Containers:** 8px for main dashboard cards or modals.
- **Interactive States:** On hover, shapes do not change their radius, but their border-color or background-color should subtly shift.

## Components

### Buttons
- **Primary:** Solid white background, black text. No border. Sharp 4px corners.
- **Secondary:** Transparent background, #333 border, white text.
- **Ghost:** No background or border. Text is #a1a1aa, turning white on hover.

### Input Fields
- **Default:** Background #0a0a0a, border 1px #333, text white.
- **Focus:** Border changes to white or subtle blue (#0070f3). No outer "glow" or shadow.
- **Placeholder:** #71717a (low contrast).

### Cards
- Background: #0a0a0a.
- Border: 1px #333.
- Hover state: Background shifts to #111 or border shifts to #444.

### Chips & Badges
- Small, 12px Geist Mono text. 
- Background #171717, border 1px #333. 
- Very small padding (2px top/bottom, 8px left/right).

### Lists & Navigation
- Horizontal nav items use `label-caps` typography.
- Active state indicated by a 1px white line either below the item or to the left, rather than a background change.