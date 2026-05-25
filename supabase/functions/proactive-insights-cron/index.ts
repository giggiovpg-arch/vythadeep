import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const MAX_USERS_PER_RUN = 30;

interface TriggerResult {
  triggered: boolean;
  title: string;
  body: string;
  deepLink: string;
  cooldownHours: number;
}

type TriggerFn = (
  userId: string,
  supabase: ReturnType<typeof createClient>,
) => Promise<TriggerResult>;

async function checkHrvDrop(
  userId: string,
  supabase: ReturnType<typeof createClient>,
): Promise<TriggerResult> {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    .toISOString().split('T')[0]!;

  const { data } = await supabase
    .from('biometric_readings')
    .select('hrv_ms, recorded_at')
    .eq('user_id', userId)
    .gte('recorded_at', thirtyDaysAgo)
    .order('recorded_at', { ascending: false });

  if (!data || data.length < 7) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 6 };
  }

  const latest = data[0]!;
  const baseline =
    data.slice(0, 30).reduce((sum: number, r: any) => sum + (r.hrv_ms ?? 0), 0) /
    data.slice(0, 30).filter((r: any) => r.hrv_ms).length;

  if (!latest.hrv_ms || !baseline || baseline === 0) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 6 };
  }

  const dropPct = ((baseline - latest.hrv_ms) / baseline) * 100;
  if (dropPct < 15) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 6 };
  }

  return {
    triggered: true,
    title: 'Queda na sua VFC detectada',
    body: `Sua VFC caiu ${Math.round(dropPct)}% em relação ao seu basal. Verifique sua recuperação.`,
    deepLink: 'vythalab://recovery?focus=hrv',
    cooldownHours: 6,
  };
}

async function checkOvertrainingRisk(
  userId: string,
  supabase: ReturnType<typeof createClient>,
): Promise<TriggerResult> {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    .toISOString().split('T')[0]!;

  const { data: recovery } = await supabase
    .from('recovery_scores')
    .select('readiness_score, score_date, anomaly_detected')
    .eq('user_id', userId)
    .gte('score_date', sevenDaysAgo)
    .order('score_date', { ascending: false });

  if (!recovery || recovery.length < 3) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 6 };
  }

  const lowReadinessDays = recovery.filter(
    (r: any) => r.readiness_score < 40 || r.anomaly_detected,
  ).length;

  if (lowReadinessDays < 3) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 6 };
  }

  return {
    triggered: true,
    title: 'Risco de overtraining detectado',
    body: 'Sua prontidão está baixa há 3+ dias. Considere reduzir a carga de treino.',
    deepLink: 'vythalab://recovery?focus=overtraining',
    cooldownHours: 6,
  };
}

async function checkAccumulatedFatigue(
  userId: string,
  supabase: ReturnType<typeof createClient>,
): Promise<TriggerResult> {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    .toISOString().split('T')[0]!;

  const { data: strain } = await supabase
    .from('strain_sessions')
    .select('total_strain, session_date')
    .eq('user_id', userId)
    .gte('session_date', sevenDaysAgo)
    .order('session_date', { ascending: false });

  if (!strain || strain.length < 2) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 12 };
  }

  const avgStrain =
    strain.reduce((sum: number, s: any) => sum + (s.total_strain ?? 0), 0) / strain.length;

  if (avgStrain < 60) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 12 };
  }

  const { data: recovery } = await supabase
    .from('recovery_scores')
    .select('readiness_score, score_date')
    .eq('user_id', userId)
    .gte('score_date', sevenDaysAgo)
    .order('score_date', { ascending: false });

  const readinessDeclining =
    recovery && recovery.length >= 3
      ? (recovery[0]!.readiness_score as number) < (recovery[2]!.readiness_score as number)
      : false;

  if (!readinessDeclining) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 12 };
  }

  return {
    triggered: true,
    title: 'Fadiga acumulada',
    body: 'Seu strain está elevado e sua prontidão está caindo. Priorize recuperação.',
    deepLink: 'vythalab://recovery?focus=fatigue',
    cooldownHours: 12,
  };
}

async function checkPeakReadiness(
  userId: string,
  supabase: ReturnType<typeof createClient>,
): Promise<TriggerResult> {
  const today = new Date().toISOString().split('T')[0]!;

  const { data: todayScore } = await supabase
    .from('recovery_scores')
    .select('readiness_score')
    .eq('user_id', userId)
    .eq('score_date', today)
    .maybeSingle();

  if (!todayScore || (todayScore.readiness_score as number) < 85) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 24 };
  }

  return {
    triggered: true,
    title: 'Pico de prontidão hoje!',
    body: `Sua prontidão está em ${Math.round(todayScore.readiness_score as number)} — dia excelente para um treino intenso!`,
    deepLink: 'vythalab://home',
    cooldownHours: 24,
  };
}

async function checkSleepDeficit(
  userId: string,
  supabase: ReturnType<typeof createClient>,
): Promise<TriggerResult> {
  const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    .toISOString().split('T')[0]!;

  const { data: sleep } = await supabase
    .from('sleep_sessions')
    .select('duration_min, sleep_date')
    .eq('user_id', userId)
    .gte('sleep_date', threeDaysAgo)
    .order('sleep_date', { ascending: false });

  if (!sleep || sleep.length < 2) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 24 };
  }

  const totalMin = sleep.reduce((sum: number, s: any) => sum + (s.duration_min ?? 0), 0);

  if (totalMin >= 21 * 60) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 24 };
  }

  const avgHours = (totalMin / sleep.length / 60).toFixed(1);
  return {
    triggered: true,
    title: 'Déficit de sono',
    body: `Você dormiu em média ${avgHours}h nos últimos dias. Priorize o sono para otimizar sua recuperação.`,
    deepLink: 'vythalab://recovery?focus=sleep',
    cooldownHours: 24,
  };
}

async function checkDeloadRecommended(
  userId: string,
  supabase: ReturnType<typeof createClient>,
): Promise<TriggerResult> {
  const fortyTwoDaysAgo = new Date(Date.now() - 42 * 24 * 60 * 60 * 1000)
    .toISOString().split('T')[0]!;

  const { data: workouts } = await supabase
    .from('workouts')
    .select('workout_date, total_volume_kg')
    .eq('user_id', userId)
    .gte('workout_date', fortyTwoDaysAgo)
    .order('workout_date', { ascending: false });

  if (!workouts || workouts.length < 12) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 48 };
  }

  const weeklyVolumes: number[] = [];
  let weekTotal = 0;
  let currentWeek = '';

  workouts.forEach((w: any) => {
    const weekKey = `${new Date(w.workout_date).getFullYear()}-W${Math.ceil(
      new Date(w.workout_date).getDate() / 7,
    )}`;
    if (weekKey !== currentWeek) {
      if (currentWeek && weekTotal > 0) weeklyVolumes.push(weekTotal);
      currentWeek = weekKey;
      weekTotal = 0;
    }
    weekTotal += w.total_volume_kg ?? 0;
  });
  if (weekTotal > 0) weeklyVolumes.push(weekTotal);

  if (weeklyVolumes.length < 4) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 48 };
  }

  const recentVolumes = weeklyVolumes.slice(-3);
  const avgVolume = recentVolumes.reduce((a, b) => a + b, 0) / recentVolumes.length;

  let hasDeload = false;
  for (let i = weeklyVolumes.length - 1; i >= 0; i--) {
    const vol = weeklyVolumes[i]!;
    if (vol < avgVolume * 0.5) {
      hasDeload = true;
      break;
    }
  }

  if (hasDeload) {
    return { triggered: false, title: '', body: '', deepLink: '', cooldownHours: 48 };
  }

  return {
    triggered: true,
    title: 'Hora de um deload?',
    body: 'Você está treinando consistentemente há 6+ semanas sem redução de carga. Considere uma semana de recuperação ativa.',
    deepLink: 'vythalab://digital-twin',
    cooldownHours: 48,
  };
}

async function wasRecentlySent(
  supabase: ReturnType<typeof createClient>,
  userId: string,
  triggerType: string,
  cooldownHours: number,
): Promise<boolean> {
  const cutoff = new Date(Date.now() - cooldownHours * 60 * 60 * 1000).toISOString();
  const { data } = await supabase
    .from('notifications_log')
    .select('id')
    .eq('user_id', userId)
    .eq('trigger_type', triggerType)
    .gte('sent_at', cutoff)
    .limit(1);

  return (data?.length ?? 0) > 0;
}

async function sendPushNotification(
  supabase: ReturnType<typeof createClient>,
  userId: string,
  trigger: TriggerResult,
  triggerType: string,
) {
  const { data: tokens } = await supabase
    .from('device_tokens')
    .select('token')
    .eq('user_id', userId)
    .eq('is_active', true);

  if (!tokens || tokens.length === 0) return;

  for (const { token } of tokens) {
    try {
      await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: token,
          title: trigger.title,
          body: trigger.body,
          data: { deepLink: trigger.deepLink },
        }),
      });
    } catch (err) {
      console.error(`Failed to send push to ${userId}:`, err);
    }
  }

  await supabase.from('notifications_log').insert({
    user_id: userId,
    trigger_type: triggerType,
    title: trigger.title,
    body: trigger.body,
    deep_link: trigger.deepLink,
    cooldown_hours: trigger.cooldownHours,
  });
}

Deno.serve(async (req) => {
  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data: activeUsers } = await supabase
      .from('profiles')
      .select('id')
      .limit(MAX_USERS_PER_RUN);

    if (!activeUsers) {
      return new Response(JSON.stringify({ message: 'No active users found' }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const triggers: { name: string; fn: TriggerFn }[] = [
      { name: 'hrv_drop', fn: checkHrvDrop },
      { name: 'overtraining_risk', fn: checkOvertrainingRisk },
      { name: 'fatigue_accumulated', fn: checkAccumulatedFatigue },
      { name: 'readiness_peak', fn: checkPeakReadiness },
      { name: 'sleep_deficit', fn: checkSleepDeficit },
      { name: 'deload_recommended', fn: checkDeloadRecommended },
    ];

    const results: {
      user_id: string;
      notifications: { trigger: string; sent: boolean }[];
    }[] = [];

    for (const user of activeUsers) {
      const userNotifications: { trigger: string; sent: boolean }[] = [];

      for (const { name, fn } of triggers) {
        const trigger = await fn(user.id, supabase);
        if (!trigger.triggered) continue;

        const alreadySent = await wasRecentlySent(
          supabase,
          user.id,
          name,
          trigger.cooldownHours,
        );
        if (alreadySent) {
          userNotifications.push({ trigger: name, sent: false });
          continue;
        }

        await sendPushNotification(supabase, user.id, trigger, name);
        userNotifications.push({ trigger: name, sent: true });
      }

      if (userNotifications.length > 0) {
        results.push({ user_id: user.id, notifications: userNotifications });
      }
    }

    return new Response(
      JSON.stringify({
        processed: activeUsers.length,
        notified: results.length,
        results,
        timestamp: new Date().toISOString(),
      }),
      { headers: { 'Content-Type': 'application/json' } },
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('proactive-insights-cron error:', message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
