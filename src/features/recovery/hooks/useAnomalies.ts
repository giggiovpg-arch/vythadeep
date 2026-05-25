import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { RecoveryScore } from '@/src/types';

export function useAnomalies() {
  const userId = useAuthStore((s) => s.user?.id);
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  return useQuery<RecoveryScore[]>({
    queryKey: ['recovery', 'anomalies', userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data } = await supabase
        .from('recovery_scores')
        .select('*')
        .eq('user_id', userId)
        .gte('score_date', sevenDaysAgo.toISOString().split('T')[0]!)
        .eq('anomaly_detected', true)
        .order('score_date', { ascending: false });

      return (data ?? []) as RecoveryScore[];
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}
