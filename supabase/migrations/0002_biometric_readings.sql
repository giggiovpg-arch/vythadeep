-- Migration 0002: biometric_readings table + RLS
-- Stores daily biometric readings (HRV, RHR) from various sources

create table public.biometric_readings (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  hrv_ms numeric,
  resting_hr_bpm numeric,
  source text not null default 'manual' check (source in ('health_connect', 'apple_health', 'manual', 'ble')),
  recorded_at date not null,
  synced_at timestamptz default now(),
  metadata jsonb default '{}'::jsonb
);

-- Unique constraint: one reading per user per day
create unique index idx_biometric_readings_user_date
  on public.biometric_readings (user_id, recorded_at);

-- Index for time-series queries
create index idx_biometric_readings_user_date_desc
  on public.biometric_readings (user_id, recorded_at desc);

-- RLS: enable
alter table public.biometric_readings enable row level security;

-- RLS: user can view own data
create policy "Users can view own biometric readings"
  on public.biometric_readings for select
  using (auth.uid() = user_id);

-- RLS: user can insert own data
create policy "Users can insert own biometric readings"
  on public.biometric_readings for insert
  with check (auth.uid() = user_id);

-- RLS: user can update own data
create policy "Users can update own biometric readings"
  on public.biometric_readings for update
  using (auth.uid() = user_id);
