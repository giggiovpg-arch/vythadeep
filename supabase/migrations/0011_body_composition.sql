-- Migration 0011: body_composition_measurements + RLS
-- Tracks body composition over time with auto-calculated lean mass

create table public.body_composition_measurements (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  measurement_date date not null,
  weight_kg numeric not null,
  body_fat_pct numeric,
  lean_mass_kg numeric,
  waist_cm numeric,
  hip_cm numeric,
  neck_cm numeric,
  notes text,
  created_at timestamptz default now()
);

-- Auto-calculate lean_mass_kg when body_fat_pct is provided
create function public.calculate_lean_mass()
returns trigger as $$
begin
  if new.body_fat_pct is not null then
    new.lean_mass_kg := new.weight_kg * (1 - (new.body_fat_pct / 100.0));
  end if;
  return new;
end;
$$ language plpgsql;

create trigger auto_calculate_lean_mass
  before insert or update on public.body_composition_measurements
  for each row
  execute function public.calculate_lean_mass();

-- Unique constraint: one measurement per user per day
create unique index idx_body_composition_user_date
  on public.body_composition_measurements (user_id, measurement_date);

-- RLS: enable
alter table public.body_composition_measurements enable row level security;

create policy "Users can view own measurements"
  on public.body_composition_measurements for select
  using (auth.uid() = user_id);

create policy "Users can insert own measurements"
  on public.body_composition_measurements for insert
  with check (auth.uid() = user_id);

create policy "Users can update own measurements"
  on public.body_composition_measurements for update
  using (auth.uid() = user_id);

create policy "Users can delete own measurements"
  on public.body_composition_measurements for delete
  using (auth.uid() = user_id);
