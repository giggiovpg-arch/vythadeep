import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import type { InsightKind } from '@/src/types';

function getToday(): string {
  return new Date().toISOString().split('T')[0]!;
}

export function useGenerateInsight() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.user?.id);

  return useMutation({
    mutationFn: async (kind: InsightKind) => {
      if (!userId) throw new Error('Not authenticated');

      const functionName =
        kind === 'daily_brief'
          ? 'daily-brief'
          : kind === 'weekly_narrative'
            ? 'weekly-narrative'
            : 'generate-insight';

      const body: Record<string, unknown> = { user_id: userId, kind };

      if (kind === 'weekly_narrative') {
        const now = new Date();
        const day = now.getDay();
        const monday = new Date(now);
        monday.setDate(now.getDate() - day + 1);
        const weekNum = Math.ceil(monday.getDate() / 7);
        body.week_iso = `${monday.getFullYear()}-W${String(weekNum).padStart(2, '0')}`;
      }

      const { data, error } = await supabase.functions.invoke(functionName, {
        body,
      });

      if (error) throw error;
      return data as { content: string; cached: boolean };
    },
    onSuccess: (_, kind) => {
      const today = getToday();
      queryClient.invalidateQueries({ queryKey: ['insight', kind] });
      if (kind === 'daily_brief') {
        queryClient.invalidateQueries({ queryKey: ['insight', 'daily_brief', today] });
      }
    },
  });
}
