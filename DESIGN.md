---
name: Premium Fintech System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#404947'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#707977'
  outline-variant: '#bfc8c6'
  surface-tint: '#2e6862'
  primary: '#2e6862'
  on-primary: '#ffffff'
  primary-container: '#6fa8a1'
  on-primary-container: '#003c38'
  inverse-primary: '#97d1ca'
  secondary: '#406370'
  on-secondary: '#ffffff'
  secondary-container: '#c0e6f4'
  on-secondary-container: '#446874'
  tertiary: '#43636e'
  on-tertiary: '#ffffff'
  tertiary-container: '#82a3af'
  on-tertiary-container: '#183944'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b3eee6'
  primary-fixed-dim: '#97d1ca'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#0f4f4a'
  secondary-fixed: '#c3e9f7'
  secondary-fixed-dim: '#a7ccdb'
  on-secondary-fixed: '#001f28'
  on-secondary-fixed-variant: '#274c57'
  tertiary-fixed: '#c6e8f5'
  tertiary-fixed-dim: '#aaccd9'
  on-tertiary-fixed: '#001f28'
  on-tertiary-fixed-variant: '#2b4b56'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  h1:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: '0'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: '0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

This design system is built on the philosophy of "Soft-tech"—a movement that humanizes financial technology through organic transitions, ethereal textures, and a calming color palette. It targets a sophisticated audience that values tranquility and clarity over the aggressive, high-energy visuals common in traditional fintech.

The aesthetic combines **Minimalism** with **Glassmorphism**. By using semi-transparent layers and backdrop blurs, the UI feels lightweight and futuristic. The goal is to evoke a sense of digital serenity, ensuring the user feels in control and at ease while managing complex financial data. Every interaction should feel fluid, intentional, and premium.

## Colors

The palette is anchored by a desaturated, oceanic core. The primary Teal and Blue tones are used for interactive elements and brand presence, while the Sage provides a grounded, sophisticated dark neutral for text and deep accents.

**Backgrounds** remain strictly Off-white (#F8FAFC) to maintain a crisp, airy feel. **Accents** are used sparingly for data visualization and status indicators:
- **Soft Purple:** Used for "Future" or "Savings" actions.
- **Peach:** Used for "Warning" or "Pending" states.
- **Lime Green:** Used for "Growth" or "Success" metrics.

Gradients should be applied with high feathering to simulate natural light passing through frosted glass.

## Typography

The design system utilizes **Manrope** for its balance of modern geometry and executive warmth. The typeface scales elegantly from large, bold headlines to functional, tiny labels.

To maintain the "premium" feel, headlines (H1-H3) use tighter letter spacing to appear more cohesive, while labels use slightly expanded tracking for better legibility at small sizes. Use Sage (#2F4F5A) for primary text to avoid the harshness of pure black, and Blue (#5B7F8C) for secondary or "de-emphasized" information.

## Layout & Spacing

This system follows a **Fluid Grid** model with generous white space. A 12-column grid is used for desktop layouts, but the defining characteristic is the "Breathable Margin"—ensuring content never feels cramped against the viewport edges.

The spacing rhythm is based on an 8px scale. Use 24px (md) for standard component padding and 48px (lg) to separate distinct sections of the interface. This generous spacing reinforces the "Calm" brand pillar, reducing visual noise and helping the user focus on one task at a time.

## Elevation & Depth

Depth is created through **Glassmorphism** rather than traditional opaque layering. 

1.  **Base Layer:** The Off-white background (#F8FAFC).
2.  **Surface Layer:** Cards and containers use a semi-transparent white (e.g., `rgba(255, 255, 255, 0.6)`) with a `backdrop-filter: blur(20px)`. 
3.  **Border:** Surfaces are defined by a 1px solid white border with 30% opacity to catch light, simulating the edge of a glass pane.
4.  **Shadows:** Use extremely soft, diffused shadows. For a medium-elevation card, use a shadow with a 40px blur and 4% opacity, tinted with the Sage (#2F4F5A) color to keep it natural and integrated.

## Shapes

The shape language is defined by large, inviting radii that mirror the "Soft-tech" vibe. 

- **Standard Components:** Buttons and small input fields use a 12px radius.
- **Large Components:** Main content cards and glass panels use a 20px radius.
- **Micro Components:** Chips and tags can utilize a full "Pill" shape (999px) for distinct visual contrast against rectangular containers.

Avoid sharp 0px corners entirely to maintain the approachable, premium character of the design system.

## Components

### Buttons
Primary buttons use the *Ocean Calm* gradient with white text. Secondary buttons are "Glassy"—a semi-transparent background with a subtle border and Teal text. Interaction states should include a slight scale-up (1.02x) and an increase in backdrop blur.

### Cards
Cards are the primary organizational unit. They must feature the glassmorphism effect (blur + transparency) and the 20px rounded corners. Use "Inner Glow" (a subtle white stroke) to differentiate overlapping glass panels.

### Inputs
Fields are minimal, using a soft Off-white fill and a 1px border that transitions from Sage to Teal when focused. The focus state should also trigger a soft teal outer glow (shadow).

### Chips & Badges
Small, pill-shaped elements using the accent colors (Purple, Peach, Lime) at 15% opacity with high-saturation text of the same hue. These are used for transaction categories and status pips.

### Progress Indicators
Utilize the Lime Green accent for positive growth and the Soft Purple for reaching goals. Use thin, 4px rounded bars to keep the aesthetic delicate and futuristic.