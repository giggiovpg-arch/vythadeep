import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { BiometricReading } from '@/src/types';

function getToday(): string {
  return new Date().toISOString().split('T')[0]!;
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0]!;
}

export function useBiometrics() {
  const userId = useAuthStore((s) => s.user?.id);

  return useQuery<{
    today: BiometricReading | null;
    yesterday: BiometricReading | null;
  }>({
    queryKey: ['biometrics', 'vitals', userId],
    queryFn: async () => {
      if (!userId) return { today: null, yesterday: null };
      const [todayRes, yesterdayRes] = await Promise.all([
        supabase
          .from('biometric_readings')
          .select('*')
          .eq('user_id', userId)
          .eq('recorded_at', getToday())
          .maybeSingle(),
        supabase
          .from('biometric_readings')
          .select('*')
          .eq('user_id', userId)
          .eq('recorded_at', getYesterday())
          .maybeSingle(),
      ]);
      return {
        today: todayRes.data ?? null,
        yesterday: yesterdayRes.data ?? null,
      };
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}
