export type InsightKind =
  | 'daily_brief'
  | 'recovery'
  | 'training'
  | 'sleep'
  | 'weekly_review'
  | 'weekly_narrative'
  | 'coach_chat';

export type GoalDomain = 'training' | 'running' | 'recovery' | 'nutrition' | 'biohacking';

export type RecoveryBand = 'below' | 'within' | 'above';

export type Sex = 'male' | 'female' | 'other';

export type Objective = 'fat_loss' | 'muscle_gain' | 'recomp' | 'maintenance' | 'performance';

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'supplement';

export type ProtocolType =
  | 'sauna'
  | 'cold_plunge'
  | 'fasting'
  | 'breathwork'
  | 'meditation'
  | 'red_light'
  | 'other';

export type Equipment = 'barbell' | 'dumbbell' | 'machine' | 'cable' | 'bodyweight' | 'kettlebell' | 'other';

export type MuscleGroup = 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core' | 'full_body' | 'cardio';

export type GoalTargetType = 'count' | 'duration' | 'distance' | 'frequency' | 'score';

export type GoalPeriod = 'daily' | 'weekly' | 'monthly';
