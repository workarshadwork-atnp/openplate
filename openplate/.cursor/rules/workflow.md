---
description: Workflow rules for OpenPlate — build process, validation, accessibility, mobile quality, performance, and component discipline.
globs:
  - "**/*.ts"
  - "**/*.tsx"
alwaysApply: true
---

# Workflow

## Build Process

- Implement **one feature slice at a time**. Never attempt to build the whole product in a single prompt.
- Always reference `/docs/OPENPLATE_MASTER_BLUEPRINT.md` as the source of truth.
- Always preserve existing architecture and routes when adding new features.
- Review the diff before accepting large changes.
- After each feature slice, run `tsc --noEmit` and `next build` to validate.

## Validation

- Run typecheck (`tsc --noEmit`) after every major edit.
- Run `next build` before considering a feature complete.
- Fix all TypeScript errors before moving to the next task.
- Ensure no new ESLint warnings are introduced.

## Accessibility

Minimum standards — enforced on every component:

- Color contrast meets WCAG AA against the dark base.
- Keyboard navigability for all critical actions (voting, upload, navigation, forms).
- Meaningful `alt` text on submission images where practical.
- Visible focus states on interactive elements.
- Semantic heading hierarchy (`h1`–`h6`) on every page.
- Accessible form labels, error messages, and validation feedback.

## Mobile Quality

- Mobile is not a shrunk desktop. Verify dedicated mobile layouts exist.
- Test sticky header, sticky upload CTA, and card stacking behavior.
- No overcrowded sidebars on small screens.
- First-screen clarity: the most important content is visible without scrolling.
- Image loading must be aggressively optimized on mobile.

## Performance

- Use optimized image formats and responsive `srcset` / `next/image`.
- Lazy load feed-heavy and off-screen content.
- Avoid oversized initial JavaScript payloads.
- Prefer Server Components; avoid unnecessary client-side rendering.
- Stream or progressively load secondary page sections where useful.

## Component Discipline

- Do **not** introduce duplicated components. Check for existing primitives before creating new ones.
- Prefer reusable design-system primitives (the 5 card types, shared buttons, section headers).
- Do **not** break existing routes or layouts when adding features.
- New components follow the file naming convention: `kebab-case` files, `PascalCase` exports.
- Place components in the correct directory (`components/ui/`, `components/public/`, `components/dashboard/`, `components/admin/`, `components/global/`).

## UX Quality

Enforced on every page and module:

- First screen communicates "live competition" immediately — never a blank or template feel.
- No screen should feel empty or generic.
- Cards align cleanly across all breakpoints.
- Food images feel premium, not messy or low-quality.
- Score and rank movement is visually clear and immediate.
- Ads feel native to the layout rhythm — never jarring or out of place.
