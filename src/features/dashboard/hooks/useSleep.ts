import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { SleepSession } from '@/src/types';

function getToday(): string {
  return new Date().toISOString().split('T')[0]!;
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0]!;
}

function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h}h ${m}min`;
}

export function useSleep() {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery<{
    today: SleepSession | null;
    yesterday: SleepSession | null;
  }>({
    queryKey: ['sleep', 'vitals', userId],
    queryFn: async () => {
      if (!userId) return { today: null, yesterday: null };
      const [todayRes, yesterdayRes] = await Promise.all([
        supabase
          .from('sleep_sessions')
          .select('*')
          .eq('user_id', userId)
          .eq('sleep_date', getToday())
          .maybeSingle(),
        supabase
          .from('sleep_sessions')
          .select('*')
          .eq('user_id', userId)
          .eq('sleep_date', getYesterday())
          .maybeSingle(),
      ]);
      return {
        today: todayRes.data ?? null,
        yesterday: yesterdayRes.data ?? null,
      };
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
    select: (data) => ({
      today: data.today
        ? { ...data.today, displayDuration: formatDuration(data.today.duration_min) }
        : null,
      yesterday: data.yesterday
        ? { ...data.yesterday, displayDuration: formatDuration(data.yesterday.duration_min) }
        : null,
    }),
  });
}
