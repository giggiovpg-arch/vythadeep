-- Migration 0004: recovery_scores table + RLS
-- Stores daily readiness/recovery scores with factor breakdown

create table public.recovery_scores (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  score_date date not null,
  readiness_score numeric not null check (readiness_score between 0 and 100),
  recovery_band text check (recovery_band in ('below', 'within', 'above')),
  hrv_baseline numeric,
  rhr_baseline numeric,
  hrv_weight numeric default 0.40,
  rhr_weight numeric default 0.35,
  sleep_weight numeric default 0.25,
  anomaly_detected boolean default false,
  anomaly_detail text,
  confidence numeric check (confidence between 0 and 1),
  created_at timestamptz default now()
);

-- Unique constraint: one recovery score per user per day
create unique index idx_recovery_scores_user_date
  on public.recovery_scores (user_id, score_date);

-- RLS: enable
alter table public.recovery_scores enable row level security;

-- RLS: user can view own data
create policy "Users can view own recovery scores"
  on public.recovery_scores for select
  using (auth.uid() = user_id);

-- RLS: user can insert own data
create policy "Users can insert own recovery scores"
  on public.recovery_scores for insert
  with check (auth.uid() = user_id);
