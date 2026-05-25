import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { getCachedInsight, saveInsight } from '../_shared/insight-cache.ts';

const ANTHROPIC_API_KEY = Deno.env.get('ANTHROPIC_API_KEY')!;
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

const SYSTEM_PROMPT = `Você é um coach de fisiologia do exercício com 15 anos de experiência e talento para storytelling.
Você escreve narrativas semanais personalizadas em português brasileiro, combinando dados científicos com linguagem humana e motivacional.

Sua tarefa é escrever uma narrativa semanal de 4 parágrafos baseada nos dados fornecidos:

PARÁGRAFO 1 — TREINO (emoji: 🏋️): Analise o volume, intensidade, frequência e progressão dos treinos. Comente sobre consistência e evolução. Destaque os melhores momentos.

PARÁGRAFO 2 — SONO (emoji: 😴): Analise a consistência, qualidade, fases do sono e duração. Relacione o sono com a performance e recuperação. Ofereça insights sobre padrões observados.

PARÁGRAFO 3 — RECUPERAÇÃO (emoji: 💚): Analise VFC (HRV), FCR (RHR), scores de prontidão e tendências de recuperação. Compare com a semana anterior se dados disponíveis. Identifique fatores positivos e de atenção.

PARÁGRAFO 4 — SÍNTESE DA SEMANA (emoji: 📊): Resuma a interação entre treino, sono e recuperação. Destaque as principais conquistas. Ofereça uma recomendação personalizada e motivacional para a próxima semana.

ESTILO:
- Tom encorajador, científico e direto
- Use metáforas fisiológicas ocasionais
- Personalize com o nome do usuário quando disponível
- Celebre conquistas, mesmo pequenas
- Seja específico com os dados (números, percentuais)
- Evite jargão excessivo
- Máximo 4 parágrafos, cada um com 3-5 frases`;

function parseWeekDates(weekIso: string): { start: string; end: string } {
  const parts = weekIso.match(/^(\d{4})-W(\d{1,2})$/);
  if (!parts) {
    const now = new Date();
    const day = now.getDay();
    const monday = new Date(now);
    monday.setDate(now.getDate() - day + 1);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    return {
      start: monday.toISOString().split('T')[0]!,
      end: sunday.toISOString().split('T')[0]!,
    };
  }

  const year = parseInt(parts[1]!);
  const week = parseInt(parts[2]!);
  const jan1 = new Date(year, 0, 1);
  const daysOffset = (week - 1) * 7 - jan1.getDay() + 1;
  const monday = new Date(jan1);
  monday.setDate(jan1.getDate() + daysOffset);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  return {
    start: monday.toISOString().split('T')[0]!,
    end: sunday.toISOString().split('T')[0]!,
  };
}

Deno.serve(async (req) => {
  try {
    let body: { user_id?: string; week_iso?: string };
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Corpo da requisição inválido' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const { user_id, week_iso } = body;
    if (!user_id) {
      return new Response(JSON.stringify({ error: 'user_id é obrigatório' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { start, end } = parseWeekDates(week_iso ?? '');
    const sunday = end;

    const cached = await getCachedInsight(supabase, user_id, 'weekly_narrative', sunday);
    if (cached) {
      return new Response(JSON.stringify({ content: cached, cached: true, week: { start, end } }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const [profileRes, biometricsRes, sleepRes, recoveryRes, workoutsRes, runsRes] =
      await Promise.all([
        supabase.from('profiles').select('*').eq('id', user_id).single(),
        supabase.from('biometric_readings').select('*').eq('user_id', user_id)
          .gte('recorded_at', start).lte('recorded_at', end)
          .order('recorded_at', { ascending: false }),
        supabase.from('sleep_sessions').select('*').eq('user_id', user_id)
          .gte('sleep_date', start).lte('sleep_date', end)
          .order('sleep_date', { ascending: false }),
        supabase.from('recovery_scores').select('*').eq('user_id', user_id)
          .gte('score_date', start).lte('score_date', end)
          .order('score_date', { ascending: false }),
        supabase.from('workouts').select('*').eq('user_id', user_id)
          .gte('workout_date', start).lte('workout_date', end)
          .order('workout_date', { ascending: false }),
        supabase.from('runs').select('*').eq('user_id', user_id)
          .gte('run_date', start).lte('run_date', end)
          .order('run_date', { ascending: false }),
      ]);

    const profile = profileRes.data;
    const contextParts: string[] = [];

    if (profile) {
      contextParts.push(
        `Usuário: ${profile.name}, objetivo: ${profile.primary_objective ?? 'não definido'}\n`,
      );
    }

    const addSection = (title: string, records: Record<string, unknown>[]) => {
      if (records.length === 0) {
        contextParts.push(`${title}: Nenhum dado registrado esta semana.\n`);
        return;
      }
      contextParts.push(`${title}:`);
      records.forEach((r) => contextParts.push(`  ${JSON.stringify(r)}`));
      contextParts.push('');
    };

    addSection('Dados biométricos (VFC, FCR)', biometricsRes.data ?? []);
    addSection('Sono', sleepRes.data ?? []);
    addSection('Recuperação', recoveryRes.data ?? []);
    addSection('Treinos', workoutsRes.data ?? []);
    addSection('Corridas', runsRes.data ?? []);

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
        max_tokens: 1000,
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

    await saveInsight(supabase, user_id, 'weekly_narrative', sunday, content, {
      week_iso: week_iso ?? `${start}T${end}`,
      start_date: start,
      end_date: end,
    });

    return new Response(
      JSON.stringify({ content, cached: false, week: { start, end } }),
      { headers: { 'Content-Type': 'application/json' } },
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('weekly-narrative error:', message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
