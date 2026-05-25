-- Migration 0006: workout_templates + workout_template_exercises + RLS
-- Reusable workout templates for quick workout start

create table public.workout_templates (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.workout_template_exercises (
  id bigserial primary key,
  template_id bigint not null references public.workout_templates(id) on delete cascade,
  exercise_id bigint not null,
  sort_order integer not null default 0,
  default_sets_count integer default 3,
  default_reps integer default 10,
  default_weight_kg numeric,
  default_rpe numeric default 7,
  rest_timer_sec integer default 90
);

-- Trigger for updated_at on templates
create trigger set_updated_at
  before update on public.workout_templates
  for each row
  execute function public.handle_updated_at();

-- RLS: enable
alter table public.workout_templates enable row level security;
alter table public.workout_template_exercises enable row level security;

-- RLS: templates
create policy "Users can view own templates"
  on public.workout_templates for select
  using (auth.uid() = user_id);

create policy "Users can insert own templates"
  on public.workout_templates for insert
  with check (auth.uid() = user_id);

create policy "Users can update own templates"
  on public.workout_templates for update
  using (auth.uid() = user_id);

create policy "Users can delete own templates"
  on public.workout_templates for delete
  using (auth.uid() = user_id);

-- RLS: template exercises (cascade via template owner)
create policy "Users can manage own template exercises"
  on public.workout_template_exercises for all
  using (
    exists (
      select 1 from public.workout_templates
      where workout_templates.id = workout_template_exercises.template_id
        and workout_templates.user_id = auth.uid()
    )
  );
