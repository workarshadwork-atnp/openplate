-- OpenPlate V1 Schema — run in Supabase SQL Editor
-- Depends on: auth.users (managed by Supabase Auth)

-- ─── Profiles ────────────────────────────────────────────────
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text not null default '',
  handle text unique not null default '',
  country text not null default '',
  region text not null default '',
  bio text not null default '',
  instagram_handle text not null default '',
  avatar_url text,
  is_verified boolean not null default false,
  trust_level text not null default 'standard' check (trust_level in ('new','standard','verified','suspicious')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_profiles_handle on public.profiles(handle);
create index idx_profiles_country on public.profiles(country);

-- ─── Seasons ─────────────────────────────────────────────────
create table public.seasons (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text not null default '',
  total_weeks int not null default 15,
  is_active boolean not null default false,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- ─── Weeks ───────────────────────────────────────────────────
create table public.weeks (
  id uuid primary key default gen_random_uuid(),
  season_id uuid not null references public.seasons(id) on delete cascade,
  week_number int not null,
  title text not null,
  theme text not null default '',
  deadline timestamptz not null,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  unique(season_id, week_number)
);

create index idx_weeks_season on public.weeks(season_id);

-- ─── Challenge Briefs ────────────────────────────────────────
create table public.challenge_briefs (
  id uuid primary key default gen_random_uuid(),
  week_id uuid not null references public.weeks(id) on delete cascade,
  difficulty text not null check (difficulty in ('easy','medium','hard')),
  title text not null,
  brief text not null,
  points int not null default 0,
  created_at timestamptz not null default now(),
  unique(week_id, difficulty)
);

create index idx_briefs_week on public.challenge_briefs(week_id);

-- ─── Submissions ─────────────────────────────────────────────
create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid not null references public.challenge_briefs(id) on delete cascade,
  title text not null,
  concept text not null default '',
  ingredients text[] not null default '{}',
  substitutions text not null default '',
  intended text not null default '',
  changed text not null default '',
  plating_description text not null default '',
  status text not null default 'submitted' check (status in ('draft','submitted','scoring','scored','flagged')),
  ai_score numeric(5,2),
  community_score numeric(5,2),
  final_score numeric(5,2),
  rank int,
  previous_rank int,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, challenge_id)
);

create index idx_submissions_user on public.submissions(user_id);
create index idx_submissions_challenge on public.submissions(challenge_id);
create index idx_submissions_status on public.submissions(status);
create index idx_submissions_final_score on public.submissions(final_score desc nulls last);

-- ─── Submission Media ────────────────────────────────────────
create table public.submission_media (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.submissions(id) on delete cascade,
  url text not null,
  media_type text not null default 'image' check (media_type in ('image','video')),
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index idx_media_submission on public.submission_media(submission_id);

-- ─── Community Votes ─────────────────────────────────────────
create table public.community_votes (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.submissions(id) on delete cascade,
  voter_id uuid not null references public.profiles(id) on delete cascade,
  plating int not null check (plating between 1 and 5),
  creativity int not null check (creativity between 1 and 5),
  appetite_appeal int not null check (appetite_appeal between 1 and 5),
  challenge_fit int not null check (challenge_fit between 1 and 5),
  trust_weight numeric(3,2) not null default 1.00,
  created_at timestamptz not null default now(),
  unique(submission_id, voter_id)
);

create index idx_votes_submission on public.community_votes(submission_id);
create index idx_votes_voter on public.community_votes(voter_id);

-- ─── AI Score Records ────────────────────────────────────────
create table public.ai_scores (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid unique not null references public.submissions(id) on delete cascade,
  challenge_adherence numeric(5,2),
  visual_execution numeric(5,2),
  plating_quality numeric(5,2),
  creativity numeric(5,2),
  coherence numeric(5,2),
  ingredient_logic numeric(5,2),
  difficulty_fulfillment numeric(5,2),
  overall numeric(5,2) not null,
  confidence numeric(3,2) not null default 1.00,
  provider text not null default 'pending',
  error_message text,
  created_at timestamptz not null default now()
);

-- ─── Leaderboard Snapshots ───────────────────────────────────
create table public.leaderboard_entries (
  id uuid primary key default gen_random_uuid(),
  week_id uuid not null references public.weeks(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  scope text not null check (scope in ('global','country','region')),
  scope_value text not null default '',
  rank int not null,
  previous_rank int,
  score numeric(7,2) not null default 0,
  created_at timestamptz not null default now(),
  unique(week_id, user_id, scope, scope_value)
);

create index idx_leaderboard_week on public.leaderboard_entries(week_id);
create index idx_leaderboard_scope on public.leaderboard_entries(scope, scope_value);
create index idx_leaderboard_rank on public.leaderboard_entries(rank);

-- ─── Moderation Flags (for Phase 5 expansion) ───────────────
create table public.moderation_flags (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('submission','vote','profile')),
  target_id uuid not null,
  reason text not null default '',
  status text not null default 'pending' check (status in ('pending','reviewed','dismissed','actioned')),
  created_at timestamptz not null default now()
);

-- ─── Row Level Security ──────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.seasons enable row level security;
alter table public.weeks enable row level security;
alter table public.challenge_briefs enable row level security;
alter table public.submissions enable row level security;
alter table public.submission_media enable row level security;
alter table public.community_votes enable row level security;
alter table public.ai_scores enable row level security;
alter table public.leaderboard_entries enable row level security;
alter table public.moderation_flags enable row level security;

-- Public read for most tables
create policy "Public read profiles" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);

create policy "Public read seasons" on public.seasons for select using (true);
create policy "Public read weeks" on public.weeks for select using (true);
create policy "Public read briefs" on public.challenge_briefs for select using (true);

create policy "Public read submissions" on public.submissions for select using (status != 'draft');
create policy "Users read own drafts" on public.submissions for select using (auth.uid() = user_id);
create policy "Users insert own submissions" on public.submissions for insert with check (auth.uid() = user_id);
create policy "Users update own submissions" on public.submissions for update using (auth.uid() = user_id);

create policy "Public read media" on public.submission_media for select using (true);
create policy "Users insert own media" on public.submission_media for insert with check (
  exists (select 1 from public.submissions s where s.id = submission_id and s.user_id = auth.uid())
);

create policy "Public read votes" on public.community_votes for select using (true);
create policy "Users insert votes" on public.community_votes for insert with check (
  auth.uid() = voter_id
  and not exists (select 1 from public.submissions s where s.id = submission_id and s.user_id = auth.uid())
);

create policy "Public read ai_scores" on public.ai_scores for select using (true);
create policy "Public read leaderboard" on public.leaderboard_entries for select using (true);
create policy "Service read flags" on public.moderation_flags for select using (false);

-- ─── Seed active season + week + challenges ──────────────────
insert into public.seasons (id, name, tagline, total_weeks, is_active, starts_at, ends_at)
values (
  'a0000000-0000-0000-0000-000000000001',
  'World Kitchen Trials',
  '15 weeks. 45 dishes. One global table.',
  15,
  true,
  '2026-04-06T00:00:00+05:30',
  '2026-07-19T23:59:59+05:30'
);

insert into public.weeks (id, season_id, week_number, title, theme, deadline, is_active)
values (
  'b0000000-0000-0000-0000-000000000001',
  'a0000000-0000-0000-0000-000000000001',
  1,
  'Identity Under Pressure',
  'Opening pressure week built around culinary identity, story, and range.',
  '2026-04-12T23:59:59+05:30',
  true
);

insert into public.challenge_briefs (week_id, difficulty, title, brief, points)
values
  ('b0000000-0000-0000-0000-000000000001', 'easy', 'Heritage Bite', 'Create one small plate or starter tied to your roots.', 20),
  ('b0000000-0000-0000-0000-000000000001', 'medium', 'Signature Main', 'Create the main dish that represents your cooking identity best.', 30),
  ('b0000000-0000-0000-0000-000000000001', 'hard', 'Memory Dessert / Sweet Finish', 'Create a plated sweet course or refined finish linked to the same identity story.', 50);

-- ─── Storage bucket for submissions ──────────────────────────
insert into storage.buckets (id, name, public)
values ('submissions', 'submissions', true)
on conflict (id) do nothing;

create policy "Anyone can read submission images"
  on storage.objects for select using (bucket_id = 'submissions');

create policy "Authenticated users upload"
  on storage.objects for insert with check (bucket_id = 'submissions' and auth.role() = 'authenticated');
