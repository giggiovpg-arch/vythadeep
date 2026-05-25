-- Migration 0010: nutrition_logs table + RLS
-- Stores daily nutrition entries and hydration tracking

create table public.nutrition_logs (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  log_date date not null,
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack', 'supplement')),
  description text,
  calories_kcal numeric,
  protein_g numeric,
  carbs_g numeric,
  fat_g numeric,
  fiber_g numeric,
  sugar_g numeric,
  sodium_mg numeric,
  water_ml numeric,
  caffeine_mg numeric,
  barcode text,
  source text default 'manual' check (source in ('manual', 'barcode', 'ai_parsed')),
  logged_at timestamptz default now()
);

-- Index
create index idx_nutrition_logs_user_date
  on public.nutrition_logs (user_id, log_date);

-- RLS: enable
alter table public.nutrition_logs enable row level security;

-- RLS: user can manage own logs
create policy "Users can view own nutrition logs"
  on public.nutrition_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert own nutrition logs"
  on public.nutrition_logs for insert
  with check (auth.uid() = user_id);

create policy "Users can update own nutrition logs"
  on public.nutrition_logs for update
  using (auth.uid() = user_id);

create policy "Users can delete own nutrition logs"
  on public.nutrition_logs for delete
  using (auth.uid() = user_id);
