# Unraven — Sui.io Visual Overhaul Design

**Date:** 2026-06-24  
**Status:** Approved  
**Scope:** Layout + visual redesign. No content changes, no new sections, no new npm packages.

---

## Problem

The current site is a dark editorial site with motion features added on top. sui.io is built around visual spectacle first — the background IS the design, text uses gradient fills, glows are prominent not subtle, and layouts feel different in kind not just style. The site needs to close all three gaps: visual design, layout structure, and overall atmosphere.

---

## Approach

Keep all existing content, sections, and brand tokens. Redesign the visual presentation layer across four areas:

1. Hero — center-aligned, gradient headline, full-screen scale
2. Background — visible dominant glows, page-level gradient
3. Services — asymmetric bento grid replacing equal columns
4. Stats + Typography — larger numbers, `.grad-text` utility class

---

## Section 1: Hero

### Layout
- Full viewport, all content centered (both horizontally and vertically)
- No max-width container on the content — headline breathes across full screen
- `text-align: center` on all hero content
- Remove the floating draggable logo (conflicts with center layout; revisit as Easter egg separately)
- Remove the `SOFTWARE HOUSE` mono label — visual drama replaces the label

### Headline
- `"Unraveling"` at `clamp(4rem, 12vw, 10rem)` — roughly 2× current size
- Both the static word AND the typewriter line get gradient text fill:
  ```css
  background: linear-gradient(135deg, #F0EDE8 30%, #5DCAA5 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  ```
- Blinking cursor stays teal (plain color, not gradient)

### Subtext + Buttons
- `<p>` centered, `max-width: 480px`, `margin: 0 auto`
- Both CTA buttons in a centered flex row with `justify-content: center`

### Background (hero-specific)
- New centered glow behind headline: `rgba(93,202,165,0.18)`, 70vw radial circle, `position: fixed`, centered (50% 50%)
- This replaces the top-right floating orb as the primary atmospheric element for the hero

---

## Section 2: Background + Atmosphere

### GlowLayer Changes
| Orb | Before | After |
|-----|--------|-------|
| Center-hero (new) | — | `rgba(93,202,165,0.18)`, 70vw, fixed 50% 50% |
| Top-right | `rgba(93,202,165,0.07)`, 55vw | `rgba(93,202,165,0.14)`, 65vw |
| Bottom-left | `rgba(93,202,165,0.04)`, 60vw | `rgba(93,202,165,0.09)`, 70vw |
| Mid-page (new) | — | `rgba(93,202,165,0.07)`, 50vw, `top: 55%`, `left: 15%` — lower-left of viewport, ambient fill for Services section |

All existing float/positioning logic stays. The center-hero orb has no animation (it's the stable anchor).

### Page-level Background
Add to `body` in globals.css:
```css
background: radial-gradient(ellipse 120% 60% at 50% -10%, rgba(93,202,165,0.06) 0%, #0E0E0E 55%) fixed;
```
Creates a faint teal blush at the very top of the page, fading to pure black — the page has a "sky."

### Canvas Grid
Unchanged. The ripple interaction is a differentiator; keep it. The grid now reads as texture within the atmosphere rather than the atmosphere itself.

---

## Section 3: Services → Bento Grid

### Layout
Replace the 3-equal-column flex row with a CSS grid:

```
┌─────────────────────────┬──────────────┐
│                         │              │
│  01 Enterprise Software │  03 AI       │
│  Development (featured) │  Consultation│
│                         │              │
├─────────────────────────┴──────────────┤
│                                        │
│  02 Web & Mobile Application (wide)    │
│                                        │
└────────────────────────────────────────┘
```

CSS:
```css
display: grid;
grid-template-columns: 2fr 1fr;
grid-template-rows: auto auto;
gap: 1.25rem;
```

- Enterprise card: `grid-column: 1`, `grid-row: 1` — taller, featured
- AI card: `grid-column: 2`, `grid-row: 1` — narrower, same height
- Web & Mobile card: `grid-column: 1 / -1`, `grid-row: 2` — full width, landscape layout (number + title left, description right)

### Featured Card (Enterprise)
- Heading size: `1.05rem` → `1.4rem`
- Permanent teal border at rest: `border: 1px solid rgba(93,202,165,0.3)` — visible always, brightens to `rgba(93,202,165,0.55)` on hover
- Teal background tint at rest: `rgba(93,202,165,0.03)`, increases to `0.07` on hover
- Permanent teal gradient line along top edge: `linear-gradient(90deg, transparent, rgba(93,202,165,0.5), transparent)` — always visible, not just on hover
- Ghost `01` watermark inside the card: `position: absolute`, `bottom: 1rem`, `right: 1.5rem`, `font-size: clamp(5rem, 10vw, 8rem)`, `color: transparent`, `WebkitTextStroke: '1px rgba(93,202,165,0.08)'`

### All Cards
- `border-radius: 8px` (up from 4px)
- `backdrop-filter: blur(12px)` (up from 8px)
- Hover: teal border + gradient top line (existing behavior, keep it)

### Mobile (≤768px)
All cards stack to single column (existing `.services-cards` rule covers this).

---

## Section 4: Stats + Typography System

### Stats Numbers
- Size: `clamp(2.5rem, 5vw, 4rem)` → `clamp(3.5rem, 7vw, 6.5rem)`
- Apply `.grad-text` class to number spans — same gradient as headline
- Suffix (`+`, `h`) included in the gradient span
- Section vertical padding: `4rem` → `6rem`
- Hairline dividers between stats: unchanged

### `.grad-text` Utility
Add to `globals.css`:
```css
.grad-text {
  background: linear-gradient(135deg, #F0EDE8 30%, #5DCAA5 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

Applied to:
- Hero headline (`Unraveling` + typewriter line)
- Stats numbers (including suffix)
- Contact section heading (`Let's build something.`)

### Section Labels
All mono uppercase labels (`ABOUT`, `WHAT WE DO`, `GET IN TOUCH`, `OUR WORK`):
- Letter-spacing: `0.2em` → `0.25em`
- Add: `text-shadow: 0 0 12px rgba(93,202,165,0.4)` — gives labels a lit/glowing quality

---

## What Does NOT Change

- All content, copy, section order
- Color tokens (`--bg`, `--accent`, `--text-primary`, `--text-muted`, `--hairline`)
- Fonts (Space Grotesk + JetBrains Mono)
- Canvas ripple grid behavior
- Lenis smooth scroll + all motion layer from previous session
- Navbar, About, Portfolio, Contact layout
- Footer
- Stats counter animation logic
- Marquee strip

---

## Files Affected

| File | Change |
|------|--------|
| `components/GlowLayer.tsx` | Add center-hero orb + mid-page orb, increase all opacities |
| `components/Hero.tsx` | Center-align, gradient headline, remove logo, remove label |
| `components/Services.tsx` | Bento grid layout, featured card treatment, border-radius 8px |
| `components/Stats.tsx` | Larger numbers, `.grad-text` on number spans |
| `components/Contact.tsx` | `.grad-text` on `Let's build something.` heading |
| `app/globals.css` | Add `.grad-text`, update `body` background, update section label `text-shadow`, update Stats padding |
