# OpenPlate V1 — Feature Breakdown

> Derived from the [Master Blueprint](./OPENPLATE_MASTER_BLUEPRINT.md). This document is the feature-level reference for implementation planning.

---

## 1. Season & Challenge Engine

### Season Structure

- Each season runs for **15 weeks**
- Recommended arc: foundation (1-3), regional inspiration (4-6), technique (7-9), pressure (10-12), prestige stretch (13-15)

### Weekly Cadence

- 1 central theme per week
- 1 main challenge brief
- 3 difficulty levels: **Easy / Medium / Hard**
- Countdown timer, submission deadline, score calculation period, leaderboard refresh period

### Challenge Design

- Themes, technique constraints, presentation constraints, ingredient-family constraints
- Regional inspiration with substitution flexibility
- No culturally-literal or obscure-ingredient requirements

---

## 2. Submission System

### Required Fields

- Dish title
- Challenge difficulty (easy / medium / hard)
- Short concept statement
- Full ingredient list
- Substitutions used
- What was intended
- What changed or failed
- Plating / presentation description
- Final image(s)

### Optional Fields

- Prep image(s)
- Process image(s)

### Trust Layer (optional)

- Prep image with weekly code visible on paper
- Final image
- Data model must support this even if not enforced immediately

---

## 3. Scoring System

### Scoring Sources

| Source    | Weight |
| --------- | ------ |
| AI score  | 70%    |
| Community | 30%    |

### AI Scoring Dimensions

- Challenge adherence
- Visual execution
- Plating quality
- Creativity
- Coherence between description and image
- Ingredient / technique logic
- Difficulty fulfillment

### Community Scoring Dimensions

- Plating
- Creativity
- Appetite appeal
- Challenge fit

Community score is normalized into a weighted value — no single "like" button.

### Difficulty Weighting (per week)

| Track  | Points |
| ------ | ------ |
| Easy   | 20     |
| Medium | 30     |
| Hard   | 50     |

### Weekly Score

Sum of (AI + community) scores across Easy, Medium, Hard — weighted by difficulty.

---

## 4. Community Voting & Abuse Controls

### Voting Rules

- Account required
- One vote per submission per account
- Self-votes blocked
- Rate limits on voting
- Suspicious vote-burst detection
- Duplicate account signal tracking
- Device / IP anomaly checks

### Trust Weighting

| Account Type       | Weight             |
| ------------------ | ------------------ |
| Verified chef      | Highest            |
| Established normal | Standard           |
| Very new           | Reduced            |
| Suspicious         | Minimal or ignored |

### Provisional Score Logic

- Mark submission as provisional when AI confidence is low or anomaly signals are high
- Reduce temporary leaderboard impact or delay full ranking until checks pass

---

## 5. Anti-Cheat & Integrity

- Image duplication checks
- NSFW and unrelated image filtering
- Text-image consistency checks
- Challenge-fit checks
- Spam text detection
- Repeated submission behavior checks
- Top-rank manipulation protection

---

## 6. Public Website

### Homepage Modules (top to bottom)

1. Sticky top nav
2. Live hero strip (season, week, countdown, CTA)
3. Featured live grid (dish of the day, featured chef, leaderboard snapshot, theme, country highlights, top movers)
4. Rotating thin ad strip
5. Live submission feed
6. Rotating thin ad strip
7. Leaderboard zone (Global / Country / Region tabs)
8. This week's challenge module
9. Rotating thin ad strip
10. Chef spotlights / top movers / rising chefs
11. Footer

### Live Feed Tabs

- Live, Trending, Top This Week, Rising Chefs, Country, Global, Hard Mode

### Submission Card Fields

- Dish image, title, chef name/handle, country/region, challenge tag
- AI score, community score, rank movement
- Vote CTA, open full submission CTA

### Leaderboard Entry Fields

- Rank, chef name, country, score, movement arrow, prestige badge

### Challenge Module

- Week title, challenge brief, Easy/Medium/Hard cards, countdown, participate CTA

### Chef Spotlight Zone

- Big-name chefs, rising chefs, featured submissions, comeback stories

---

## 7. Ad System

### Thin Rotating Ticker Strip

- Horizontal auto-rotating sponsor messages
- Subtle motion, clearly labeled as sponsored
- Placements: below featured grid, below feed, below challenge/leaderboard zone
- Uses: cookware, knife brands, ingredients, culinary schools, kitchen tech, creator campaigns

### Dashboard Ad Blocks

- Thin horizontal modules between card groups
- Compact sponsor cards between sidebar modules
- Leaderboard sponsor block
- Never interrupts upload, challenge brief, submission status, or score results

### Design Rules

- Same border radius, spacing rhythm, and grid alignment as the rest of the product
- No flashy low-quality ad styling
- Motion feels editorial and premium

---

## 8. Chef Dashboard

### Layout

Three-column desktop layout: Left / Center / Right.

### Left Column

- Profile card
- Season progress
- Thin ad block
- Personal stats
- Streak / trust / consistency indicators

### Center Column

- This week's challenge module
- Easy / Medium / Hard challenge cards
- Submission status block
- Upload CTA block
- Thin ad block
- Your uploads this week
- Score breakdowns
- Feedback / notes summary

### Right Column

- Global leaderboard snapshot
- Country leaderboard snapshot
- Thin ad block
- Region leaderboard snapshot
- Live highlights / top movers

### Design Principle

Dense but readable, modular, visually calm — like a chef cockpit or competition terminal.

---

## 9. Mobile UX

### Public Homepage (mobile)

- Sticky compact header
- Swipeable hero cards
- Thin sponsored ticker strip
- Stacked feed cards
- Tabbed leaderboard block
- Challenge summary cards
- Spotlight cards

### Chef Dashboard (mobile)

- Profile summary
- Season progress summary
- Challenge of the week
- Upload CTA
- Submission status
- Your uploads
- Leaderboard tabs
- Highlights

### Behavior Rules

- Sticky header, sticky upload CTA for chefs
- No overcrowded sidebars
- Preserve card hierarchy, prioritize first-screen clarity
- Aggressive image loading optimization

---

## 10. Identity & Auth

### Primary Auth

- Email magic link
- Google sign-in
- Phone login (future option)

### Profile Identity

- Internal username
- Display name
- Profile photo
- Optional Instagram handle
- Optional verification badge state

### Display Behavior

- Show display name, internal handle, optional linked Instagram handle, verification state

---

## 11. Admin Tools

### Admin Pages

- `/admin` — dashboard
- `/admin/seasons` — season management
- `/admin/weeks` — week management
- `/admin/challenges` — challenge editor
- `/admin/users` — user management
- `/admin/moderation` — moderation queue
- `/admin/ads` — ad placement management
- `/admin/leaderboards` — leaderboard viewer

### Admin Components

- WeekEditor
- ChallengeEditor
- AdPlacementManager
- LeaderboardViewer
- UserModerationTable

---

## 12. Information Architecture — Routes

### Public

- `/` — Home
- `/feed`
- `/challenge`
- `/leaderboard`
- `/chef/[handle]`
- `/submission/[id]`
- `/auth/sign-in`
- `/auth/join`
- `/about` (optional V1)
- `/privacy`
- `/terms`

### Logged-In

- `/dashboard`
- `/dashboard/challenge`
- `/dashboard/submissions`
- `/dashboard/profile`
- `/dashboard/settings`

### Admin

- `/admin`
- `/admin/seasons`
- `/admin/weeks`
- `/admin/challenges`
- `/admin/users`
- `/admin/moderation`
- `/admin/ads`
- `/admin/leaderboards`

---

## 13. Component Inventory

### Global

TopNav, MobileNavDrawer, Footer, SponsorTickerStrip, SectionHeader, CTAButton, EmptyStateCard, LoadingSkeleton

### Public Content

HeroStrip, FeaturedGrid, SubmissionCard, SubmissionDetailPanel, LeaderboardCard, RankMovementPill, ChallengeCard, SpotlightCard, SponsorCard

### Dashboard

ProfileCard, SeasonProgressCard, PersonalStatsCard, ConsistencyCard, SubmissionStatusCard, UploadPanel, ScoreBreakdownCard, RankSummaryCard, HighlightCard

### Admin

WeekEditor, ChallengeEditor, AdPlacementManager, LeaderboardViewer, UserModerationTable

---

## 14. Implementation Phases

### Phase A — Foundation

- Next.js setup, theme, routing, design tokens
- Base card system
- Nav / Footer

### Phase B — Public Experience

- Homepage, feed, leaderboard
- Challenge page, submission detail page

### Phase C — Auth & Identity

- Sign in, join, profile creation
- Username system, Instagram handle field

### Phase D — Chef Experience

- Dashboard, progress modules
- Upload flow, submission history

### Phase E — Competition Engine

- Week model, challenge brief model
- Scoring model, community voting model
- Leaderboard generation

### Phase F — Admin & Ad System

- Admin challenge editor, ad placements
- Sponsor ticker management, moderation view

---

## 15. Data Retention

### Long-Term

- Score snapshots, leaderboard history, challenge metadata, core submission text, compressed final images

### Archive / Delete

- Raw uploads: 30 days
- Compressed archived finals: season + 90 days
- Leaderboard history: permanent
- Featured archive: permanent or very long-term
