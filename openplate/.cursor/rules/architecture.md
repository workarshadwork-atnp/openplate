---
description: Architecture rules for OpenPlate — tech stack, routing, component strategy, data model, and file conventions.
globs:
  - "**/*.ts"
  - "**/*.tsx"
alwaysApply: false
---

# Architecture

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Component library:** shadcn/ui for base primitives
- **Animation:** Framer Motion (limited, purposeful use only)
- **Database:** Postgres
- **Auth:** Supabase Auth or Clerk
- **Storage:** Supabase Storage or Cloudflare R2
- **Hosting:** Vercel (frontend), managed database/storage backend
- **AI layer:** Multimodal scoring pipeline, moderation classifier, anomaly scoring

## App Structure

Use Next.js App Router conventions. Organize routes into three groups:

```
app/
  (public)/          # Public-facing pages (homepage, feed, leaderboard, etc.)
  (dashboard)/       # Logged-in chef dashboard
  (admin)/           # Admin tools
  (auth)/            # Sign-in, join, profile creation
  layout.tsx         # Root layout (theme, fonts, global nav)
  globals.css
```

Shared UI lives in:

```
components/
  ui/                # shadcn/ui primitives and design-system cards
  public/            # Public content components (HeroStrip, FeaturedGrid, etc.)
  dashboard/         # Dashboard components (ProfileCard, UploadPanel, etc.)
  admin/             # Admin components (WeekEditor, ChallengeEditor, etc.)
  global/            # TopNav, Footer, SponsorTickerStrip, etc.
```

## Route Organization

### Public Routes

- `/` — Home
- `/feed` — Live submission feed
- `/challenge` — Current week's challenge
- `/leaderboard` — Global/Country/Region leaderboards
- `/chef/[handle]` — Chef public profile
- `/submission/[id]` — Submission detail
- `/about` — (optional V1)
- `/privacy`, `/terms` — Legal

### Auth Routes

- `/auth/sign-in`
- `/auth/join`

### Dashboard Routes (authenticated)

- `/dashboard`
- `/dashboard/challenge`
- `/dashboard/submissions`
- `/dashboard/profile`
- `/dashboard/settings`

### Admin Routes (authorized)

- `/admin`
- `/admin/seasons`
- `/admin/weeks`
- `/admin/challenges`
- `/admin/users`
- `/admin/moderation`
- `/admin/ads`
- `/admin/leaderboards`

## Server vs. Client Components

Default to **Server Components**. Use Client Components (`"use client"`) only when the component requires:

- Browser APIs or event handlers (voting buttons, countdown timers, image upload)
- Client-side state (form inputs, tab switching, drawer toggles)
- Framer Motion animations

Fetch data in Server Components or server actions. Pass data down to client components as props.

## Data Layer

Core entities (Postgres tables):

- `users`, `profiles`, `external_handles`
- `seasons`, `weeks`, `challenge_briefs`
- `submissions`, `submission_media`
- `ai_scores`, `community_votes`, `vote_weight_snapshots`
- `weekly_rank_snapshots`
- `global_leaderboards`, `country_leaderboards`, `region_leaderboards`
- `verification_requests`
- `ads`, `ad_impressions`
- `moderation_flags`, `audit_logs`

## API & Data Logic

- Use **Server Actions** for mutations (submit dish, cast vote, update profile).
- Use **Route Handlers** (`app/api/`) only for webhook endpoints or external integrations.
- Co-locate data-fetching functions with the features that use them (e.g., `lib/scoring/`, `lib/leaderboard/`).

## File Naming

- Files and directories: `kebab-case` (e.g., `submission-card.tsx`, `score-breakdown.ts`)
- React components: `PascalCase` exports (e.g., `export function SubmissionCard`)
- Utility/lib files: `camelCase` function exports
- Type files: co-locate with feature or in `types/` directory
