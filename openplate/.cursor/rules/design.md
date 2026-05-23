---
description: Design rules for OpenPlate — visual language, card system, grid, typography, ad integration, responsive behavior, motion, and image treatment.
globs:
  - "**/*.tsx"
  - "**/*.css"
alwaysApply: false
---

# Design

## Visual Language

- Dark graphite base with restrained warm accents.
- Premium, editorial, data-rich aesthetic. Every screen should feel like a live competition surface.
- Avoid: childish food-app palettes, cheap orange/yellow saturation, cluttered cards, random gradients, recipe-blog styling, generic marketplace layouts.

## Card System

Five card types — every surface module is built from one of these:

1. **Metric Card** — single KPI (score, rank, streak). Large number + label + trend indicator.
2. **Submission Card** — dish image, title, chef, country, scores, rank movement, vote CTA.
3. **Leaderboard Card** — rank, chef, country, score, movement arrow, prestige badge.
4. **Challenge Card** — week title, difficulty, brief, countdown, participate CTA.
5. **Sponsor Card** — sponsor branding + message, labeled as sponsored, same visual family.

Rules:
- Consistent border-radius across all cards.
- Consistent internal padding and spacing rhythm.
- Cards always align to the column grid.
- Card elevation/shadow is subtle and uniform.

## Grid

- Desktop: 12 columns
- Tablet: 8 columns
- Mobile: 4 columns
- All modules and cards snap to column multiples.
- Gutters and margins are consistent across breakpoints.

## Typography Hierarchy

Five levels, always enforced:

1. **Large event header** — hero strip, season banners, week names.
2. **Section header** — module headings, page titles.
3. **Metric number** — scores, ranks, countdown digits. Large and high-contrast.
4. **Label text** — card labels, buttons, tabs, form labels.
5. **Metadata text** — timestamps, country tags, secondary info. Lighter weight.

Use bold/heavy weights for headers, lighter weights for metadata. Tight line heights for headers, comfortable for body.

## Ad Integration

### Ticker Strip
- Horizontal auto-rotating sponsor messages.
- Smooth, subtle motion — editorial feel, not chaotic.
- Same grid alignment as surrounding content.
- Clearly labeled as sponsored.
- Placements: below featured grid, below feed, below challenge/leaderboard zone.

### Dashboard Ad Blocks
- Thin horizontal modules between card groups.
- Compact sponsor cards between sidebar modules.
- Leaderboard sponsor block.

### Rules
- Same border-radius, spacing, and grid alignment as all other cards.
- No flashy or low-quality styling.
- Ads never interrupt: upload flow, challenge brief, submission status, or score results.

## Responsive

Mobile is **not** a shrunk desktop. It has its own layout logic.

### Public Homepage (mobile)
- Sticky compact header
- Swipeable hero cards
- Thin sponsored ticker strip
- Stacked feed cards
- Tabbed leaderboard block
- Challenge summary cards, spotlight cards

### Chef Dashboard (mobile)
- Profile summary → season progress → challenge → upload CTA → submissions → leaderboards → highlights

### Behavior Rules
- Sticky header on all views.
- Sticky upload CTA for logged-in chefs.
- No overcrowded sidebars on small screens.
- Preserve card hierarchy and first-screen clarity.
- Aggressive image loading optimization on mobile.

## Motion

Use Framer Motion. Motion reinforces competition dynamics — it is never decorative.

Allowed:
- Rank movement (slide/shift)
- Score counting (number roll-up)
- Tab transitions (crossfade/slide)
- Feed loading (skeleton shimmer, staggered fade-in)
- Hover lift (subtle elevation)
- Countdown emphasis (pulse/tick on final minutes)
- Sponsor ticker (smooth horizontal scroll)

Forbidden:
- Bouncy/spring-physics on content
- Page-level blocking transitions
- Parallax scrolling
- Particle effects
- Any gimmicky or playful animation

Durations: 150–300ms for micro-interactions, 400–600ms for transitions. Respect `prefers-reduced-motion`.

## Image Treatment

- Food images are the hero visual — must feel premium against the dark base.
- Consistent aspect ratios within card types.
- Lazy load off-screen images, use compressed formats and responsive `srcset`.
- Skeleton shimmer placeholders (not blank boxes).
- No stretched, poorly cropped, or low-resolution images visible to users.
- Image containers maintain aspect ratio on all breakpoints.
