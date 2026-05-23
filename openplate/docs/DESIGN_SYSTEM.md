# OpenPlate V1 — Design System

> Derived from sections 23–24 of the [Master Blueprint](./OPENPLATE_MASTER_BLUEPRINT.md). This document defines the visual language, component families, and design constraints for the entire product.

---

## 1. Visual Direction

### Desired Feeling

OpenPlate should feel:

- **Premium** — polished, launch-grade, never template-like
- **Intense** — competitive energy on every surface
- **Modern** — current design language, not dated or trendy
- **Sharp** — crisp edges, defined hierarchy, no visual softness
- **Clean** — whitespace is intentional, density is controlled
- **Editorial** — reads like a high-end competition publication
- **Data-rich** — scores, ranks, and movement visible at a glance
- **Slightly dramatic** — tension and prestige without being loud

### What to Avoid

- Childish food-app color palettes
- Overly warm, cheap orange/yellow saturation
- Cluttered cards with competing information
- Random or decorative gradients
- Generic marketplace layouts
- Recipe-blog visual language

---

## 2. Color Strategy

### Foundation

- **Dark graphite base** — the primary background family; deep, neutral, professional
- **Restrained warm accents** — used sparingly for CTAs, rank highlights, and interactive states
- **High-contrast food imagery** — images should pop against the dark base without color-clashing

### Principles

- Dark mode is the default and only mode in V1
- Accent color usage is minimal and purposeful (competition badges, CTAs, score highlights)
- Neutral tones dominate text, cards, and structural elements
- Avoid bright multi-color palettes; restrict the active palette to 2–3 accent hues

---

## 3. Grid System

| Breakpoint | Columns | Usage                   |
| ---------- | ------- | ----------------------- |
| Desktop    | 12      | Full dashboard, homepage |
| Tablet     | 8       | Condensed layouts        |
| Mobile     | 4       | Stacked card sequences   |

### Rules

- All modules and cards align to the column grid
- Gutters and margins are consistent across breakpoints
- Card widths snap to column multiples (never arbitrary widths)
- The grid governs ad strip placement as well

---

## 4. Card Family

Limit the product to a small, reusable card system. Every surface-level module is built from one of these five types.

### Metric Card

- Displays a single KPI: score, rank, streak, count
- Large number, label, optional trend indicator

### Submission Card

- Dish image, title, chef name, country/region
- Challenge tag, AI score, community score
- Rank movement pill, vote CTA

### Leaderboard Card

- Rank number, chef name, country, total score
- Movement arrow, prestige badge (if applicable)

### Challenge Card

- Week title, difficulty label (Easy / Medium / Hard)
- Brief description, countdown, participate CTA

### Sponsor Card

- Sponsor branding, message, optional link
- Follows the same border-radius, spacing, and typography as all other cards
- Clearly labeled as sponsored

### Card Design Rules

- Consistent border-radius family across all cards
- Consistent internal padding and spacing rhythm
- Cards never break grid alignment
- Card elevation/shadow is subtle and uniform

---

## 5. Typography Hierarchy

Use a clear five-level hierarchy across the product.

| Level              | Usage                                            |
| ------------------ | ------------------------------------------------ |
| Large event header | Hero strip titles, season banners, week names    |
| Section header     | Module headings, page titles                     |
| Metric number      | Scores, ranks, countdown digits                  |
| Label text         | Card labels, button text, tab labels, form labels |
| Metadata text      | Timestamps, country tags, secondary info          |

### Rules

- Headers use bold/heavy weights; metadata uses lighter weights
- Metric numbers are large and high-contrast for at-a-glance readability
- Line heights are tight for headers, comfortable for body/label text
- Font stack: system or a clean sans-serif optimized for data density

---

## 6. Motion Guidelines

Motion is used to reinforce competition dynamics and interface responsiveness. It is never decorative.

### Allowed Motion

| Element              | Motion Type                          |
| -------------------- | ------------------------------------ |
| Rank movement        | Slide / shift to new position        |
| Score counting       | Number roll-up animation             |
| Tab transitions      | Crossfade or slide between panels    |
| Feed loading         | Skeleton shimmer, staggered card fade-in |
| Hover lift           | Subtle card elevation on hover       |
| Countdown emphasis   | Pulse or tick animation on final minutes |
| Sponsor ticker strip | Smooth horizontal auto-scroll        |

### Forbidden

- Bouncy or spring-physics animations on content
- Page-level transitions that block interaction
- Parallax scrolling
- Decorative particle effects
- Any animation that feels gimmicky, playful, or noisy

### Implementation

- Use Framer Motion for controlled, declarative animations
- Keep durations short (150–300ms for micro-interactions, 400–600ms for transitions)
- Respect `prefers-reduced-motion` — disable non-essential motion

---

## 7. Spacing & Layout

### Principles

- Consistent spacing scale (e.g., 4px base unit: 4, 8, 12, 16, 24, 32, 48, 64)
- Card groups separated by consistent vertical rhythm
- Ad strips sit within the same spacing rhythm — never jammed into leftover gaps
- Section dividers are spatial, not heavy horizontal rules

### Border Radius

- One border-radius family for the entire product (e.g., 8px for cards, 4px for inner elements, 12px for large containers)
- Never mix rounded and sharp corners arbitrarily

---

## 8. Ad Integration Design Rules

Ad units are part of the design system, not bolted-on afterthoughts.

### Ticker Strip

- Horizontal auto-rotating sponsor messages
- Same grid alignment as surrounding content
- Subtle, smooth motion — editorial feel, not chaotic
- Clearly labeled as sponsored where required

### Dashboard Ad Blocks

- Thin horizontal modules between card groups
- Compact sponsor cards between sidebar modules
- Leaderboard sponsor block

### Rules

- Same border-radius family as all other cards
- Same spacing rhythm
- Same grid alignment
- No flashy, low-quality, or visually inconsistent ad styling
- Motion on ads matches product motion standards
- Ads never interrupt: upload, challenge brief viewing, submission status, score results

---

## 9. Image Treatment

### Standards

- Food images are the hero visual element — they must feel premium
- High-contrast presentation against the dark base
- Consistent aspect ratios within card types (e.g., 4:3 for submission cards)
- Optimized loading: lazy load off-screen images, compressed formats, responsive `srcset`
- Placeholder: skeleton shimmer matching card dimensions (not a blank box)

### Rules

- No stretched or poorly cropped images
- No low-resolution fallback visible to users
- Image containers maintain aspect ratio on all breakpoints
