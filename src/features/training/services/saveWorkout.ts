import { supabase } from '@/src/lib/supabase';
import type { ExerciseSession } from '@/src/stores/workout.store';

interface SaveWorkoutParams {
  userId: string;
  startTime: string;
  templateId: number | null;
  exercises: ExerciseSession[];
}

export async function saveCompletedWorkout({
  userId,
  startTime,
  templateId,
  exercises,
}: SaveWorkoutParams) {
  const totalVolume = exercises.reduce((sum, ex) => {
    return (
      sum +
      ex.sets.reduce((setSum, s) => {
        return setSum + (s.weightKg ?? 0) * (s.reps ?? 0);
      }, 0)
    );
  }, 0);

  const endTime = new Date().toISOString();
  const durationMin = Math.round(
    (new Date(endTime).getTime() - new Date(startTime).getTime()) / 60000,
  );

  const { data: workout, error: workoutError } = await supabase
    .from('workouts')
    .insert({
      user_id: userId,
      workout_date: new Date().toISOString().split('T')[0]!,
      started_at: startTime,
      completed_at: endTime,
      duration_min: durationMin,
      total_volume_kg: totalVolume,
      template_id: templateId,
      is_completed: true,
    })
    .select()
    .single();

  if (workoutError || !workout) throw new Error(workoutError?.message ?? 'Failed to create workout');

  for (const exercise of exercises) {
    const { data: we, error: weError } = await supabase
      .from('workout_exercises')
      .insert({
        workout_id: workout.id,
        exercise_id: exercise.exerciseId,
        sort_order: exercise.sortOrder,
      })
      .select()
      .single();

    if (weError || !we) continue;

    for (let i = 0; i < exercise.sets.length; i++) {
      const set = exercise.sets[i]!;
      if (set.isCompleted || set.weightKg || set.reps) {
        await supabase.from('sets').insert({
          workout_exercise_id: we.id,
          set_number: i + 1,
          weight_kg: set.weightKg,
          reps: set.reps,
          rpe: set.rpe,
          is_completed: set.isCompleted,
          rest_timer_sec: set.restTimerSec,
        });
      }
    }
  }

  return {
    workout,
    summary: {
      durationMin,
      totalVolumeKg: totalVolume,
      exercisesCount: exercises.length,
      setsCount: exercises.reduce((sum, ex) => sum + ex.sets.length, 0),
    },
  };
}
