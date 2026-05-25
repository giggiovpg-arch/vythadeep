-- Migration 0005: workouts + workout_exercises + sets + RLS
-- Core training data structure

create table public.workouts (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  workout_date date not null,
  started_at timestamptz,
  completed_at timestamptz,
  duration_min integer,
  total_volume_kg numeric,
  template_id bigint,
  notes text,
  is_completed boolean default false
);

create table public.workout_exercises (
  id bigserial primary key,
  workout_id bigint not null references public.workouts(id) on delete cascade,
  exercise_id bigint not null,
  sort_order integer not null default 0,
  notes text
);

create table public.sets (
  id bigserial primary key,
  workout_exercise_id bigint not null references public.workout_exercises(id) on delete cascade,
  set_number integer not null,
  weight_kg numeric,
  reps integer,
  rpe numeric check (rpe between 1 and 10),
  is_completed boolean default false,
  rest_timer_sec integer
);

-- Indexes
create index idx_workouts_user_date
  on public.workouts (user_id, workout_date);

create index idx_workout_exercises_workout
  on public.workout_exercises (workout_id);

create index idx_sets_exercise
  on public.sets (workout_exercise_id);

-- RLS: enable
alter table public.workouts enable row level security;
alter table public.workout_exercises enable row level security;
alter table public.sets enable row level security;

-- RLS: workouts
create policy "Users can view own workouts"
  on public.workouts for select
  using (auth.uid() = user_id);

create policy "Users can insert own workouts"
  on public.workouts for insert
  with check (auth.uid() = user_id);

create policy "Users can update own workouts"
  on public.workouts for update
  using (auth.uid() = user_id);

create policy "Users can delete own workouts"
  on public.workouts for delete
  using (auth.uid() = user_id);

-- RLS: workout_exercises (cascade via workout owner)
create policy "Users can view own workout exercises"
  on public.workout_exercises for select
  using (
    exists (
      select 1 from public.workouts
      where workouts.id = workout_exercises.workout_id
        and workouts.user_id = auth.uid()
    )
  );

create policy "Users can insert own workout exercises"
  on public.workout_exercises for insert
  with check (
    exists (
      select 1 from public.workouts
      where workouts.id = workout_exercises.workout_id
        and workouts.user_id = auth.uid()
    )
  );

create policy "Users can update own workout exercises"
  on public.workout_exercises for update
  using (
    exists (
      select 1 from public.workouts
      where workouts.id = workout_exercises.workout_id
        and workouts.user_id = auth.uid()
    )
  );

create policy "Users can delete own workout exercises"
  on public.workout_exercises for delete
  using (
    exists (
      select 1 from public.workouts
      where workouts.id = workout_exercises.workout_id
        and workouts.user_id = auth.uid()
    )
  );

-- RLS: sets (cascade via workout_exercise -> workout owner)
create policy "Users can view own sets"
  on public.sets for select
  using (
    exists (
      select 1
      from public.workout_exercises we
      join public.workouts w on w.id = we.workout_id
      where we.id = sets.workout_exercise_id
        and w.user_id = auth.uid()
    )
  );

create policy "Users can insert own sets"
  on public.sets for insert
  with check (
    exists (
      select 1
      from public.workout_exercises we
      join public.workouts w on w.id = we.workout_id
      where we.id = sets.workout_exercise_id
        and w.user_id = auth.uid()
    )
  );

create policy "Users can update own sets"
  on public.sets for update
  using (
    exists (
      select 1
      from public.workout_exercises we
      join public.workouts w on w.id = we.workout_id
      where we.id = sets.workout_exercise_id
        and w.user_id = auth.uid()
    )
  );

create policy "Users can delete own sets"
  on public.sets for delete
  using (
    exists (
      select 1
      from public.workout_exercises we
      join public.workouts w on w.id = we.workout_id
      where we.id = sets.workout_exercise_id
        and w.user_id = auth.uid()
    )
  );
