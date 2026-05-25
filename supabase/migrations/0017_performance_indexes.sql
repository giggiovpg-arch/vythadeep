-- Migration 0017: performance indexes for common query patterns
-- Additional indexes to optimize frequent time-series and filtering queries

-- Time-series DESC indexes for historical views
create index if not exists idx_sleep_sessions_user_date_desc
  on public.sleep_sessions (user_id, sleep_date desc);

create index if not exists idx_recovery_scores_user_date_desc
  on public.recovery_scores (user_id, score_date desc);

create index if not exists idx_workouts_user_date_desc
  on public.workouts (user_id, workout_date desc);

create index if not exists idx_runs_user_date_desc
  on public.runs (user_id, run_date desc);

create index if not exists idx_body_composition_user_date_desc
  on public.body_composition_measurements (user_id, measurement_date desc);

-- Composite filter indexes
create index if not exists idx_goals_user_active
  on public.goals (user_id, domain, is_active);

create index if not exists idx_ai_insights_user_kind_date
  on public.ai_insights (user_id, kind, for_date);

create index if not exists idx_nutrition_logs_user_date
  on public.nutrition_logs (user_id, log_date);

create index if not exists idx_biohack_entries_user_date
  on public.biohack_entries (user_id, entry_date);

create index if not exists idx_strain_sessions_user_date
  on public.strain_sessions (user_id, session_date);

create index if not exists idx_predictions_user_date_type
  on public.predictions (user_id, prediction_date, prediction_type);
