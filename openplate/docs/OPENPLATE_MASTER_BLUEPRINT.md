# OpenPlate V1 Master Blueprint

## Purpose of this document

This document is the single source of truth for building **OpenPlate**, a web-first global chef competition platform. It is written to be used as the primary project brief for Cursor and as the main implementation reference during design, frontend, backend, and system planning.

This is not an MVP brief. This is a launch-grade product blueprint for a polished market-facing version 1.

---

# 1. Product Definition

## 1.1 Working Product Summary

OpenPlate is a web-first, season-based, global challenge platform for chefs and serious cooks.

Every season runs for **15 weeks**.
Every week includes **three challenges**:

* Easy
* Medium
* Hard

Participants submit:

* Dish title
* Dish description
* Ingredient list
* Substitutions / unavailable ingredients
* What was attempted
* What failed / what changed
* Final plated image(s)
* Optional prep / process image(s)

The platform scores each submission using:

* **AI-assisted scoring**
* **Structured community scoring**

Participants are ranked by:

* Region
* Country
* Global leaderboard

The platform is public-facing and browseable. Visitors can explore the live feed, weekly challenge, top chefs, and leaderboards, and can participate in community scoring after signing in.

---

# 2. Product Positioning

## 2.1 What OpenPlate is

OpenPlate is:

* A global competitive cooking platform
* A weekly challenge engine
* A public score and ranking system
* A chef identity and prestige layer
* A content engine with community participation
* An ad-supported media-friendly experience

## 2.2 What OpenPlate is not

OpenPlate is not:

* A recipe blog
* A normal food social app
* A marketplace in V1
* A chef booking platform in V1
* A culinary education product
* A generic UGC app with food pictures

## 2.3 One-line positioning

**Three dishes. One week. Ranked by region, country, and world.**

---

# 3. V1 Goals

## 3.1 Core user goals

### For chefs

* Compete globally
* Gain visibility
* Build prestige
* Track performance over time
* Show craft, not just photos

### For visitors/community

* Discover submissions
* Vote / score dishes
* Follow rankings
* Watch weekly movement
* Return repeatedly for challenge updates and leaderboard changes

### For platform

* Create repeated weekly engagement
* Drive public footfall through feed + scoring + leaderboard
* Enable ad inventory without harming UX
* Build a format that is scalable and brandable

---

# 4. Fixed V1 Decisions

These items are locked for version 1:

* Platform is **web-first**
* Desktop layout is primary, but mobile web must be excellent
* No native mobile app in V1
* Season length is **15 weeks**
* Each week has **Easy / Medium / Hard** challenge tracks
* Scoring is **AI + community only**
* No judge panel or manual top-board moderation in V1
* Instagram is **not** the main authentication method
* Instagram is a **secondary profile identity / handle layer**
* Public homepage is feed-driven and browseable like a live competition ecosystem
* Logged-in chef dashboard is separate from the public homepage
* Ads are part of the product architecture from day 1
* Visual quality must feel premium, modern, sharp, and launch-ready

---

# 5. Season Structure

## 5.1 Season length

Each season runs for **15 weeks**.

## 5.2 Recommended structure

* Weeks 1–3: Foundation and format learning
* Weeks 4–6: Regional inspiration challenges
* Weeks 7–9: Technique and structure
* Weeks 10–12: Pressure / transformation rounds
* Weeks 13–15: Prestige / final stretch / leaderboard volatility

## 5.3 Weekly cadence

Each week includes:

* 1 central theme
* 1 main challenge brief
* 3 difficulty levels
* 1 countdown timer
* Submission deadline
* Score calculation period
* Leaderboard refresh period

---

# 6. Challenge Design Philosophy

## 6.1 Core principle

Challenges should feel intense, exciting, and competitive, but not geographically impossible.

## 6.2 Rule

Do **not** make challenges too culturally literal.
Do **not** require obscure ingredients that many chefs around the world cannot access.

Instead, use:

* Themes
* Technique constraints
* Presentation constraints
* Ingredient family constraints
* Regional inspiration with substitution flexibility

## 6.3 Example challenge design pattern

### Week title

Smoke & Ferment

### Theme

Inspired by high-intensity regional preservation and fire techniques

### Easy

Build a plated dish with one smoked or charred element

### Medium

Create a composed dish with one preserved or fermented component

### Hard

Produce a signature plate inspired by fire and preservation logic using locally accessible ingredients

## 6.4 Desired emotional feel

Every challenge should create:

* urgency
* creative pressure
* rank anxiety
* excitement
* return behavior

---

# 7. Submission Requirements

For each dish submission, require:

* Dish title
* Challenge difficulty (easy / medium / hard)
* Short concept statement
* Full ingredient list
* Substitutions used
* What was intended
* What changed or failed
* Plating / presentation description
* Final image(s)
* Optional prep image(s)
* Optional process image(s)

## 7.1 Optional trust layer

For stronger anti-cheat handling, support:

* one prep image with weekly code visible on paper
* one final image

This does not need to be mandatory for all flows immediately, but the data model should support it.

---

# 8. Scoring System

## 8.1 Scoring sources

Version 1 scoring stack:

* **AI score: 70%**
* **Community score: 30%**

This keeps scoring interactive while preventing raw popularity from dominating outcomes.

## 8.2 Why this weighting

Community should matter because it drives revisits and public engagement.
But community should not fully control the leaderboard, otherwise the product turns into a pure popularity contest.

## 8.3 AI scoring dimensions

AI should score against structured criteria such as:

* challenge adherence
* visual execution
* plating quality
* creativity
* coherence between description and image
* ingredient / technique logic
* difficulty fulfillment

## 8.4 Community scoring dimensions

Do **not** use a single like button as the main score.
Use structured community ratings:

* plating
* creativity
* appetite appeal
* challenge fit

Community score should be normalized into a weighted score.

## 8.5 Difficulty weighting

Recommended weekly weighting:

* Easy: 20 points
* Medium: 30 points
* Hard: 50 points

This makes the hard dish the most important while still rewarding full weekly participation.

## 8.6 Final weekly score

Each participant’s weekly score is calculated from:

* AI + community score on easy
* AI + community score on medium
* AI + community score on hard
* weighted by difficulty

---

# 9. Community Scoring Abuse Controls

Because V1 does not include human judges, anti-gaming controls are essential.

## 9.1 Required controls

* account required for voting
* one vote per submission per account
* self-votes blocked
* rate limits on voting
* suspicious vote burst detection
* duplicate account signal tracking
* device/IP anomaly checks where feasible
* vote trust weighting

## 9.2 Trust weighting model

Votes should not all count equally.
Recommended weighting logic:

* verified chef accounts: highest weight
* established normal accounts: standard weight
* very new accounts: reduced weight
* suspicious accounts: minimal or ignored weight

## 9.3 Provisional score logic

If AI confidence is low or anomaly signals are high:

* mark submission as provisional
* reduce its temporary leaderboard impact
* or delay full ranking until automated checks pass

---

# 10. Anti-Cheat and Integrity Controls

## 10.1 Required system checks

* image duplication checks
* NSFW and unrelated image filtering
* text-image consistency checks
* challenge-fit checks
* spam text detection
* repeated submission behavior checks

## 10.2 Prestige protection

Top ranks should not be easy to manipulate.
Even without manual judging, the platform must be strict about:

* content validity
* image authenticity signals
* suspicious scoring behavior

---

# 11. Public Website Architecture

The public website is the first experience for most users.
It must feel alive, competitive, and premium.

## 11.1 Public website goals

* show activity instantly
* communicate that a live season is running
* make visitors browse submissions and leaderboard
* encourage voting and signup
* support ad inventory naturally

## 11.2 Public top navigation

Top nav items:

* OpenPlate logo
* Season
* Feed
* Challenges
* Leaderboard
* Sign In
* Join / Compete CTA

Optional future nav items:

* About
* Partners
* Archive

## 11.3 Homepage module order

Recommended order:

1. Sticky top nav
2. Live hero strip
3. Featured live grid
4. Rotating thin ad strip
5. Live submission feed
6. Rotating thin ad strip
7. Leaderboard zone
8. This week’s challenge module
9. Rotating thin ad strip
10. Chef spotlights / top movers / rising chefs
11. Footer

---

# 12. Public Homepage Wireframe Logic

## 12.1 Hero strip

A long top rectangle that shows:

* current season
* active week number
* live countdown
* main CTA
* optional subtitle

This should feel like a live event banner, not like a static marketing hero.

## 12.2 Featured live grid

A stacked modular grid showing:

* featured dish of the day
* featured chef
* global leaderboard snapshot
* challenge theme of the week
* country highlights
* top movers

## 12.3 Live feed

The feed is central to the public experience.

Feed tabs:

* Live
* Trending
* Top this week
* Rising chefs
* Country
* Global
* Hard mode

Each submission card includes:

* dish image
* dish title
* chef name / handle
* country / region
* challenge tag
* AI score
* community score
* rank movement
* vote CTA
* open full submission CTA

## 12.4 Leaderboard zone

Leaderboard tabs:

* Global
* Country
* Region

Each list item shows:

* rank
* chef name
* country
* score
* movement arrow
* prestige badge if applicable

## 12.5 Weekly challenge module

Displays:

* week title
* challenge brief
* easy / medium / hard cards
* countdown
* participate CTA

## 12.6 Chef spotlight zone

Displays:

* big-name chefs if present
* rising chefs
* featured submissions
* comeback stories

---

# 13. Thin Rotating Ad Strip System

This is a key V1 design differentiator.

## 13.1 Concept

Use a moving thin ad strip inspired by live news tickers.
This strip rotates sponsorships, announcements, or partner placements.

## 13.2 Behavior

* long horizontal strip
* auto-rotating sponsor messages
* subtle movement, not chaotic
* labeled clearly as sponsored where needed
* must remain visually elegant and consistent with design language

## 13.3 Placement

Recommended placements:

* below featured live grid
* below live submission feed
* below weekly challenge or leaderboard zone

## 13.4 Example uses

* cookware sponsors
* knife brands
* premium ingredients
* culinary schools
* kitchen tech
* creator campaigns
* seasonal partnerships

## 13.5 Design rules

* same border radius family as the rest of the product
* same spacing rhythm
* same grid alignment
* no flashy low-quality ad styling
* motion should feel editorial and premium

---

# 14. Logged-In Chef Dashboard

The chef dashboard is a participation workspace.
It should feel operational, focused, and premium.

## 14.1 Goals

* give chefs everything needed for the current week
* show performance, progress, and rank movement
* make uploads frictionless
* reinforce competitive pressure and prestige

## 14.2 Layout structure

Three-column layout on desktop:

* Left column
* Center main
* Right column

But each major column is split into modules with thin ad spaces integrated between some blocks.

## 14.3 Left column modules

Recommended order:

* Profile card
* Season progress
* Thin ad block
* Personal stats
* Streak / trust / consistency indicators

## 14.4 Center main modules

Recommended order:

* This week’s challenge module
* Easy / Medium / Hard challenge cards
* Submission status block
* Upload CTA block
* Thin ad block
* Your uploads this week
* Score breakdowns
* Feedback / notes summary

## 14.5 Right column modules

Recommended order:

* Global leaderboard snapshot
* Country leaderboard snapshot
* Thin ad block
* Region leaderboard snapshot
* Live highlights / top movers

## 14.6 Dashboard design principle

This area should feel like a chef cockpit or competition terminal.
It should be dense but readable, modular, and visually calm.

---

# 15. Dashboard Ad Blocks

The dashboard will include small ad blocks in a sophisticated way.

## 15.1 Rule

Ad units should be integrated into card rhythm, not pasted in awkward gaps.

## 15.2 Recommended dashboard ad unit types

* thin horizontal module between card groups
* compact sponsor card between sidebar modules
* leaderboard sponsor block

## 15.3 UX requirement

Ads must never interrupt key actions like:

* upload
* viewing challenge brief
* checking submission status
* seeing score results

---

# 16. Mobile UX Strategy

OpenPlate must be mobile-friendly because voting, discovery, and light participation will happen on mobile.

## 16.1 Core principle

Do not simply shrink the desktop layout.
Mobile must have its own layout logic.

## 16.2 Public homepage on mobile

On mobile, convert desktop stacked modules into a clean card sequence:

* sticky compact header
* swipeable hero cards
* thin sponsored ticker strip
* stacked feed cards
* tabbed leaderboard block
* challenge summary cards
* spotlight cards

## 16.3 Chef dashboard on mobile

Recommended order on mobile:

* profile summary
* season progress summary
* challenge of the week
* upload CTA
* submission status
* your uploads
* leaderboard tabs
* highlights

## 16.4 Mobile behavior rules

* sticky header
* sticky upload CTA for chefs where appropriate
* no overcrowded sidebars
* preserve card hierarchy
* prioritize first-screen clarity
* optimize image loading aggressively

---

# 17. Identity and Instagram Handling

## 17.1 Core rule

Instagram is **not** primary authentication.

## 17.2 V1 identity model

Primary auth can be:

* email magic link
* Google sign-in
* phone login if desired later

Secondary identity layer:

* internal username
* display name
* profile photo
* optional Instagram handle
* optional verification badge state

## 17.3 Why Instagram is still useful

Instagram remains useful for:

* public identity association
* creator prestige
* reducing confusion around duplicate names
* helping users connect their public culinary identity

## 17.4 V1 display behavior

Show on profile:

* display name
* internal handle
* optional linked Instagram handle
* verification state label

---

# 18. Data Retention Strategy

## 18.1 Principle

Store what protects trust and supports product experience.
Do not store unnecessary heavy media forever.

## 18.2 Recommended retention approach

Keep long-term:

* score snapshots
* leaderboard history
* challenge metadata
* core submission text
* compressed final images for archive

Archive or delete after a window:

* raw original uploads
* processing artifacts
* unused temp files
* redundant media derivatives

## 18.3 Suggested retention example

* raw uploads: 30 days
* compressed archived finals: season + 90 days
* leaderboard history: permanent
* top submissions / featured archive: permanent or very long-term

---

# 19. Information Architecture / Pages

## 19.1 Public pages

* `/` Home
* `/feed`
* `/challenge`
* `/leaderboard`
* `/chef/[handle]`
* `/submission/[id]`
* `/auth/sign-in`
* `/auth/join`
* `/about` (optional in V1)
* `/privacy`
* `/terms`

## 19.2 Logged-in pages

* `/dashboard`
* `/dashboard/challenge`
* `/dashboard/submissions`
* `/dashboard/profile`
* `/dashboard/settings`

## 19.3 Admin pages

* `/admin`
* `/admin/seasons`
* `/admin/weeks`
* `/admin/challenges`
* `/admin/users`
* `/admin/moderation`
* `/admin/ads`
* `/admin/leaderboards`

---

# 20. Component Inventory

## 20.1 Global components

* TopNav
* MobileNavDrawer
* Footer
* SponsorTickerStrip
* SectionHeader
* CTAButton
* EmptyStateCard
* LoadingSkeleton

## 20.2 Public content components

* HeroStrip
* FeaturedGrid
* SubmissionCard
* SubmissionDetailPanel
* LeaderboardCard
* RankMovementPill
* ChallengeCard
* SpotlightCard
* SponsorCard

## 20.3 Dashboard components

* ProfileCard
* SeasonProgressCard
* PersonalStatsCard
* ConsistencyCard
* SubmissionStatusCard
* UploadPanel
* ScoreBreakdownCard
* RankSummaryCard
* HighlightCard

## 20.4 Admin components

* WeekEditor
* ChallengeEditor
* AdPlacementManager
* LeaderboardViewer
* UserModerationTable

---

# 21. Suggested Tech Stack

## 21.1 Frontend

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* shadcn/ui for base components
* Framer Motion for limited motion

## 21.2 Backend / data

* Postgres
* Auth provider: Supabase Auth or Clerk
* Storage: Supabase Storage or object storage such as Cloudflare R2
* Background jobs / scheduled recalculation for leaderboards

## 21.3 Hosting

* Vercel for frontend
* managed database / storage backend

## 21.4 AI layer

* multimodal scoring pipeline for image + text analysis
* moderation classifier layer
* anomaly scoring for suspicious submissions or suspicious voting patterns

---

# 22. Suggested Data Model

Core tables / entities:

* users
* profiles
* external_handles
* seasons
* weeks
* challenge_briefs
* submissions
* submission_media
* ai_scores
* community_votes
* vote_weight_snapshots
* weekly_rank_snapshots
* global_leaderboards
* country_leaderboards
* region_leaderboards
* verification_requests
* ads
* ad_impressions
* moderation_flags
* audit_logs

---

# 23. Visual Design Direction

## 23.1 Desired feeling

OpenPlate should feel:

* premium
* intense
* modern
* sharp
* clean
* editorial
* data-rich
* slightly dramatic but not loud

## 23.2 Avoid

* childish food-app color palettes
* overly warm, cheap orange/yellow everywhere
* cluttered cards
* random gradients
* generic marketplace layouts
* recipe-blog visual language

## 23.3 Recommended direction

* dark graphite base
* restrained warm accents
* powerful typography hierarchy
* crisp grid discipline
* consistent card system
* high-contrast food imagery
* subtle motion

---

# 24. Design System Requirements

## 24.1 Grid

* Desktop: 12-column grid
* Tablet: 8-column grid
* Mobile: 4-column grid

## 24.2 Card family

Limit the product to a small reusable card system:

* metric card
* submission card
* leaderboard card
* challenge card
* sponsor card

## 24.3 Typography

Use a clear hierarchy:

* large event headers
* section headers
* metric numbers
* label text
* metadata text

## 24.4 Motion

Use motion carefully for:

* rank movement
* score counting
* tab transitions
* feed loading
* hover lift
* countdown emphasis

No noisy or gimmicky animation.

---

# 25. Cursor Setup Strategy

This section explains how to use Cursor properly for building OpenPlate.

## 25.1 Goal

Cursor should not be used with one giant vague prompt.
It should be set up with:

* a project brief
* project rules
* optional reusable commands
* feature-by-feature implementation prompts

## 25.2 Recommended repo structure for Cursor context

In your repository, keep:

* this master blueprint document
* a product feature breakdown document
* a design system document
* a project rules folder for Cursor
* optional Cursor commands for repetitive tasks

Example:

```text
/openplate
  /docs
    OPENPLATE_MASTER_BLUEPRINT.md
    FEATURES.md
    DESIGN_SYSTEM.md
    SCORING_AND_LEADERBOARD.md
  /.cursor
    /rules
      architecture.md
      design.md
      workflow.md
    /commands
      build-homepage.md
      build-dashboard.md
      review-ui.md
```

## 25.3 How to create the project in Cursor

Recommended process:

1. Create a new project folder locally
2. Open the folder in Cursor
3. Initialize the Next.js app
4. Add docs and Cursor rule files early
5. Commit the base setup
6. Start feature implementation in controlled slices

## 25.4 How to use rules in Cursor

Create project rules inside `.cursor/rules/`.
These are persistent instructions the Cursor agent sees as project context.

Your rules should cover:

* architecture
* code style
* workflow
* UI rules
* responsiveness rules
* performance expectations
* file naming conventions

## 25.5 How to use Cursor skills / reusable capability patterns

For OpenPlate, treat “skills” as reusable workflow patterns and domain-specific instructions.
Even when implemented simply as commands and project docs, the idea is the same: teach Cursor how your project should be built repeatedly and consistently.

Recommended reusable areas:

* build a new responsive page
* add a new dashboard module
* implement a leaderboard block
* generate consistent loading / empty / error states
* review mobile responsiveness
* review visual consistency against the design system

## 25.6 How to keep Cursor stable on a large build

* never ask it to build the whole product in one prompt
* always give one feature slice at a time
* always reference the master blueprint
* always ask it to preserve existing architecture
* always review diff before accepting large changes
* after each feature, run typecheck and build
* keep rules short and essential

---

# 26. Recommended Cursor Rule Files

## 26.1 architecture.md

Purpose:

* define app structure
* define route organization
* define server/client component strategy
* define where APIs and data logic live

## 26.2 design.md

Purpose:

* define dark premium visual language
* define card system
* define spacing and typography
* define ad integration rules
* define responsive behavior expectations

## 26.3 workflow.md

Purpose:

* always typecheck after major edits
* preserve accessibility
* preserve mobile quality
* do not introduce duplicated components
* do not break existing routes
* prefer reusable primitives

---

# 27. Suggested Cursor Commands / Reusable Workflows

These can be implemented as internal team conventions or Cursor commands.

Examples:

* build-homepage
* build-dashboard
* build-leaderboard-page
* add-loading-states
* add-empty-states
* review-mobile-layout
* review-visual-consistency
* review-performance-hotspots

Each command should tell Cursor:

* what to build
* which files to touch
* what design rules to follow
* how to validate the result

---

# 28. How to Start the Application Build

## 28.1 Recommended build order

### Step 1

Create the base Next.js app with TypeScript, Tailwind, App Router, and agent guidance file.

### Step 2

Add foundational docs:

* master blueprint
* feature list
* design system
* scoring / leaderboard logic

### Step 3

Add Cursor project rules.

### Step 4

Build the layout shell:

* top nav
* footer
* global theme
* core card primitives
* sponsor ticker strip

### Step 5

Build public homepage.

### Step 6

Build feed and submission cards.

### Step 7

Build leaderboard modules.

### Step 8

Build chef dashboard.

### Step 9

Build auth/profile/onboarding.

### Step 10

Build submission flow.

### Step 11

Build scoring and leaderboard calculation flows.

### Step 12

Build admin tools.

---

# 29. Recommended Feature Phasing for Cursor

## Phase A — Foundation

* Next.js setup
* theme setup
* routing setup
* design tokens
* base card system
* nav/footer

## Phase B — Public experience

* homepage
* feed
* leaderboard
* challenge page
* submission detail page

## Phase C — Auth and identity

* sign in
* join
* profile creation
* username system
* Instagram handle field

## Phase D — Chef experience

* dashboard
* progress modules
* upload flow
* submission history

## Phase E — Competition engine

* week model
* challenge brief model
* scoring model
* community voting model
* leaderboard generation

## Phase F — Admin and ad system

* admin challenge editor
* admin ad placements
* sponsor ticker management
* moderation view

---

# 30. UX Quality Rules

The product should always satisfy these rules:

* first screen communicates “live competition” immediately
* no screen should feel empty or template-like
* cards should align cleanly across breakpoints
* images should feel premium, not messy
* score and rank movement should be visually clear
* mobile should feel intentionally designed, not compressed
* ads should feel native to layout rhythm

---

# 31. Performance Requirements

Because OpenPlate relies on image-heavy feed behavior, performance is part of product quality.

Required standards:

* optimized image loading
* lazy loading on feed-heavy surfaces
* avoid oversized initial payloads
* avoid excessive client-side rendering where not needed
* stream or progressively load secondary sections where useful

---

# 32. Accessibility Requirements

Minimum standards:

* color contrast safe UI
* keyboard navigability for critical actions
* meaningful alt text for submission media where practical
* visible focus states
* semantic headings
* accessible forms and validation messages

---

# 33. Future Scope Notes (Not V1)

Keep as future direction only:

* regional chef discovery directory
* direct outreach to chefs through platform
* bookings / collaborations / talent discovery
* broader marketplace layers

Do not build these into V1.

---

# 34. Final Product Standard

OpenPlate V1 should not feel experimental.
It should feel like a real brand and a real platform from the day it launches.

That means:

* no broken half-finished pages
* no design inconsistency
* no thin generic UI
* no weak feed structure
* no poor mobile adaptation
* no chaotic ad placements

The product standard is:
**premium, clear, competitive, memorable, and built as a final market-facing web product.**

---

# 35. First 10 Build Tasks for Cursor

1. Initialize a new Next.js App Router project with TypeScript, Tailwind, ESLint, and agent guidance enabled.
2. Set up the root layout, global theme, font system, and dark premium design tokens.
3. Create the reusable card system: metric card, submission card, leaderboard card, challenge card, sponsor card.
4. Build the global top navigation and footer with responsive behavior.
5. Build the public homepage shell with hero strip, featured grid, sponsor ticker strip, feed preview, leaderboard zone, and challenge module.
6. Build the live submission card and submission detail page layout.
7. Build the leaderboard page with Global / Country / Region tabs and movement indicators.
8. Build the chef dashboard layout with left / center / right module zones and integrated ad blocks.
9. Build the sign-in / join flow, profile creation flow, and username + optional Instagram handle setup.
10. Build the weekly submission flow for easy / medium / hard dishes, including text fields, image upload states, and status tracking.

---

# 36. Copy-Paste Starter Prompt for Cursor

Use this when starting the build:

> Build OpenPlate as a premium, web-first, season-based global chef competition platform using Next.js App Router, TypeScript, Tailwind, and reusable UI primitives. Follow the OpenPlate master blueprint in `/docs/OPENPLATE_MASTER_BLUEPRINT.md`. The app must be desktop-first but fully mobile-friendly, with a dark premium editorial dashboard feel, stacked modular layout, integrated sponsor ticker strips, strong card hierarchy, and clean modern interactions. Do not generate generic template UI. Build reusable components, preserve responsive quality, and validate each feature slice with typecheck and build before moving on.

---

End of blueprint.
