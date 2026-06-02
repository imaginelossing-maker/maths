---
name: MathMaster Design System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#444653'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#757684'
  outline-variant: '#c4c5d5'
  surface-tint: '#3755c3'
  primary: '#00288e'
  on-primary: '#ffffff'
  primary-container: '#1e40af'
  on-primary-container: '#a8b8ff'
  inverse-primary: '#b8c4ff'
  secondary: '#006c4a'
  on-secondary: '#ffffff'
  secondary-container: '#82f5c1'
  on-secondary-container: '#00714e'
  tertiary: '#003272'
  on-tertiary: '#ffffff'
  tertiary-container: '#00489e'
  on-tertiary-container: '#9cbbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dde1ff'
  primary-fixed-dim: '#b8c4ff'
  on-primary-fixed: '#001453'
  on-primary-fixed-variant: '#173bab'
  secondary-fixed: '#85f8c4'
  secondary-fixed-dim: '#68dba9'
  on-secondary-fixed: '#002114'
  on-secondary-fixed-variant: '#005137'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#adc6ff'
  on-tertiary-fixed: '#001a42'
  on-tertiary-fixed-variant: '#004395'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  math-display:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 30px
    letterSpacing: -0.02em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style

The design system is engineered for the **MathMaster Teacher Portal**, a platform dedicated to Junior Secondary School (JSS) Mathematics educators. The brand personality is **authoritative yet empowering**, striking a balance between academic rigor and modern efficiency. 

The aesthetic follows a **Corporate/Modern** direction, prioritizing clarity and data density without overwhelming the user. It draws inspiration from high-end analytics dashboards to make educational data feel actionable and precise. The interface evokes a sense of **organized intelligence**, allowing teachers to transition seamlessly from lesson planning to performance analysis. 

Key visual principles:
- **Clarity over Ornament:** Every element serves a functional purpose in the pedagogy workflow.
- **Analytical Depth:** Use of structured grids and clear information hierarchies to handle complex mathematical data.
- **Academic Trust:** A professional polish that reinforces the platform’s role as a primary tool for state-aligned curriculum management.

## Colors

The color palette is rooted in **Trust and Achievement**. 

- **Primary Blue (#1E40AF):** A deep, scholarly blue used for navigation, primary actions, and branding. It provides the foundation of stability and professional focus.
- **Success Green (#059669):** Used specifically for progress indicators, grade improvements, and completed curriculum milestones. It symbolizes growth and student success.
- **Action Blue (#3B82F6):** A lighter, more vibrant blue for interactive elements like links and secondary buttons.
- **Surface & Neutral:** We utilize a cool-toned gray scale. Backgrounds should remain primarily white or very light gray (#F8FAFC) to ensure mathematical formulas and charts remain the focal point.

For data visualization (charts and graphs), use a categorical scale derived from these core hues, ensuring high contrast for accessibility.

## Typography

This design system utilizes **Manrope** as the primary typeface for its modern, refined, and highly legible characteristics, which are essential for long-form educational content and administrative tasks.

To distinguish mathematical content, **Space Grotesk** is used for formulas, data labels, and technical accents. Its geometric and slightly technical appearance provides a "math-friendly" aesthetic that stands out from the standard UI text, making variables and equations easier to scan.

- **Headlines:** Set in Manrope with tight tracking and bold weights to establish strong section hierarchy.
- **Body Text:** Optimized for readability with generous line heights.
- **Technical/Math Labels:** Space Grotesk is used for numeric data points in charts and LaTeX-rendered formulas to give the portal a distinctive scientific feel.

## Layout & Spacing

The layout utilizes a **Fixed Grid** system for the main content area on desktop to ensure mathematical equations and complex tables do not stretch awkwardly across ultra-wide monitors.

- **Desktop (1280px+):** A 12-column grid with 24px gutters. Content is centered with a 32px safety margin.
- **Tablet (768px - 1279px):** An 8-column grid. Sidebars often collapse into a hamburger menu or a slim icon-only rail to prioritize the workspace.
- **Mobile (< 767px):** A 4-column fluid grid with 16px margins. 

The spacing rhythm is based on an **8px base unit**. Component padding and vertical margins should always be multiples of 8 (e.g., 8, 16, 24, 32, 48, 64) to maintain a rigorous, analytical alignment across all views.

## Elevation & Depth

To maintain a clean, "Khan Academy-inspired" clarity, the design system uses **Tonal Layers** supplemented by very soft **Ambient Shadows**.

- **Level 0 (Background):** #F8FAFC (Cool Gray 50). Used for the main canvas.
- **Level 1 (Cards/Surface):** White (#FFFFFF). Used for lesson plan cards, student profiles, and data containers. These feature a 1px border (#E2E8F0) and a very subtle 4px blur shadow.
- **Level 2 (Overlays/Popovers):** White (#FFFFFF) with a more pronounced 12px blur shadow (10% opacity) to create a sense of focus for modals or formula editors.

Avoid heavy shadows or "skeuomorphic" effects. Depth should be communicated primarily through subtle contrast in surface color and crisp 1px borders.

## Shapes

The shape language is **Soft and Professional**. 

A **Level 1 (Soft)** roundedness is applied to buttons, input fields, and cards. This 0.25rem (4px) base radius ensures the UI feels modern and approachable while maintaining a structured, academic "grid" feel. 

- **Standard Elements:** 4px (0.25rem) radius.
- **Large Containers (Cards):** 8px (0.5rem) radius for a slightly softer appearance on large surfaces.
- **Status Pills:** Fully rounded (pill-shaped) to distinguish them from interactive buttons.

## Components

### Buttons
Primary buttons use the **Primary Blue** with white text. Secondary buttons use a transparent background with a 1px Blue border. All buttons use 16px horizontal padding and a 40px height to ensure a "touch-friendly" target for teachers using tablets.

### Input Fields
Inputs feature a 1px border (#CBD5E1). On focus, the border transitions to **Primary Blue** with a soft 2px outer glow. Labels always use **Space Grotesk** at a small scale (12px) for a technical look.

### Student Progress Cards
These cards are a core component. They feature a white background, Level 1 elevation, and a **Success Green** progress bar at the bottom. Statistical data within the card should use Space Grotesk for the numbers.

### Math Formula Block
A specialized container for LaTeX equations. It features a light blue-tinted background (#EFF6FF), a dashed border, and uses the `math-display` typography style.

### Data Tables
Tables are designed for high density. They use zebra-striping (Cool Gray 50) and a sticky header. Cell text is Manrope, while numerical scores are Space Grotesk.