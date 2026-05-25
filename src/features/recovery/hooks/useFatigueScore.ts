import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';

function getFatigueLevel(score: number): { label: string; color: string } {
  if (score >= 80) return { label: 'Risco de Overtraining', color: '#FF6B8A' };
  if (score >= 60) return { label: 'Fadiga Alta', color: '#FFB84F' };
  if (score >= 30) return { label: 'Fadiga Moderada', color: '#FFB84F' };
  return { label: 'Recuperado', color: '#34D8B4' };
}

export function useFatigueScore() {
  const userId = useAuthStore((s) => s.user?.id);
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  return useQuery<number>({
    queryKey: ['recovery', 'fatigue', '7d', userId],
    queryFn: async () => {
      if (!userId) return 0;

      const [strainRes, bioRes, sleepRes] = await Promise.all([
        supabase
          .from('strain_sessions')
          .select('total_strain')
          .eq('user_id', userId)
          .gte('session_date', sevenDaysAgo.toISOString().split('T')[0]!),
        supabase
          .from('biometric_readings')
          .select('hrv_ms, resting_hr_bpm')
          .eq('user_id', userId)
          .gte('recorded_at', sevenDaysAgo.toISOString().split('T')[0]!)
          .order('recorded_at', { ascending: false }),
        supabase
          .from('sleep_sessions')
          .select('duration_min')
          .eq('user_id', userId)
          .gte('sleep_date', sevenDaysAgo.toISOString().split('T')[0]!),
      ]);

      let fatigue = 0;
      let weightSum = 0;

      if (strainRes.data && strainRes.data.length > 0) {
        const avgStrain =
          strainRes.data.reduce((s, r) => s + (r.total_strain ?? 0), 0) /
          strainRes.data.length;
        fatigue += avgStrain * 0.3;
        weightSum += 0.3;
      }

      if (bioRes.data && bioRes.data.length >= 2) {
        const recent = bioRes.data.slice(0, 3).filter((b) => b.hrv_ms !== null);
        const older = bioRes.data.slice(-3).filter((b) => b.hrv_ms !== null);
        if (recent.length > 0 && older.length > 0) {
          const recentAvg = recent.reduce((s, b) => s + (b.hrv_ms ?? 0), 0) / recent.length;
          const olderAvg = older.reduce((s, b) => s + (b.hrv_ms ?? 0), 0) / older.length;
          if (olderAvg > 0) {
            const hrvDropPct = Math.max(0, ((olderAvg - recentAvg) / olderAvg) * 100);
            fatigue += Math.min(100, hrvDropPct * 4) * 0.25;
          }
        }
        weightSum += 0.25;

        const rhrValues = bioRes.data.filter((b) => b.resting_hr_bpm !== null);
        if (rhrValues.length >= 2) {
          const recentRhr = rhrValues.slice(0, 3);
          const olderRhr = rhrValues.slice(-3);
          const recentAvg =
            recentRhr.reduce((s, b) => s + (b.resting_hr_bpm ?? 0), 0) / recentRhr.length;
          const olderAvg =
            olderRhr.reduce((s, b) => s + (b.resting_hr_bpm ?? 0), 0) / olderRhr.length;
          if (olderAvg > 0 && recentAvg > olderAvg) {
            const rhrRisePct = ((recentAvg - olderAvg) / olderAvg) * 100;
            fatigue += Math.min(100, rhrRisePct * 5) * 0.2;
          }
        }
        weightSum += 0.2;
      }

      if (sleepRes.data && sleepRes.data.length > 0) {
        const avgSleep =
          sleepRes.data.reduce((s, r) => s + (r.duration_min ?? 0), 0) /
          sleepRes.data.length;
        const sleepDeficit = Math.max(0, 420 - avgSleep);
        fatigue += Math.min(100, (sleepDeficit / 420) * 100) * 0.15;
        weightSum += 0.15;
      }

      return weightSum > 0
        ? Math.round(Math.min(100, fatigue / weightSum))
        : 0;
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}

export { getFatigueLevel };
