-- Migration 0009: ai_insights table + RLS
-- Stores AI-generated insights from Claude

create table public.ai_insights (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('daily_brief', 'recovery', 'training', 'sleep', 'weekly_review', 'weekly_narrative', 'coach_chat')),
  for_date date,
  content text not null,
  metadata jsonb default '{}'::jsonb,
  generated_at timestamptz default now(),
  is_cached boolean default false
);

-- Unique constraint: one insight per user per kind per date
create unique index idx_ai_insights_user_kind_date
  on public.ai_insights (user_id, kind, for_date);

-- RLS: enable
alter table public.ai_insights enable row level security;

-- RLS: user can view own insights
create policy "Users can view own insights"
  on public.ai_insights for select
  using (auth.uid() = user_id);

-- RLS: user can insert own insights
create policy "Users can insert own insights"
  on public.ai_insights for insert
  with check (auth.uid() = user_id);
