-- ============================================================================
-- My Next Meal — Supabase schema
-- Run once in: Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================================

-- 1) Activity logs --------------------------------------------------------
-- `id` is TEXT (not uuid) because the app generates ids like "log-1732-ab12c"
-- and "seed-today-breakfast". The primary key is (user_id, id) so two users can
-- never collide on the same demo id.
create table if not exists public.activity_logs (
  id         text        not null,
  user_id    uuid        not null default auth.uid()
                         references auth.users (id) on delete cascade,
  category   text        not null,
  title      text        not null,
  logged_at  timestamptz not null,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create index if not exists activity_logs_user_logged_at_idx
  on public.activity_logs (user_id, logged_at);

-- 2) Daily diaries --------------------------------------------------------
create table if not exists public.daily_diaries (
  user_id    uuid        not null default auth.uid()
                         references auth.users (id) on delete cascade,
  date_key   text        not null,            -- 'YYYY-MM-DD' (4:00 AM Manila boundary)
  content    text        not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, date_key)
);

-- 3) Row Level Security: each user can only touch their own rows ----------
alter table public.activity_logs enable row level security;
alter table public.daily_diaries enable row level security;

drop policy if exists "activity_logs: own rows" on public.activity_logs;
create policy "activity_logs: own rows"
  on public.activity_logs
  for all
  to authenticated
  using      ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "daily_diaries: own rows" on public.daily_diaries;
create policy "daily_diaries: own rows"
  on public.daily_diaries
  for all
  to authenticated
  using      ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- ============================================================================
-- ONLY IF you already created activity_logs with `id text primary key`:
-- switch it to the per-user composite key the app now uses.
--
--   alter table public.activity_logs drop constraint activity_logs_pkey;
--   alter table public.activity_logs add primary key (user_id, id);
-- ============================================================================
