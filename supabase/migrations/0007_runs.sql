-- Migration 0007: runs table + RLS
-- GPS-tracked running sessions

create table public.runs (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  run_date date not null,
  started_at timestamptz,
  completed_at timestamptz,
  duration_sec integer,
  distance_m numeric,
  avg_pace_sec_per_km numeric,
  avg_heart_rate_bpm integer,
  max_heart_rate_bpm integer,
  route_points jsonb,
  calories_kcal numeric,
  is_completed boolean default false,
  notes text
);

-- Index
create index idx_runs_user_date
  on public.runs (user_id, run_date);

-- RLS: enable
alter table public.runs enable row level security;

-- RLS: user can view own data
create policy "Users can view own runs"
  on public.runs for select
  using (auth.uid() = user_id);

-- RLS: user can insert own data
create policy "Users can insert own runs"
  on public.runs for insert
  with check (auth.uid() = user_id);

-- RLS: user can update own data
create policy "Users can update own runs"
  on public.runs for update
  using (auth.uid() = user_id);
