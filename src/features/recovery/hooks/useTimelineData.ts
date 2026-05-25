import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import { colors } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  icon: string;
  type: 'effort' | 'recovery' | 'sleep' | 'metric';
  color: string;
  connection?: string;
}

function formatWeekday(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).replace('.', '');
}

export function useTimelineData() {
  const userId = useAuthStore((s) => s.user?.id);
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const startDate = sevenDaysAgo.toISOString().split('T')[0]!;

  return useQuery<TimelineEvent[]>({
    queryKey: ['timeline', '7d', userId],
    queryFn: async () => {
      if (!userId) return [];

      const [workoutsRes, runsRes, sleepRes, recoveryRes, bioRes] = await Promise.all([
        supabase.from('workouts').select('*').eq('user_id', userId)
          .gte('workout_date', startDate).order('workout_date', { ascending: true }),
        supabase.from('runs').select('*').eq('user_id', userId)
          .gte('run_date', startDate).order('run_date', { ascending: true }),
        supabase.from('sleep_sessions').select('*').eq('user_id', userId)
          .gte('sleep_date', startDate).order('sleep_date', { ascending: true }),
        supabase.from('recovery_scores').select('*').eq('user_id', userId)
          .gte('score_date', startDate).order('score_date', { ascending: true }),
        supabase.from('biometric_readings').select('*').eq('user_id', userId)
          .gte('recorded_at', startDate).order('recorded_at', { ascending: true }),
      ]);

      const events: TimelineEvent[] = [];

      (workoutsRes.data ?? []).forEach((w) => {
        const h = w.duration_min ? Math.floor(w.duration_min / 60) : 0;
        const m = w.duration_min ? w.duration_min % 60 : 0;
        events.push({
          id: `workout-${w.id}`,
          date: formatWeekday(w.workout_date),
          title: w.template_id ? `Treino (ficha)` : `Treino Livre`,
          description: `Volume: ${w.total_volume_kg ? Math.round(w.total_volume_kg) + ' kg' : 'N/A'} — ${h > 0 ? h + 'h ' : ''}${m}min`,
          icon: '🏋️',
          type: 'effort',
          color: colors.violet,
        });
      });

      (runsRes.data ?? []).forEach((r) => {
        events.push({
          id: `run-${r.id}`,
          date: formatWeekday(r.run_date),
          title: `Corrida — ${r.distance_m ? (r.distance_m / 1000).toFixed(1) + ' km' : '?'}`,
          description: `Ritmo médio ${r.avg_pace_sec_per_km ? Math.floor(r.avg_pace_sec_per_km / 60) + "'" + Math.round(r.avg_pace_sec_per_km % 60) + '"' : 'N/A'}/km — ${r.duration_sec ? Math.floor(r.duration_sec / 60) + 'min' : '?'}`,
          icon: '🏃',
          type: 'effort',
          color: colors.cyan,
        });
      });

      (sleepRes.data ?? []).forEach((s) => {
        const h = Math.floor(s.duration_min / 60);
        const m = s.duration_min % 60;
        events.push({
          id: `sleep-${s.id}`,
          date: formatWeekday(s.sleep_date),
          title: `Sono — ${h}h ${m}min`,
          description: `Score ${s.sleep_score ?? 'N/A'} — ${s.deep_sleep_min ? 'Profundo: ' + s.deep_sleep_min + 'min' : 'Sem detalhes'}`,
          icon: '😴',
          type: 'sleep',
          color: colors.magenta,
        });
      });

      (recoveryRes.data ?? []).forEach((r) => {
        events.push({
          id: `recovery-${r.id}`,
          date: formatWeekday(r.score_date),
          title: `Prontidão — ${Math.round(r.readiness_score)}`,
          description: `${r.recovery_band === 'above' ? 'Acima' : r.recovery_band === 'below' ? 'Abaixo' : 'Dentro'} do basal — ${r.anomaly_detected ? 'Anomalia detectada' : 'Sem anomalias'}`,
          icon: '💚',
          type: 'recovery',
          color: r.readiness_score >= 70 ? colors.ready : r.readiness_score >= 40 ? colors.caution : colors.strain,
        });
      });

      (bioRes.data ?? []).forEach((b) => {
        if (b.hrv_ms || b.resting_hr_bpm) {
          events.push({
            id: `biometric-${b.id}`,
            date: formatWeekday(b.recorded_at),
            title: `VFC: ${b.hrv_ms ? Math.round(b.hrv_ms) + 'ms' : '--'} — FCR: ${b.resting_hr_bpm ? Math.round(b.resting_hr_bpm) + 'bpm' : '--'}`,
            description: `Fonte: ${b.source}`,
            icon: '💓',
            type: 'metric',
            color: colors.cyan,
          });
        }
      });

      events.sort((a, b) => {
        const dateA = a.date.split(',')[0] ?? '';
        const dateB = b.date.split(',')[0] ?? '';
        return dateA.localeCompare(dateB);
      });

      const eventsWithConnections: TimelineEvent[] = [];
      for (let i = 0; i < events.length; i++) {
        eventsWithConnections.push(events[i]!);
        const current = events[i]!;
        const next = events[i + 1];
        if (!next) break;

        if (current.type === 'effort' && next.type === 'metric') {
          eventsWithConnections.push({
            id: `connection-${current.id}`,
            date: '',
            title: '',
            description: `${current.icon} → ${next.icon}`,
            icon: '↕',
            type: 'metric',
            color: colors.textMuted,
            connection: 'Esforço detectado. Verifique o impacto nas métricas de recuperação.',
          });
        } else if (current.type === 'sleep' && current.title.includes('8h') && next.type === 'metric') {
          eventsWithConnections.push({
            id: `connection-${current.id}`,
            date: '',
            title: '',
            description: '',
            icon: '✨',
            type: 'recovery',
            color: colors.ready,
            connection: 'Sono reparador — recuperação otimizada e métricas normalizadas.',
          });
        } else if (current.type === 'sleep' && (current.title.includes('6h') || current.title.includes('5h')) && next.type === 'metric') {
          eventsWithConnections.push({
            id: `connection-${current.id}`,
            date: '',
            title: '',
            description: '',
            icon: '⚠️',
            type: 'recovery',
            color: colors.caution,
            connection: 'Sono reduzido pode impactar negativamente as métricas de recuperação.',
          });
        }
      }

      return eventsWithConnections;
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!userId,
  });
}
