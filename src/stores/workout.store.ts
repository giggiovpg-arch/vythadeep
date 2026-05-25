import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SetData {
  weightKg: number | null;
  reps: number | null;
  rpe: number | null;
  isCompleted: boolean;
  restTimerSec: number | null;
}

export interface ExerciseSession {
  exerciseId: number;
  exerciseName: string;
  sortOrder: number;
  sets: SetData[];
}

interface WorkoutState {
  templateId: number | null;
  exercises: ExerciseSession[];
  startTime: string | null;
  restTimers: Record<number, boolean>;
  addExercise: (exerciseId: number, exerciseName: string) => void;
  removeExercise: (index: number) => void;
  updateSet: (exerciseIndex: number, setIndex: number, data: Partial<SetData>) => void;
  addSet: (exerciseIndex: number) => void;
  toggleSetCompleted: (exerciseIndex: number, setIndex: number) => void;
  startWorkout: (templateId?: number | null) => void;
  resetWorkout: () => void;
  startRestTimer: (exerciseIndex: number) => void;
  stopRestTimer: (exerciseIndex: number) => void;
}

const defaultSets = (count: number): SetData[] =>
  Array.from({ length: count }, () => ({
    weightKg: null,
    reps: null,
    rpe: null,
    isCompleted: false,
    restTimerSec: 90,
  }));

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set) => ({
      templateId: null,
      exercises: [],
      startTime: null,
      restTimers: {},

      addExercise: (exerciseId, exerciseName) =>
        set((state) => ({
          exercises: [
            ...state.exercises,
            {
              exerciseId,
              exerciseName,
              sortOrder: state.exercises.length,
              sets: defaultSets(3),
            },
          ],
        })),

      removeExercise: (index) =>
        set((state) => ({
          exercises: state.exercises.filter((_, i) => i !== index),
        })),

      updateSet: (exerciseIndex, setIndex, data) =>
        set((state) => {
          const exercises = [...state.exercises];
          const exercise = exercises[exerciseIndex];
          if (!exercise) return state;
          const sets = [...exercise.sets];
          sets[setIndex] = { ...sets[setIndex]!, ...data };
          exercises[exerciseIndex] = { ...exercise, sets };
          return { exercises };
        }),

      addSet: (exerciseIndex) =>
        set((state) => {
          const exercises = [...state.exercises];
          const exercise = exercises[exerciseIndex];
          if (!exercise) return state;
          return {
            exercises: exercises.map((ex, i) =>
              i === exerciseIndex
                ? {
                    ...ex,
                    sets: [
                      ...ex.sets,
                      {
                        weightKg: null,
                        reps: null,
                        rpe: null,
                        isCompleted: false,
                        restTimerSec: 90,
                      },
                    ],
                  }
                : ex,
            ),
          };
        }),

      toggleSetCompleted: (exerciseIndex, setIndex) =>
        set((state) => {
          const exercises = [...state.exercises];
          const exercise = exercises[exerciseIndex];
          if (!exercise) return state;
          const sets = [...exercise.sets];
          const setData = sets[setIndex];
          if (!setData) return state;
          sets[setIndex] = { ...setData, isCompleted: !setData.isCompleted };
          exercises[exerciseIndex] = { ...exercise, sets };
          return { exercises };
        }),

      startWorkout: (templateId = null) =>
        set({ templateId, exercises: [], startTime: new Date().toISOString(), restTimers: {} }),

      resetWorkout: () =>
        set({
          templateId: null,
          exercises: [],
          startTime: null,
          restTimers: {},
        }),

      startRestTimer: (exerciseIndex) =>
        set((state) => ({
          restTimers: { ...state.restTimers, [exerciseIndex]: true },
        })),

      stopRestTimer: (exerciseIndex) =>
        set((state) => ({
          restTimers: { ...state.restTimers, [exerciseIndex]: false },
        })),
    }),
    {
      name: 'workout-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        templateId: state.templateId,
        exercises: state.exercises,
        startTime: state.startTime,
      }),
    },
  ),
);
