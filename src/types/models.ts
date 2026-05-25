import type { InsightKind, RecoveryBand, MealType, Sex, Objective } from './enums';

export interface BiometricReading {
  id: number;
  userId: string;
  hrvMs: number | null;
  restingHrBpm: number | null;
  source: string;
  recordedAt: string;
  syncedAt: string;
  metadata: Record<string, unknown>;
}

export interface RecoveryScore {
  id: number;
  userId: string;
  scoreDate: string;
  readinessScore: number;
  recoveryBand: RecoveryBand;
  hrvBaseline: number;
  rhrBaseline: number;
  hrvWeight: number;
  rhrWeight: number;
  sleepWeight: number;
  anomalyDetected: boolean;
  anomalyDetail: string | null;
  confidence: number;
  createdAt: string;
}

export interface SleepSession {
  id: number;
  userId: string;
  sleepDate: string;
  durationMin: number;
  deepSleepMin: number | null;
  remSleepMin: number | null;
  lightSleepMin: number | null;
  awakeMin: number | null;
  sleepScore: number | null;
  source: string;
  syncedAt: string;
}

export interface Workout {
  id: number;
  userId: string;
  workoutDate: string;
  startedAt: string | null;
  completedAt: string | null;
  durationMin: number | null;
  totalVolumeKg: number | null;
  templateId: number | null;
  notes: string | null;
  isCompleted: boolean;
}

export interface WorkoutExercise {
  id: number;
  workoutId: number;
  exerciseId: number;
  sortOrder: number;
  notes: string | null;
}

export interface Set {
  id: number;
  workoutExerciseId: number;
  setNumber: number;
  weightKg: number | null;
  reps: number | null;
  rpe: number | null;
  isCompleted: boolean;
  restTimerSec: number | null;
}

export interface WorkoutTemplate {
  id: number;
  userId: string;
  name: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Run {
  id: number;
  userId: string;
  runDate: string;
  startedAt: string | null;
  completedAt: string | null;
  durationSec: number | null;
  distanceM: number | null;
  avgPaceSecPerKm: number | null;
  avgHeartRateBpm: number | null;
  maxHeartRateBpm: number | null;
  routePoints: RoutePoint[] | null;
  caloriesKcal: number | null;
  isCompleted: boolean;
  notes: string | null;
}

export interface RoutePoint {
  lat: number;
  lng: number;
  timestamp: number;
  elevation?: number;
}

export interface AiInsight {
  id: number;
  userId: string;
  kind: InsightKind;
  forDate: string | null;
  content: string;
  metadata: Record<string, unknown>;
  generatedAt: string;
  isCached: boolean;
}

export interface Profile {
  id: string;
  name: string;
  dob: string | null;
  sex: Sex | null;
  primaryObjective: Objective | null;
  heightCm: number | null;
  weightKg: number | null;
  units: string;
  createdAt: string;
  updatedAt: string;
}

export interface NutritionLog {
  id: number;
  userId: string;
  logDate: string;
  mealType: MealType | null;
  description: string | null;
  caloriesKcal: number | null;
  proteinG: number | null;
  carbsG: number | null;
  fatG: number | null;
  fiberG: number | null;
  sugarG: number | null;
  sodiumMg: number | null;
  waterMl: number | null;
  caffeineMg: number | null;
  barcode: string | null;
  source: string;
  loggedAt: string;
}

export interface BodyCompositionMeasurement {
  id: number;
  userId: string;
  measurementDate: string;
  weightKg: number;
  bodyFatPct: number | null;
  leanMassKg: number | null;
  waistCm: number | null;
  hipCm: number | null;
  neckCm: number | null;
  notes: string | null;
  createdAt: string;
}

export interface StrainSession {
  id: number;
  userId: string;
  sessionDate: string;
  sourceType: string;
  sourceId: number;
  cardiovascularStrain: number;
  muscularStrain: number;
  nervousSystemFatigue: number;
  totalStrain: number;
  heartRateZones: Record<string, number> | null;
  createdAt: string;
}

export interface Goal {
  id: number;
  userId: string;
  domain: string;
  title: string;
  description: string | null;
  targetType: string;
  targetValue: number;
  period: string;
  currentValue: number;
  isActive: boolean;
  currentStreak: number;
  bestStreak: number;
  lastCompletedPeriod: string | null;
  createdAt: string;
  updatedAt: string;
}
