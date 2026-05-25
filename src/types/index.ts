import type { Database as GeneratedDatabase } from './database';

export type Database = GeneratedDatabase;

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];
export type Insert<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];
export type Update<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];
export type Enums<T extends keyof Database['public']['Enums']> = Database['public']['Enums'][T];

export type BiometricReading = Tables<'biometric_readings'>;
export type SleepSession = Tables<'sleep_sessions'>;
export type RecoveryScore = Tables<'recovery_scores'>;
export type Workout = Tables<'workouts'>;
export type WorkoutExercise = Tables<'workout_exercises'>;
export type Set = Tables<'sets'>;
export type WorkoutTemplate = Tables<'workout_templates'>;
export type WorkoutTemplateExercise = Tables<'workout_template_exercises'>;
export type Run = Tables<'runs'>;
export type AiInsight = Tables<'ai_insights'>;
export type Profile = Tables<'profiles'>;
export type NutritionLog = Tables<'nutrition_logs'>;
export type BodyCompositionMeasurement = Tables<'body_composition_measurements'>;
export type BiohackProtocol = Tables<'biohack_protocols'>;
export type BiohackEntry = Tables<'biohack_entries'>;
export type DeviceToken = Tables<'device_tokens'>;
export type NotificationLog = Tables<'notifications_log'>;
export type Goal = Tables<'goals'>;
export type GoalAdjustment = Tables<'goal_adjustments'>;
export type GoalCompletion = Tables<'goal_completions'>;
export type StrainSession = Tables<'strain_sessions'>;
export type Prediction = Tables<'predictions'>;

export type {
  InsightKind,
  GoalDomain,
  RecoveryBand,
  Sex,
  Objective,
  MealType,
  ProtocolType,
  Equipment,
  MuscleGroup,
  GoalTargetType,
  GoalPeriod,
} from './enums';

export type { RoutePoint } from './models';
