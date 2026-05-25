-- Migration 0013: device_tokens + notifications_log + RLS
-- Push notification infrastructure

create table public.device_tokens (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  token text not null,
  platform text not null check (platform in ('ios', 'android')),
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (user_id, token)
);

create table public.notifications_log (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  trigger_type text not null check (trigger_type in ('hrv_drop', 'overtraining_risk', 'fatigue_accumulated', 'readiness_peak', 'sleep_deficit', 'deload_recommended')),
  title text,
  body text,
  deep_link text,
  cooldown_hours integer,
  sent_at timestamptz default now()
);

-- Trigger for updated_at on device_tokens
create trigger set_updated_at
  before update on public.device_tokens
  for each row
  execute function public.handle_updated_at();

-- Index for deduplication in notifications_log
create index idx_notifications_log_user_trigger_sent
  on public.notifications_log (user_id, trigger_type, sent_at);

-- RLS: enable
alter table public.device_tokens enable row level security;
alter table public.notifications_log enable row level security;

-- RLS: device tokens
create policy "Users can view own device tokens"
  on public.device_tokens for select
  using (auth.uid() = user_id);

create policy "Users can insert own device tokens"
  on public.device_tokens for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own device tokens"
  on public.device_tokens for delete
  using (auth.uid() = user_id);

-- RLS: notifications log
create policy "Users can view own notification logs"
  on public.notifications_log for select
  using (auth.uid() = user_id);

create policy "Users can insert own notification logs"
  on public.notifications_log for insert
  with check (auth.uid() = user_id);
