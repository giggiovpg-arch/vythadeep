import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { RecoveryScore } from '@/src/types';

export function useReadinessHistory() {
  const userId = useAuthStore((s) => s.user?.id);
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  return useQuery<RecoveryScore[]>({
    queryKey: ['recovery', 'history', '30d', userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data } = await supabase
        .from('recovery_scores')
        .select('*')
        .eq('user_id', userId)
        .gte('score_date', thirtyDaysAgo.toISOString().split('T')[0]!)
        .order('score_date', { ascending: false });

      return (data ?? []) as RecoveryScore[];
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}
