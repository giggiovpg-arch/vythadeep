import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { AiInsight, InsightKind } from '@/src/types';

function getToday(): string {
  return new Date().toISOString().split('T')[0]!;
}

export function useInsight(kind: InsightKind, date?: string) {
  const userId = useAuthStore((s) => s.user?.id);
  const forDate = date ?? getToday();

  return useQuery<AiInsight | null>({
    queryKey: ['insight', kind, forDate, userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data } = await supabase
        .from('ai_insights')
        .select('*')
        .eq('user_id', userId)
        .eq('kind', kind)
        .eq('for_date', forDate)
        .maybeSingle();
      return data ?? null;
    },
    staleTime: Infinity,
    enabled: !!userId,
  });
}
