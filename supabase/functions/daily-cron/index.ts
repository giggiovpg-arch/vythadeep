import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const ANTHROPIC_API_KEY = Deno.env.get('ANTHROPIC_API_KEY')!;
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const MAX_USERS_PER_RUN = 20;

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

async function generateDailyBrief(
  userId: string,
  supabase: ReturnType<typeof createClient>,
): Promise<string | null> {
  const today = new Date().toISOString().split('T')[0]!;
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    .toISOString().split('T')[0]!;

  const { data: existing } = await supabase
    .from('ai_insights')
    .select('id')
    .eq('user_id', userId)
    .eq('kind', 'daily_brief')
    .eq('for_date', today)
    .maybeSingle();

  if (existing) return null;

  const [profileRes, biometricsRes, sleepRes, recoveryRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).single(),
    supabase.from('biometric_readings').select('*').eq('user_id', userId)
      .gte('recorded_at', sevenDaysAgo).order('recorded_at', { ascending: false }),
    supabase.from('sleep_sessions').select('*').eq('user_id', userId)
      .gte('sleep_date', sevenDaysAgo).order('sleep_date', { ascending: false }),
    supabase.from('recovery_scores').select('*').eq('user_id', userId)
      .gte('score_date', sevenDaysAgo).order('score_date', { ascending: false }),
  ]);

  const profile = profileRes.data;
  const biometrics = biometricsRes.data ?? [];
  const sleep = sleepRes.data ?? [];
  const recovery = recoveryRes.data ?? [];

  if (biometrics.length === 0 && sleep.length === 0 && recovery.length === 0) {
    return null;
  }

  const contextParts: string[] = [];
  if (profile) {
    contextParts.push(
      `Usuário: ${profile.name}, objetivo: ${profile.primary_objective ?? 'não definido'}`,
    );
  }

  biometrics.forEach((b: any) => {
    contextParts.push(
      `  ${b.recorded_at}: VFC=${b.hrv_ms ?? 'N/A'}ms, FCR=${b.resting_hr_bpm ?? 'N/A'}bpm`,
    );
  });

  sleep.forEach((s: any) => {
    contextParts.push(
      `  ${s.sleep_date}: ${s.duration_min}min, score=${s.sleep_score ?? 'N/A'}`,
    );
  });

  recovery.forEach((r: any) => {
    contextParts.push(
      `  ${r.score_date}: readiness=${r.readiness_score}, banda=${r.recovery_band ?? 'N/A'}`,
    );
  });

  const userMessage = contextParts.join('\n');

  try {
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
    return aiResponse.content?.[0]?.text ?? '';
  } catch (error) {
    console.error(`Failed to generate daily brief for user ${userId}:`, error);
    return null;
  }
}

Deno.serve(async (req) => {
  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Authorization required' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const { data: activeUsers, error: usersError } = await supabase
      .from('biometric_readings')
      .select('user_id')
      .gte('synced_at', twentyFourHoursAgo)
      .limit(MAX_USERS_PER_RUN);

    if (usersError) {
      throw new Error(`Failed to fetch active users: ${usersError.message}`);
    }

    const uniqueUsers = [...new Set((activeUsers ?? []).map((r: any) => r.user_id))];
    const results: { user_id: string; status: string }[] = [];
    const today = new Date().toISOString().split('T')[0]!;

    for (const userId of uniqueUsers) {
      const content = await generateDailyBrief(userId, supabase);
      if (content) {
        await supabase.from('ai_insights').insert({
          user_id: userId,
          kind: 'daily_brief',
          for_date: today,
          content,
          metadata: { generated_by: 'daily_cron' },
          is_cached: true,
        });
        results.push({ user_id: userId, status: 'generated' });
      } else {
        results.push({ user_id: userId, status: 'skipped' });
      }
    }

    return new Response(
      JSON.stringify({
        processed: results.length,
        results,
        timestamp: new Date().toISOString(),
      }),
      { headers: { 'Content-Type': 'application/json' } },
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('daily-cron error:', message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
