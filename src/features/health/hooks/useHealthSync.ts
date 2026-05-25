import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import { useHealthStore } from '@/src/stores/health.store';
import {
  initializeHealthConnect,
  requestHealthPermissions,
  readHrv,
  readRestingHeartRate,
  readSleepSessions,
} from '@/src/features/health/healthConnect';
import {
  transformHrv,
  transformRestingHr,
  transformSleep,
} from '@/src/features/health/dataTransformer';

type SyncStep = 'idle' | 'permissions' | 'hrv' | 'rhr' | 'sleep' | 'saving';

export function useHealthSync() {
  const userId = useAuthStore((s) => s.user?.id);
  const { isSyncing, setSyncing, lastSync, setLastSync } = useHealthStore();
  const [syncProgress, setSyncProgress] = useState<SyncStep>('idle');
  const [syncError, setSyncError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const syncNow = useCallback(async () => {
    if (!userId) return;

    setSyncing(true);
    setSyncError(null);

    try {
      setSyncProgress('permissions');
      const initialized = await initializeHealthConnect();
      if (!initialized) throw new Error('Health Connect não disponível');
      const permitted = await requestHealthPermissions();

      const endDate = new Date().toISOString();
      const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

      setSyncProgress('hrv');
      const hrvRecords = await readHrv(startDate, endDate);
      const hrvTransformed = transformHrv(hrvRecords as unknown as Record<string, unknown>[]);

      setSyncProgress('rhr');
      const rhrRecords = await readRestingHeartRate(startDate, endDate);
      const rhrTransformed = transformRestingHr(rhrRecords as unknown as Record<string, unknown>[]);

      setSyncProgress('sleep');
      const sleepRecords = await readSleepSessions(startDate, endDate);
      const sleepTransformed = transformSleep(sleepRecords as unknown as Record<string, unknown>[]);

      setSyncProgress('saving');

      const biometricsMap = new Map<string, { hrv_ms?: number; resting_hr_bpm?: number }>();
      hrvTransformed.forEach((r) => {
        if (!biometricsMap.has(r.recorded_at)) {
          biometricsMap.set(r.recorded_at, {});
        }
        biometricsMap.get(r.recorded_at)!.hrv_ms = r.hrv_ms;
      });
      rhrTransformed.forEach((r) => {
        if (!biometricsMap.has(r.recorded_at)) {
          biometricsMap.set(r.recorded_at, {});
        }
        biometricsMap.get(r.recorded_at)!.resting_hr_bpm = r.resting_hr_bpm;
      });

      for (const [date, values] of biometricsMap) {
        await supabase.from('biometric_readings').upsert(
          {
            user_id: userId,
            recorded_at: date,
            hrv_ms: values.hrv_ms ?? null,
            resting_hr_bpm: values.resting_hr_bpm ?? null,
            source: 'health_connect',
          },
          { onConflict: 'user_id,recorded_at', ignoreDuplicates: false },
        );
      }

      for (const s of sleepTransformed) {
        await supabase.from('sleep_sessions').upsert(
          {
            user_id: userId,
            sleep_date: s.sleep_date,
            duration_min: s.duration_min,
            deep_sleep_min: s.deep_sleep_min,
            rem_sleep_min: s.rem_sleep_min,
            light_sleep_min: s.light_sleep_min,
            awake_min: s.awake_min,
            sleep_score: s.sleep_score,
            source: 'health_connect',
          },
          { onConflict: 'user_id,sleep_date', ignoreDuplicates: false },
        );
      }

      setLastSync(new Date().toISOString());

      queryClient.invalidateQueries({ queryKey: ['biometrics'] });
      queryClient.invalidateQueries({ queryKey: ['sleep'] });
      queryClient.invalidateQueries({ queryKey: ['recovery'] });
      queryClient.invalidateQueries({ queryKey: ['readiness'] });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao sincronizar';
      setSyncError(message);
    } finally {
      setSyncing(false);
      setSyncProgress('idle');
    }
  }, [userId, queryClient, setSyncing, setLastSync]);

  return {
    isSyncing,
    syncNow,
    lastSync,
    syncProgress,
    syncError,
    clearError: () => setSyncError(null),
  };
}
