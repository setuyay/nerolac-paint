# Nerolac Paints — Design System

## Overview

Professional, modern, visually rich showcase site for Nerolac Paints — India's leading paint brand. The aesthetic is bold and trustworthy, anchored by the brand's signature red, clean whites, and deep charcoal tones.

---

## Brand Colors (OKLCH)

| Token | OKLCH | Hex (approx) | Usage |
|---|---|---|---|
| `--primary` | `oklch(0.48 0.22 14)` | `#E2231A` | CTAs, brand accents, highlights |
| `--accent` | `oklch(0.54 0.19 14)` | `#EE4038` | Hover states, secondary brand red |
| `--background` | `oklch(0.99 0 0)` | `#FAFAFA` | Page background |
| `--card` | `oklch(1.0 0 0)` | `#FFFFFF` | Card surfaces |
| `--foreground` | `oklch(0.18 0.01 265)` | `#1A1A24` | Body text |
| `--muted` | `oklch(0.94 0.005 30)` | `#F0EEEC` | Section alternates |
| `--muted-foreground` | `oklch(0.52 0.01 265)` | `#737380` | Supporting text |
| `--border` | `oklch(0.88 0.005 265)` | `#DDDDE0` | Dividers, input borders |

### Dark Mode

| Token | OKLCH | Usage |
|---|---|---|
| `--background` | `oklch(0.13 0.005 265)` | Deep charcoal page bg |
| `--card` | `oklch(0.17 0.007 265)` | Dark card surfaces |
| `--primary` | `oklch(0.55 0.22 14)` | Brand red (vivid on dark) |
| `--foreground` | `oklch(0.95 0.005 30)` | Warm off-white text |

---

## Typography

| Role | Font | Weight | Usage |
|---|---|---|---|
| Display | Fraunces | 400–800 | Hero headlines, section titles, product names |
| Body | GeneralSans | 300–600 | Body copy, UI labels, captions |
| Mono | ui-monospace | 400 | Code snippets, technical specs |

### Type Scale

- **Hero H1:** `text-6xl md:text-8xl font-display font-bold` — max impact
- **Section H2:** `text-4xl md:text-5xl font-display font-semibold`
- **Card H3:** `text-2xl font-display font-semibold`
- **Body:** `text-base font-body` (16px / 1.6 line-height)
- **Caption:** `text-sm font-body text-muted-foreground`

---

## Layout Zones

| Zone | Background | Notes |
|---|---|---|
| Header / Navbar | `bg-card border-b shadow-subtle` | Sticky, elevated, white with brand red logo |
| Hero Section | `gradient-hero` or `bg-foreground` | Dark dramatic backdrop, red accents |
| Feature Sections | alternate `bg-background` / `bg-muted/40` | Visual rhythm between content rows |
| Product Cards | `bg-card shadow-card` | White surface, subtle elevation |
| CTA Banner | `gradient-brand` | Full-bleed brand red |
| Footer | `bg-card border-t` | Clean white, brand information |

---

## Spacing & Radius

- **Base radius:** `0.5rem` (8px) — `var(--radius)`
- **Section padding:** `py-20 md:py-28`
- **Container:** `max-w-7xl mx-auto px-4 md:px-8`
- **Card padding:** `p-6 md:p-8`
- **Stack gap:** `gap-4` (related items), `gap-8` (sections)

---

## Shadows

| Class | Usage |
|---|---|
| `shadow-subtle` | Navbar, light card lift |
| `shadow-card` | Product and feature cards |
| `shadow-brand` | Primary CTA buttons, brand-red glow |
| `shadow-brand-lg` | Hero CTAs, featured product emphasis |
| `shadow-elevated` | Modals, dropdowns |

---

## Animations

| Name | Class | Usage |
|---|---|---|
| Fade up | `animate-fade-up` | Section entrance, staggered cards |
| Fade in | `animate-fade-in` | Overlays, lazy images |
| Slide in left | `animate-slide-in-left` | Feature text reveals |
| Slide in right | `animate-slide-in-right` | Product image reveals |
| Scale in | `animate-scale-in` | Modal entrances, tooltips |
| Paint drip | `animate-paint-drip` | Brand decorative element |
| Shimmer | `animate-shimmer` | Loading skeleton states |
| Swatch hover | `.swatch-hover` | Color swatch cards |

**Rule:** All animations respect `prefers-reduced-motion: reduce`.

---

## Component Patterns

### Product Card
```
[Color swatch / product image — full-width]
[Product name — font-display]
[Category badge — bg-primary/10 text-primary]
[Description — text-muted-foreground]
[CTA button — variant: outline | default]
```

### Color Palette Section
- Grid of `swatch-hover` divs with color fill
- Color name below, OKLCH code on hover
- 5–6 per row on desktop, 3 on mobile

### Feature Row
- Alternating image-left / image-right layout
- `bg-background` and `bg-muted/40` alternates
- Icon accent in brand red

### Hero Section
- Dark gradient backdrop (`gradient-hero`)
- Large Fraunces display headline
- Brand red accent underline / highlight
- Two CTAs: primary (white on red) + ghost (white outline)

---

## Accessibility

- All interactive elements have `:focus-visible` rings using `ring-ring`
- Color contrast: primary red on white passes AA (4.5:1+)
- Icon-only controls carry `aria-label`
- Touch targets ≥ 44px on mobile
- `color-scheme` and `meta theme-color` set to brand red

---

## File Map

```
src/frontend/
├── public/assets/
│   ├── fonts/          Fraunces.woff2, GeneralSans.woff2
│   └── images/         Generated hero + product images
├── src/
│   ├── index.css       OKLCH token definitions, @font-face, utilities
│   ├── components/
│   │   └── Layout.tsx  Header + footer shell
│   ├── pages/          Landing page sections
│   └── App.tsx         Router + providers
└── tailwind.config.js  Extended shadows, keyframes, animations
```
