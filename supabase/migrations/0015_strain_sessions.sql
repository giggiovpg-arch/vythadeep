-- Migration 0015: strain_sessions (future-proof) + RLS
-- Tracks training strain components per session

create table public.strain_sessions (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  session_date date not null,
  source_type text check (source_type in ('workout', 'run')),
  source_id bigint,
  cardiovascular_strain numeric check (cardiovascular_strain between 0 and 100),
  muscular_strain numeric check (muscular_strain between 0 and 100),
  nervous_system_fatigue numeric check (nervous_system_fatigue between 0 and 100),
  total_strain numeric check (total_strain between 0 and 100),
  heart_rate_zones jsonb,
  created_at timestamptz default now()
);

-- Index
create index idx_strain_sessions_user_date
  on public.strain_sessions (user_id, session_date);

-- RLS: enable
alter table public.strain_sessions enable row level security;

-- RLS: user can view own data
create policy "Users can view own strain sessions"
  on public.strain_sessions for select
  using (auth.uid() = user_id);

-- RLS: user can insert own data
create policy "Users can insert own strain sessions"
  on public.strain_sessions for insert
  with check (auth.uid() = user_id);
