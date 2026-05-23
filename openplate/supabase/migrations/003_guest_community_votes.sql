-- Anonymous / no-account community scoring (browser-bound client_key in localStorage)
-- Chef & submission data remain the primary persisted identity; votes use a guest key per device.

create table public.guest_community_votes (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.submissions(id) on delete cascade,
  client_key text not null,
  plating int not null check (plating between 1 and 5),
  creativity int not null check (creativity between 1 and 5),
  appetite_appeal int not null check (appetite_appeal between 1 and 5),
  challenge_fit int not null check (challenge_fit between 1 and 5),
  trust_weight numeric(5,2) not null default 1.0,
  created_at timestamptz not null default now(),
  unique (submission_id, client_key)
);

create index idx_guest_votes_submission on public.guest_community_votes(submission_id);

alter table public.guest_community_votes enable row level security;

create policy "Public read guest votes"
  on public.guest_community_votes for select
  using (true);

create policy "Anyone insert guest vote"
  on public.guest_community_votes for insert
  with check (true);
