import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { getCachedInsight, saveInsight } from '../_shared/insight-cache.ts';

const ANTHROPIC_API_KEY = Deno.env.get('ANTHROPIC_API_KEY')!;
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

const VALID_KINDS = ['recovery', 'training', 'sleep', 'weekly_review'] as const;
type InsightKind = (typeof VALID_KINDS)[number];

const SYSTEM_PROMPTS: Record<InsightKind, string> = {
  recovery: `Você é um fisiologista do exercício especializado em análise de recuperação.
Analise os dados de VFC (HRV), FCR (RHR) e scores de prontidão fornecidos.
Escreva 2-3 parágrafos em português brasileiro interpretando:
1. Tendência de recuperação nos últimos 14 dias
2. Fatores que podem estar impactando a recuperação
3. Recomendações práticas para otimizar a recuperação
Use métricas específicas. Seja científico mas acessível.`,

  training: `Você é um coach de treinamento esportivo especializado em periodização.
Analise os dados de treinos, volume, intensidade e progressão fornecidos.
Escreva 2-3 parágrafos em português brasileiro interpretando:
1. Análise de volume e intensidade dos treinos recentes
2. Progressão de carga e pontos de estagnação
3. Recomendações para o próximo ciclo de treinamento
Use métricas específicas. Seja encorajador e direto.`,

  sleep: `Você é um especialista em medicina do sono aplicada ao esporte.
Analise os dados de sono, fases e consistência fornecidos.
Escreva 2-3 parágrafos em português brasileiro interpretando:
1. Qualidade e arquitetura do sono (fases profunda, REM, leve)
2. Consistência e padrões de sono
3. Impacto do sono na recuperação e performance
Use métricas específicas. Ofereça recomendações práticas para higiene do sono.`,

  weekly_review: `Você é um coach de fisiologia do exercício fazendo uma revisão semanal.
Analise todos os dados fornecidos (treino, sono, recuperação, métricas).
Escreva 3-4 parágrafos em português brasileiro resumindo:
1. Visão geral da semana (destaques positivos e áreas de atenção)
2. Análise integrada: como treino, sono e recuperação interagiram
3. Recomendações para a próxima semana
Seja motivacional, use dados específicos, celebre conquistas.`,
};

async function fetchKindData(
  supabase: ReturnType<typeof createClient>,
  userId: string,
  kind: InsightKind,
  startDate: string,
) {
  switch (kind) {
    case 'recovery': {
      const [biometrics, recovery] = await Promise.all([
        supabase.from('biometric_readings').select('*').eq('user_id', userId)
          .gte('recorded_at', startDate).order('recorded_at', { ascending: false }),
        supabase.from('recovery_scores').select('*').eq('user_id', userId)
          .gte('score_date', startDate).order('score_date', { ascending: false }),
      ]);
      return { biometrics: biometrics.data ?? [], recovery: recovery.data ?? [] };
    }
    case 'training': {
      const [workouts, strain] = await Promise.all([
        supabase.from('workouts').select('*').eq('user_id', userId)
          .gte('workout_date', startDate).order('workout_date', { ascending: false }),
        supabase.from('strain_sessions').select('*').eq('user_id', userId)
          .gte('session_date', startDate).order('session_date', { ascending: false }),
      ]);
      return { workouts: workouts.data ?? [], strain: strain.data ?? [] };
    }
    case 'sleep': {
      const { data } = await supabase.from('sleep_sessions').select('*')
        .eq('user_id', userId).gte('sleep_date', startDate)
        .order('sleep_date', { ascending: false });
      return { sleep: data ?? [] };
    }
    case 'weekly_review': {
      const [biometrics, sleep, recovery, workouts, runs] = await Promise.all([
        supabase.from('biometric_readings').select('*').eq('user_id', userId)
          .gte('recorded_at', startDate).order('recorded_at', { ascending: false }),
        supabase.from('sleep_sessions').select('*').eq('user_id', userId)
          .gte('sleep_date', startDate).order('sleep_date', { ascending: false }),
        supabase.from('recovery_scores').select('*').eq('user_id', userId)
          .gte('score_date', startDate).order('score_date', { ascending: false }),
        supabase.from('workouts').select('*').eq('user_id', userId)
          .gte('workout_date', startDate).order('workout_date', { ascending: false }),
        supabase.from('runs').select('*').eq('user_id', userId)
          .gte('run_date', startDate).order('run_date', { ascending: false }),
      ]);
      return {
        biometrics: biometrics.data ?? [],
        sleep: sleep.data ?? [],
        recovery: recovery.data ?? [],
        workouts: workouts.data ?? [],
        runs: runs.data ?? [],
      };
    }
  }
}

function buildContextMessage(kind: InsightKind, data: Record<string, unknown[]>): string {
  const parts: string[] = [];

  Object.entries(data).forEach(([key, records]) => {
    if (!records || records.length === 0) return;
    const label = {
      biometrics: 'Leituras biométricas',
      recovery: 'Scores de recuperação',
      sleep: 'Sessões de sono',
      workouts: 'Treinos',
      strain: 'Sessões de strain',
      runs: 'Corridas',
    }[key] ?? key;

    parts.push(`${label}:`);
    records.forEach((r: any) => {
      parts.push(`  ${JSON.stringify(r)}`);
    });
  });

  return parts.join('\n');
}

Deno.serve(async (req) => {
  try {
    const { user_id, kind } = await req.json();

    if (!user_id || !kind || !VALID_KINDS.includes(kind as InsightKind)) {
      return new Response(
        JSON.stringify({ error: 'user_id e kind (recovery|training|sleep|weekly_review) são obrigatórios' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const today = new Date().toISOString().split('T')[0]!;
    const windowDays = kind === 'weekly_review' ? 7 : 14;
    const startDate = new Date(Date.now() - windowDays * 24 * 60 * 60 * 1000)
      .toISOString().split('T')[0]!;

    const forDate = kind === 'weekly_review'
      ? getWeekSunday(today)
      : today;

    const cached = await getCachedInsight(supabase, user_id, kind as string, forDate);
    if (cached) {
      return new Response(JSON.stringify({ content: cached, cached: true }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = await fetchKindData(supabase, user_id, kind as InsightKind, startDate);
    const userMessage = buildContextMessage(kind as InsightKind, data);

    const response = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 800,
        system: SYSTEM_PROMPTS[kind as InsightKind],
        messages: [{ role: 'user', content: userMessage }],
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(`Anthropic API error: ${response.status} ${errBody}`);
    }

    const aiResponse = await response.json();
    const content = aiResponse.content?.[0]?.text ?? '';

    await saveInsight(supabase, user_id, kind as string, forDate, content, {
      window_days: windowDays,
      data_keys: Object.keys(data),
    });

    return new Response(JSON.stringify({ content, cached: false }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('generate-insight error:', message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});

function getWeekSunday(dateStr: string): string {
  const d = new Date(dateStr);
  const day = d.getDay();
  const diff = d.getDate() - day;
  d.setDate(diff);
  return d.toISOString().split('T')[0]!;
}
