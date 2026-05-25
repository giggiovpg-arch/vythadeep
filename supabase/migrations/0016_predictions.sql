-- Migration 0016: predictions (future-proof) + RLS
-- Stores physiological predictions with confidence intervals

create table public.predictions (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  prediction_date date not null,
  generated_at timestamptz default now(),
  prediction_type text not null check (prediction_type in ('readiness', 'fatigue', 'injury_risk', 'performance_peak')),
  predicted_value numeric,
  confidence_lower numeric,
  confidence_upper numeric,
  confidence_level numeric check (confidence_level between 0 and 1),
  metadata jsonb default '{}'::jsonb,
  was_accurate boolean,
  actual_value numeric
);

-- Unique constraint: one prediction per user per date per type
create unique index idx_predictions_user_date_type
  on public.predictions (user_id, prediction_date, prediction_type);

-- RLS: enable
alter table public.predictions enable row level security;

-- RLS: user can view own data
create policy "Users can view own predictions"
  on public.predictions for select
  using (auth.uid() = user_id);

-- RLS: user can insert own data
create policy "Users can insert own predictions"
  on public.predictions for insert
  with check (auth.uid() = user_id);

-- RLS: user can update own data (for accuracy feedback)
create policy "Users can update own predictions"
  on public.predictions for update
  using (auth.uid() = user_id);
