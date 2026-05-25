import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { SleepSession } from '@/src/types';

export function useLatestSleep() {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery<SleepSession | null>({
    queryKey: ['sleep', 'latest', userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data } = await supabase
        .from('sleep_sessions')
        .select('*')
        .eq('user_id', userId)
        .order('sleep_date', { ascending: false })
        .limit(1)
        .maybeSingle();
      return data ?? null;
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}
