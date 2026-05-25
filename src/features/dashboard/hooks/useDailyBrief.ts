import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { AiInsight } from '@/src/types';

function getToday(): string {
  return new Date().toISOString().split('T')[0]!;
}

export function useDailyBrief() {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery<AiInsight | null>({
    queryKey: ['insight', 'daily_brief', getToday(), userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data } = await supabase
        .from('ai_insights')
        .select('*')
        .eq('user_id', userId)
        .eq('kind', 'daily_brief')
        .eq('for_date', getToday())
        .maybeSingle();
      return data ?? null;
    },
    staleTime: 30 * 60 * 1000,
    enabled: !!userId,
  });
}
