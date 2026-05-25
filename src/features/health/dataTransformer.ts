export interface HrvRecord {
  hrv_ms: number;
  recorded_at: string;
}

export interface RestingHrRecord {
  resting_hr_bpm: number;
  recorded_at: string;
}

export interface SleepRecord {
  sleep_date: string;
  duration_min: number;
  deep_sleep_min: number | null;
  rem_sleep_min: number | null;
  light_sleep_min: number | null;
  awake_min: number | null;
  sleep_score: number | null;
}

export function transformHrv(records: Record<string, unknown>[]): HrvRecord[] {
  return records
    .map((r) => {
      const samples = r.samples as Array<{ beatsPerMinute?: number }> | undefined;
      const startTime = r.startTime as string;
      const endTime = r.endTime as string;
      if (!samples || samples.length === 0) return null;

      const avgHrv =
        samples.reduce((sum: number, s) => sum + (s.beatsPerMinute ?? 0), 0) /
        samples.length;

      return {
        hrv_ms: Math.round(avgHrv),
        recorded_at: (startTime || endTime).split('T')[0]!,
      };
    })
    .filter(Boolean) as HrvRecord[];
}

export function transformRestingHr(records: Record<string, unknown>[]): RestingHrRecord[] {
  return records
    .map((r) => {
      const samples = r.samples as Array<{ beatsPerMinute?: number }> | undefined;
      const startTime = r.startTime as string;
      const endTime = r.endTime as string;
      if (!samples || samples.length === 0) return null;

      const avgHr =
        samples.reduce((sum: number, s) => sum + (s.beatsPerMinute ?? 0), 0) /
        samples.length;

      return {
        resting_hr_bpm: Math.round(avgHr),
        recorded_at: (startTime || endTime).split('T')[0]!,
      };
    })
    .filter(Boolean) as RestingHrRecord[];
}

export function transformSleep(records: Record<string, unknown>[]): SleepRecord[] {
  return records
    .map((r) => {
      const startTime = r.startTime as string;
      const endTime = r.endTime as string;
      const stages = r.stages as Array<{ stage?: string; startTime?: string; endTime?: string }> | undefined;

      if (!startTime || !endTime) return null;

      const durationMs = new Date(endTime).getTime() - new Date(startTime).getTime();
      const durationMin = Math.round(durationMs / 60000);

      let deep = 0;
      let rem = 0;
      let light = 0;
      let awake = 0;

      if (stages) {
        stages.forEach((s) => {
          if (!s.startTime || !s.endTime) return;
          const stageMs = new Date(s.endTime).getTime() - new Date(s.startTime).getTime();
          const stageMin = Math.round(stageMs / 60000);
          switch (s.stage) {
            case 'deep':
            case 'STAGE_NREM3':
              deep += stageMin;
              break;
            case 'rem':
            case 'STAGE_REM':
              rem += stageMin;
              break;
            case 'light':
            case 'STAGE_NREM1':
            case 'STAGE_NREM2':
              light += stageMin;
              break;
            case 'awake':
            case 'STAGE_AWAKE':
              awake += stageMin;
              break;
          }
        });
      }

      const sleepDate = (endTime || startTime).split('T')[0]!;

      return {
        sleep_date: sleepDate,
        duration_min: durationMin,
        deep_sleep_min: deep > 0 ? deep : null,
        rem_sleep_min: rem > 0 ? rem : null,
        light_sleep_min: light > 0 ? light : null,
        awake_min: awake > 0 ? awake : null,
        sleep_score: null,
      };
    })
    .filter(Boolean) as SleepRecord[];
}

export function aggregateByDate<T extends { recorded_at: string } | { sleep_date: string }>(
  records: T[],
): Map<string, T[]> {
  const map = new Map<string, T[]>();
  records.forEach((r) => {
    const date = 'recorded_at' in r ? r.recorded_at : (r as { sleep_date: string }).sleep_date;
    if (!map.has(date)) map.set(date, []);
    map.get(date)!.push(r);
  });
  return map;
}
