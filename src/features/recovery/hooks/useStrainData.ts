import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';

interface StrainSummary {
  cardiovascular: number;
  muscular: number;
}

function getStrainLabel(score: number): string {
  if (score >= 80) return 'Muito Alto';
  if (score >= 60) return 'Alto';
  if (score >= 30) return 'Moderado';
  return 'Baixo';
}

export function useStrainData() {
  const userId = useAuthStore((s) => s.user?.id);
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  return useQuery<StrainSummary>({
    queryKey: ['strain', 'summary', '7d', userId],
    queryFn: async () => {
      if (!userId) return { cardiovascular: 0, muscular: 0 };

      const { data: strainData } = await supabase
        .from('strain_sessions')
        .select('cardiovascular_strain, muscular_strain')
        .eq('user_id', userId)
        .gte('session_date', sevenDaysAgo.toISOString().split('T')[0]!);

      if (strainData && strainData.length > 0) {
        const avgCardio =
          strainData.reduce((sum, s) => sum + (s.cardiovascular_strain ?? 0), 0) /
          strainData.length;
        const avgMuscular =
          strainData.reduce((sum, s) => sum + (s.muscular_strain ?? 0), 0) /
          strainData.length;
        return {
          cardiovascular: Math.round(avgCardio),
          muscular: Math.round(avgMuscular),
        };
      }

      const { data: workouts } = await supabase
        .from('workouts')
        .select('total_volume_kg, duration_min')
        .eq('user_id', userId)
        .gte('workout_date', sevenDaysAgo.toISOString().split('T')[0]!);

      const { data: runs } = await supabase
        .from('runs')
        .select('distance_m, duration_sec')
        .eq('user_id', userId)
        .gte('run_date', sevenDaysAgo.toISOString().split('T')[0]!);

      let muscular = 0;
      if (workouts && workouts.length > 0) {
        const totalVolume = workouts.reduce(
          (sum, w) => sum + (w.total_volume_kg ?? 0),
          0,
        );
        muscular = Math.min(100, Math.round((totalVolume / 7 / 1000) * 100));
      }

      let cardiovascular = 0;
      if (runs && runs.length > 0) {
        const totalDistance = runs.reduce((sum, r) => sum + (r.distance_m ?? 0), 0);
        cardiovascular = Math.min(100, Math.round((totalDistance / 7 / 1000) * 100));
      }

      return { cardiovascular, muscular };
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
    select: (data) => ({
      ...data,
    }),
  });
}

export { getStrainLabel };
