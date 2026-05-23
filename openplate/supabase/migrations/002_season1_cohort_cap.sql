-- Season 1 capped cohort: competitor cap, live count, registration flag, profile role
-- See docs/Cohort_Participation.md

alter table public.seasons
  add column if not exists competitor_cap integer not null default 100000,
  add column if not exists competitor_count integer not null default 0,
  add column if not exists competitor_registration_open boolean not null default true;

comment on column public.seasons.competitor_cap is 'Global cap on competitor slots for this season (e.g. 100,000 for Season 1).';
comment on column public.seasons.competitor_count is 'Denormalized count of claimed competitor slots; maintained by application.';
comment on column public.seasons.competitor_registration_open is 'When false, new competitor onboarding should be blocked; viewers may still register.';

alter table public.profiles
  add column if not exists account_role text not null default 'viewer'
    check (account_role in ('competitor', 'viewer'));

comment on column public.profiles.account_role is 'competitor = occupies a season competitor slot; viewer = browse/vote without slot.';

-- Seed known Season 1 row if present from 001 migration
update public.seasons
set
  competitor_cap = 100000,
  competitor_count = least(coalesce(competitor_count, 0), 100000),
  competitor_registration_open = (coalesce(competitor_count, 0) < 100000)
where id = 'a0000000-0000-0000-0000-000000000001';
