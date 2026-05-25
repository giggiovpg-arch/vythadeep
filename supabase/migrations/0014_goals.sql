-- Migration 0014: goals + goal_adjustments + goal_completions + RLS
-- Goal tracking with streaks and automatic recalibration

create table public.goals (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  domain text not null check (domain in ('training', 'running', 'recovery', 'nutrition', 'biohacking')),
  title text not null,
  description text,
  target_type text check (target_type in ('count', 'duration', 'distance', 'frequency', 'score')),
  target_value numeric,
  period text default 'weekly' check (period in ('daily', 'weekly', 'monthly')),
  current_value numeric default 0,
  is_active boolean default true,
  current_streak integer default 0,
  best_streak integer default 0,
  last_completed_period text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.goal_adjustments (
  id bigserial primary key,
  goal_id bigint not null references public.goals(id) on delete cascade,
  signal_type text check (signal_type in ('overtraining', 'peak_readiness', 'low_readiness', 'sleep_deficit', 'manual')),
  previous_value numeric,
  new_value numeric,
  adjustment_pct numeric,
  reason text,
  created_at timestamptz default now()
);

create table public.goal_completions (
  id bigserial primary key,
  goal_id bigint not null references public.goals(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  period_key text not null,
  completed_at timestamptz default now(),
  unique (goal_id, period_key)
);

-- Trigger for updated_at on goals
create trigger set_updated_at
  before update on public.goals
  for each row
  execute function public.handle_updated_at();

-- Indexes
create index idx_goals_user_active
  on public.goals (user_id, domain, is_active);

create index idx_goal_completions_goal_period
  on public.goal_completions (goal_id, period_key);

-- RLS: enable
alter table public.goals enable row level security;
alter table public.goal_adjustments enable row level security;
alter table public.goal_completions enable row level security;

-- RLS: goals
create policy "Users can manage own goals"
  on public.goals for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- RLS: goal adjustments
create policy "Users can view own adjustments"
  on public.goal_adjustments for select
  using (
    exists (
      select 1 from public.goals
      where goals.id = goal_adjustments.goal_id
        and goals.user_id = auth.uid()
    )
  );

create policy "Users can insert own adjustments"
  on public.goal_adjustments for insert
  with check (
    exists (
      select 1 from public.goals
      where goals.id = goal_adjustments.goal_id
        and goals.user_id = auth.uid()
    )
  );

-- RLS: goal completions
create policy "Users can manage own completions"
  on public.goal_completions for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
