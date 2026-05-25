import { useEffect } from 'react';
import { supabase } from '@/src/lib/supabase';
import { useWorkoutStore } from '@/src/stores/workout.store';
import { useAuthStore } from '@/src/stores/auth.store';
import { saveCompletedWorkout } from '@/src/features/training/services/saveWorkout';

export function useWorkoutSession(templateId?: number | null) {
  const store = useWorkoutStore();
  const userId = useAuthStore((s) => s.user?.id);

  useEffect(() => {
    if (templateId) {
      store.startWorkout(templateId);
      loadTemplate(templateId, store);
    } else {
      store.startWorkout(null);
    }
  }, [templateId]);

  const completeWorkout = async () => {
    if (!userId || !store.startTime) return null;

    const result = await saveCompletedWorkout({
      userId,
      startTime: store.startTime,
      templateId: store.templateId,
      exercises: store.exercises,
    });

    store.resetWorkout();
    return result.summary;
  };

  return {
    exercises: store.exercises,
    startTime: store.startTime,
    templateId: store.templateId,
    restTimers: store.restTimers,
    addExercise: store.addExercise,
    removeExercise: store.removeExercise,
    updateSet: store.updateSet,
    addSet: store.addSet,
    toggleSetCompleted: store.toggleSetCompleted,
    completeWorkout,
    startRestTimer: store.startRestTimer,
    stopRestTimer: store.stopRestTimer,
  };
}

async function loadTemplate(templateId: number, store: ReturnType<typeof useWorkoutStore.getState>) {
  const { data: exercises } = await supabase
    .from('workout_template_exercises')
    .select('*, exercises!inner(name)')
    .eq('template_id', templateId)
    .order('sort_order');

  if (!exercises) return;

  for (const tex of exercises) {
    const exerciseName = (tex as any).exercises?.name ?? `Exercício ${tex.exercise_id}`;
    const sets = Array.from({ length: tex.default_sets_count ?? 3 }, () => ({
      weightKg: tex.default_weight_kg ?? null,
      reps: tex.default_reps ?? null,
      rpe: tex.default_rpe ?? null,
      isCompleted: false,
      restTimerSec: tex.rest_timer_sec ?? 90,
    }));

    store.addExercise(tex.exercise_id, exerciseName);
    const idx = store.exercises.length - 1;
    for (let i = 0; i < sets.length; i++) {
      const set = sets[i]!;
      store.updateSet(idx, i, set);
    }
  }
}
