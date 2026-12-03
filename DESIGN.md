# BracketView Design System (`DESIGN.md`)

Minimalist editorial design language for `bracketview.in`, shareable with `app.bracketview.in` via [`styles/tokens.css`](./styles/tokens.css).

## 1. Color Tokens

All components reference semantic Tailwind utilities mapped in `src/app/globals.css` from `styles/tokens.css`. Never hard-code hex values in components.

- **Surfaces**: `bg-canvas` (`--bg-canvas`), `bg-surface` (`--bg-surface`), `bg-subtle` (`--bg-subtle`)
- **Typography**: `text-primary`, `text-secondary`, `text-muted`
- **Borders**: `border-border-subtle`, `border-border-strong`
- **Brand Accent**: `accent`, `accent-hover`, `accent-active`, `accent-soft`, `accent-border`
- **JSON Syntax**: `text-syntax-key`, `text-syntax-string`, `text-syntax-number`, `text-syntax-null`

### Accent & Contrast Rules

- Orange (`--accent-primary`) is the **only** brand accent: used for primary CTAs, hover links, active tabs, the single italic accent word per display headline, and JSON numbers.
- Body text uses `--text-primary` or `--text-secondary` to maintain WCAG AA contrast in both light and dark modes.
- Never use `--text-muted` for essential text on `--bg-subtle`.
- `<meta name="theme-color">` tracks the active theme: `#faf9f7` (light) and `#0f1115` (dark).

## 2. Typography Scale

Loaded via `next/font/google` with `display: "swap"` and `subsets: ["latin"]`:

- **Display (`--font-display`)**: `Anybody` (400, 500, 600, 700, normal + italic). Tight tracking (`-0.03em`) and tight leading (`1.03`–`1.15`).
  - Hero H1: `text-4xl sm:text-5xl lg:text-6xl`
  - Section H2: `text-3xl sm:text-4xl lg:text-[2.75rem]`
  - Card / Sub-heading H3: `text-lg` to `text-2xl`
  - Every major display heading highlights one word in italic accent: `<span className="italic font-medium text-accent">Instantly.</span>`
- **Body (`--font-sans`)**: `Commissioner` (400, 500, 600, 700). Comfortable editorial reading (`text-sm` to `text-lg`, `leading-relaxed`).
- **Monospace (`--font-mono`)**: `JetBrains Mono` (400, 500, 600). Used for numbered eyebrows (`01 / Core benefits`), metadata, pricing notes, code blocks, and JSON previews.

## 3. Spacing, Borders & Radii

- **Page container**: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (narrower `max-w-4xl` / `max-w-5xl` for long-form articles, FAQs, and legal docs).
- **Section rhythm**: `py-20 lg:py-24` with generous vertical breathing room and hairline section dividers (`border-border-subtle`).
- **Borders & Shadows**: 1px solid hairline borders (`border-border-subtle`), almost no drop shadows.
- **Radii**:
  - Cards & containers: `rounded-xl` (12px)
  - Inputs & inner code blocks: `rounded-lg` (8px)
  - Inline code badges: `rounded-md` (6px)
  - Navigation bar, tabs, pills, and CTAs: `rounded-full`

## 4. Component Usage

Components are Server Components by default; `"use client"` is restricted to interactive primitives (`Tabs`, `Accordion`, `ThemeToggle`, `SiteHeader`/`MobileMenu`, `Reveal`, `ContactForm`, `ShareButtons`).

| Component | Path | Purpose |
| --- | --- | --- |
| `Button` | `src/components/ui/Button.tsx` | `primary` (solid orange pill), `secondary` (outlined pill), `ghost`, optional `arrow` (`↗`) |
| `Eyebrow` | `src/components/ui/Eyebrow.tsx` | Mono uppercase section eyebrow with optional orange index (`01 / ...`) |
| `SectionHeading` | `src/components/ui/SectionHeading.tsx` | Editorial display headline with italic accent word + optional description |
| `Card` | `src/components/ui/Card.tsx` | `surface`, `subtle`, or `accent` 1px-bordered container |
| `Tabs` | `src/components/ui/Tabs.tsx` | Accessible `tablist` with Left/Right/Home/End keyboard navigation |
| `Accordion` | `src/components/ui/Accordion.tsx` | Accessible FAQ disclosure list (`aria-expanded`, `aria-controls`) |
| `Marquee` | `src/components/ui/Marquee.tsx` | Quiet trust-strip marquee, grayscale until hover, pauses on hover/focus |
| `JsonPreview` | `src/components/home/JsonPreview.tsx` | Theme-aware HTML/CSS JSON workspace preview using `--syntax-*` tokens |
| `ComparisonTable` | `src/components/home/ComparisonTable.tsx` | Accessible `<table>` with sticky first column and mobile horizontal scroll |
| `PricingCard` | `src/components/home/PricingCard.tsx` | Plan card (`highlighted` uses `bg-accent-soft` + `border-accent-border`) |

## 5. Motion & Accessibility Rules

- **Scroll Reveal (`Reveal`)**: Subtle opacity + `14px` translate-up via `IntersectionObserver` (500ms `cubic-bezier(0.22, 1, 0.36, 1)`).
- **Hover micro-interactions**: Subtle arrow nudge (`translate-x-0.5 -translate-y-0.5`), border/color shift, and marquee pause on hover.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables marquee animation, scroll reveal transitions, and smooth scrolling.
- **Keyboard & Focus**: Global `:focus-visible` ring (`2px solid var(--accent-primary)`, `outline-offset: 2px`), skip-to-content link visible on focus, Escape closes dropdowns and mobile sheet menu.
