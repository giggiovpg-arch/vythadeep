import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';

interface PreviousSet {
  weightKg: number | null;
  reps: number | null;
  rpe: number | null;
  date: string;
}

interface PreviousPerformance {
  sets: PreviousSet[];
  date: string;
}

export function usePreviousPerformance(exerciseId: number) {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery<PreviousPerformance | null>({
    queryKey: ['previousPerformance', exerciseId, userId],
    queryFn: async () => {
      if (!userId) return null;

      const { data: lastWorkoutEx } = await supabase
        .from('workout_exercises')
        .select(
          'id, workout_id, workouts!inner(user_id, workout_date)',
        )
        .eq('exercise_id', exerciseId)
        .eq('workouts.user_id', userId)
        .order('sort_order', { referencedTable: 'workouts', ascending: false })
        .limit(1)
        .maybeSingle();

      if (!lastWorkoutEx) return null;

      const { data: sets } = await supabase
        .from('sets')
        .select('weight_kg, reps, rpe')
        .eq('workout_exercise_id', lastWorkoutEx.id)
        .order('set_number');

      const workout = lastWorkoutEx.workouts as unknown as { workout_date: string };

      return {
        sets: (sets ?? []).map((s) => ({
          weightKg: s.weight_kg,
          reps: s.reps,
          rpe: s.rpe,
          date: workout.workout_date,
        })),
        date: workout.workout_date,
      };
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId && !!exerciseId,
  });
}
