export interface MockHealthData {
  hrv_ms: number;
  resting_hr_bpm: number;
  sleep_duration_min: number;
  deep_sleep_min: number;
  rem_sleep_min: number;
  light_sleep_min: number;
  awake_min: number;
  sleep_score: number;
  active_kcals: number;
  recorded_at: string;
}

export function generateMockHealthData(days = 30): MockHealthData[] {
  const data: MockHealthData[] = [];
  const baseHrv = 55;
  const baseRhr = 58;

  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0]!;
    const weekday = date.getDay();

    const hrvVariation = (Math.sin(i * 0.5) * 8 + (Math.random() - 0.5) * 4);
    const hrv = Math.round(Math.max(20, Math.min(120, baseHrv + hrvVariation)));

    const rhrVariation = (Math.sin(i * 0.3) * 3 + (Math.random() - 0.5) * 2);
    const rhr = Math.round(Math.max(35, Math.min(90, baseRhr + rhrVariation)));

    const sleepBase = weekday === 0 || weekday === 6 ? 500 : 420;
    const sleepVariation = (Math.sin(i * 0.4) * 30 + (Math.random() - 0.5) * 20);
    const sleepMin = Math.round(Math.max(180, Math.min(600, sleepBase + sleepVariation)));

    const deepRatio = 0.18 + (Math.random() - 0.5) * 0.06;
    const remRatio = 0.22 + (Math.random() - 0.5) * 0.05;
    const awakeRatio = 0.05 + Math.random() * 0.05;
    const lightRatio = 1 - deepRatio - remRatio - awakeRatio;

    data.push({
      hrv_ms: hrv,
      resting_hr_bpm: rhr,
      sleep_duration_min: sleepMin,
      deep_sleep_min: Math.round(sleepMin * deepRatio),
      rem_sleep_min: Math.round(sleepMin * remRatio),
      light_sleep_min: Math.round(sleepMin * lightRatio),
      awake_min: Math.round(sleepMin * awakeRatio),
      sleep_score: Math.round(60 + (sleepMin - 360) * 0.08 + Math.random() * 10),
      active_kcals: Math.round(250 + Math.random() * 200),
      recorded_at: dateStr,
    });
  }

  return data;
}
