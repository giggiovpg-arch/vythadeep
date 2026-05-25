-- Migration 0003: sleep_sessions table + RLS
-- Stores daily sleep data with phase breakdown

create table public.sleep_sessions (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  sleep_date date not null,
  duration_min integer not null,
  deep_sleep_min integer,
  rem_sleep_min integer,
  light_sleep_min integer,
  awake_min integer,
  sleep_score integer check (sleep_score between 0 and 100),
  source text default 'health_connect',
  synced_at timestamptz default now()
);

-- Unique constraint: one sleep session per user per day
create unique index idx_sleep_sessions_user_date
  on public.sleep_sessions (user_id, sleep_date);

-- RLS: enable
alter table public.sleep_sessions enable row level security;

-- RLS: user can view own data
create policy "Users can view own sleep sessions"
  on public.sleep_sessions for select
  using (auth.uid() = user_id);

-- RLS: user can insert own data
create policy "Users can insert own sleep sessions"
  on public.sleep_sessions for insert
  with check (auth.uid() = user_id);

-- RLS: user can update own data
create policy "Users can update own sleep sessions"
  on public.sleep_sessions for update
  using (auth.uid() = user_id);
