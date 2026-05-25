import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { RecoveryScore } from '@/src/types';

function getToday(): string {
  return new Date().toISOString().split('T')[0]!;
}

export function useReadinessScore() {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery<RecoveryScore | null>({
    queryKey: ['readiness', 'today', userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data } = await supabase
        .from('recovery_scores')
        .select('*')
        .eq('user_id', userId)
        .eq('score_date', getToday())
        .maybeSingle();
      return data ?? null;
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}
