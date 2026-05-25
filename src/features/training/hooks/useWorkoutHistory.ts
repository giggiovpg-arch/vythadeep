import { useInfiniteQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { Workout } from '@/src/types';

export function useWorkoutHistory() {
  const userId = useAuthStore((s) => s.user?.id);
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  return useInfiniteQuery<Workout[]>({
    queryKey: ['workouts', 'history', userId],
    queryFn: async ({ pageParam = 0 }) => {
      if (!userId) return [];
      const { data } = await supabase
        .from('workouts')
        .select('*')
        .eq('user_id', userId)
        .gte('workout_date', ninetyDaysAgo.toISOString().split('T')[0]!)
        .order('workout_date', { ascending: false })
        .range(
          (pageParam as number) * 20,
          (pageParam as number) * 20 + 19,
        );
      return (data ?? []) as Workout[];
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < 20) return undefined;
      return allPages.length;
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}
