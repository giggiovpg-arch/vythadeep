-- Migration 0001: profiles table + RLS
-- Creates the profiles table linked to auth.users

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  dob date,
  sex text check (sex in ('male', 'female', 'other')),
  primary_objective text check (primary_objective in ('fat_loss', 'muscle_gain', 'recomp', 'maintenance', 'performance')),
  height_cm numeric,
  weight_kg numeric,
  units text default 'metric' check (units in ('metric', 'imperial')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Auto-update updated_at
create function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

-- Auto-create profile on sign up
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', new.email));
  return new;
end;
$$ language plpgsql;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- RLS: enable
alter table public.profiles enable row level security;

-- RLS: user can read own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- RLS: user can insert own profile
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- RLS: user can update own profile
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);
