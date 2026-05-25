import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { lineDataItem } from 'react-native-gifted-charts';

export function useHrvTrend() {
  const userId = useAuthStore((s) => s.user?.id);
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - 14);

  return useQuery<lineDataItem[]>({
    queryKey: ['biometrics', 'hrv', '14d', userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data } = await supabase
        .from('biometric_readings')
        .select('hrv_ms, recorded_at')
        .eq('user_id', userId)
        .gte('recorded_at', startDate.toISOString().split('T')[0]!)
        .lte('recorded_at', endDate.toISOString().split('T')[0]!)
        .order('recorded_at', { ascending: true });

      if (!data) return [];

      return data
        .filter((d) => d.hrv_ms !== null)
        .map((d) => {
          const date = new Date(d.recorded_at);
          return {
            value: Math.round(d.hrv_ms!),
            label: date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''),
            dataPointText: `${Math.round(d.hrv_ms!)}`,
          };
        });
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}
