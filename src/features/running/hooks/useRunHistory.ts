import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { Run } from '@/src/types';

export function useRunHistory() {
  const userId = useAuthStore((s) => s.user?.id);
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  return useQuery<Run[]>({
    queryKey: ['runs', 'history', userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data } = await supabase
        .from('runs')
        .select('*')
        .eq('user_id', userId)
        .gte('run_date', ninetyDaysAgo.toISOString().split('T')[0]!)
        .order('run_date', { ascending: false })
        .limit(20);
      return (data ?? []) as Run[];
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}
