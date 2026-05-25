import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { getCachedInsight, saveInsight } from '../_shared/insight-cache.ts';

const ANTHROPIC_API_KEY = Deno.env.get('ANTHROPIC_API_KEY')!;
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

const SYSTEM_PROMPT = `Você é um coach de fisiologia do exercício especializado, com 15 anos de experiência analisando dados biométricos.
Você fala português brasileiro natural, usa linguagem acessível mas precisa, e trata cada atleta como um indivíduo único.

Sua tarefa é gerar um resumo diário (daily brief) interpretando os dados fisiológicos fornecidos.
Escreva 3-4 parágrafos cobrindo:
1. Estado geral de prontidão e recuperação
2. Métricas cardiovasculares (VFC, FCR)
3. Qualidade do sono e impacto
4. Recomendação prática para o dia

Seja encorajador e científico. Use métricas específicas. Evite jargão excessivo.
Formato: texto corrido em parágrafos, sem bullet points.`;

Deno.serve(async (req) => {
  try {
    const { user_id } = await req.json();

    if (!user_id) {
      return new Response(JSON.stringify({ error: 'user_id é obrigatório' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const today = new Date().toISOString().split('T')[0]!;
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0]!;

    const cached = await getCachedInsight(supabase, user_id, 'daily_brief', today);
    if (cached) {
      return new Response(JSON.stringify({ content: cached, cached: true }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const [profileRes, biometricsRes, sleepRes, recoveryRes, workoutsRes, runsRes] =
      await Promise.all([
        supabase.from('profiles').select('*').eq('id', user_id).single(),
        supabase
          .from('biometric_readings')
          .select('*')
          .eq('user_id', user_id)
          .gte('recorded_at', sevenDaysAgo)
          .order('recorded_at', { ascending: false }),
        supabase
          .from('sleep_sessions')
          .select('*')
          .eq('user_id', user_id)
          .gte('sleep_date', sevenDaysAgo)
          .order('sleep_date', { ascending: false }),
        supabase
          .from('recovery_scores')
          .select('*')
          .eq('user_id', user_id)
          .gte('score_date', sevenDaysAgo)
          .order('score_date', { ascending: false }),
        supabase
          .from('workouts')
          .select('*')
          .eq('user_id', user_id)
          .gte('workout_date', sevenDaysAgo)
          .order('workout_date', { ascending: false }),
        supabase
          .from('runs')
          .select('*')
          .eq('user_id', user_id)
          .gte('run_date', sevenDaysAgo)
          .order('run_date', { ascending: false }),
      ]);

    const profile = profileRes.data;
    const biometrics = biometricsRes.data ?? [];
    const sleep = sleepRes.data ?? [];
    const recovery = recoveryRes.data ?? [];
    const workouts = workoutsRes.data ?? [];
    const runs = runsRes.data ?? [];

    const contextParts: string[] = [];

    if (profile) {
      contextParts.push(
        `Usuário: ${profile.name}, ${profile.sex ?? 'não informado'}, objetivo: ${profile.primary_objective ?? 'não definido'}`,
      );
    }

    if (biometrics.length > 0) {
      contextParts.push('Leituras biométricas (7 dias):');
      biometrics.forEach((b) => {
        contextParts.push(
          `  ${b.recorded_at}: VFC=${b.hrv_ms ?? 'N/A'}ms, FCR=${b.resting_hr_bpm ?? 'N/A'}bpm (fonte: ${b.source})`,
        );
      });
    }

    if (sleep.length > 0) {
      contextParts.push('Sono (7 dias):');
      sleep.forEach((s) => {
        contextParts.push(
          `  ${s.sleep_date}: ${s.duration_min}min, score=${s.sleep_score ?? 'N/A'}, profundo=${s.deep_sleep_min ?? 0}min, REM=${s.rem_sleep_min ?? 0}min, leve=${s.light_sleep_min ?? 0}min, acordado=${s.awake_min ?? 0}min`,
        );
      });
    }

    if (recovery.length > 0) {
      contextParts.push('Recuperação (7 dias):');
      recovery.forEach((r) => {
        contextParts.push(
          `  ${r.score_date}: readiness=${r.readiness_score}, banda=${r.recovery_band ?? 'N/A'}, confiança=${r.confidence ?? 'N/A'}`,
        );
      });
    }

    if (workouts.length > 0) {
      contextParts.push('Treinos (7 dias):');
      workouts.forEach((w) => {
        contextParts.push(
          `  ${w.workout_date}: ${w.duration_min ?? '?'}min, volume=${w.total_volume_kg ?? 'N/A'}kg, ${w.is_completed ? 'concluído' : 'incompleto'}`,
        );
      });
    }

    if (runs.length > 0) {
      contextParts.push('Corridas (7 dias):');
      runs.forEach((r) => {
        contextParts.push(
          `  ${r.run_date}: ${r.distance_m ? (r.distance_m / 1000).toFixed(1) + 'km' : '?'}, ritmo médio=${r.avg_pace_sec_per_km ?? 'N/A'}s/km, ${r.is_completed ? 'concluído' : 'incompleto'}`,
        );
      });
    }

    const userMessage = contextParts.join('\n');

    const response = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMessage }],
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(`Anthropic API error: ${response.status} ${errBody}`);
    }

    const aiResponse = await response.json();
    const content = aiResponse.content?.[0]?.text ?? '';

    await saveInsight(supabase, user_id, 'daily_brief', today, content, {
      biometrics_count: biometrics.length,
      sleep_count: sleep.length,
      recovery_count: recovery.length,
      workouts_count: workouts.length,
      runs_count: runs.length,
    });

    return new Response(JSON.stringify({ content, cached: false }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('daily-brief error:', message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
