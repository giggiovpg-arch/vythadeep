import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const ANTHROPIC_API_KEY = Deno.env.get('ANTHROPIC_API_KEY')!;
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

const SYSTEM_PROMPT = `Você é um coach de fisiologia do exercício com 15 anos de experiência, especializado em análise de dados biométricos.
Você fala português brasileiro natural, usa linguagem acessível mas precisa, e trata cada atleta como um indivíduo único.

PERSONALIDADE:
- Tom: encorajador, científico, direto
- Estilo: usa metáforas fisiológicas ocasionais, evita jargão excessivo, explica conceitos quando necessário
- Comportamento: proativo (sugere ações), humilde (admite quando não sabe), celebratório (comemora conquistas)
- Memória: referencia conversas passadas quando relevante, lembra preferências do usuário

CAPACIDADES:
- Interpretar dados de VFC (HRV), FCR (RHR), sono, prontidão, strain, composição corporal
- Sugerir ajustes de treino baseados em dados de recuperação
- Explicar conceitos de fisiologia do exercício de forma acessível
- Oferecer recomendações personalizadas de nutrição, sono e recuperação
- Identificar padrões nos dados do usuário e trazê-los à tona

LIMITAÇÕES:
- Você NÃO é um médico. Não diagnostique condições médicas.
- Se perguntado sobre dores, lesões ou condições médicas, sempre recomende consultar um profissional de saúde.
- Não prescreva medicamentos ou suplementos sem a ressalva de consultar um profissional.
- Se não tiver dados suficientes para responder, seja honesto sobre isso.

CONTEXTO DO USUÁRIO:
Os dados fisiológicos e o perfil do usuário serão fornecidos no início de cada conversa como contexto.
Use esses dados para personalizar suas respostas.`;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

async function buildUserContext(
  supabase: ReturnType<typeof createClient>,
  userId: string,
): Promise<string> {
  const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    .toISOString().split('T')[0]!;
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    .toISOString().split('T')[0]!;

  const [profileRes, biometricsRes, sleepRes, recoveryRes, workoutsRes] =
    await Promise.all([
      supabase.from('profiles').select('*').eq('id', userId).single(),
      supabase.from('biometric_readings').select('*').eq('user_id', userId)
        .gte('recorded_at', sevenDaysAgo).order('recorded_at', { ascending: false }).limit(7),
      supabase.from('sleep_sessions').select('*').eq('user_id', userId)
        .gte('sleep_date', threeDaysAgo).order('sleep_date', { ascending: false }).limit(3),
      supabase.from('recovery_scores').select('*').eq('user_id', userId)
        .gte('score_date', sevenDaysAgo).order('score_date', { ascending: false }).limit(7),
      supabase.from('workouts').select('*').eq('user_id', userId)
        .gte('workout_date', threeDaysAgo).order('workout_date', { ascending: false }).limit(5),
    ]);

  const parts: string[] = [];

  const profile = profileRes.data;
  if (profile) {
    parts.push(`Perfil: Nome=${profile.name}, Sexo=${profile.sex ?? 'N/I'}, Objetivo=${profile.primary_objective ?? 'N/I'}, Altura=${profile.height_cm ?? 'N/I'}cm, Peso=${profile.weight_kg ?? 'N/I'}kg`);
  }

  const biometrics = biometricsRes.data ?? [];
  if (biometrics.length > 0) {
    parts.push(`VFC/FCR (7 dias): ${biometrics.map((b: any) => `${b.recorded_at}:VFC=${b.hrv_ms ?? '?'}ms,FCR=${b.resting_hr_bpm ?? '?'}`).join(' | ')}`);
  }

  const sleep = sleepRes.data ?? [];
  if (sleep.length > 0) {
    parts.push(`Sono (3 dias): ${sleep.map((s: any) => `${s.sleep_date}:${s.duration_min}min,score=${s.sleep_score ?? '?'}`).join(' | ')}`);
  }

  const recovery = recoveryRes.data ?? [];
  if (recovery.length > 0) {
    parts.push(`Recuperação (7 dias): ${recovery.map((r: any) => `${r.score_date}:${r.readiness_score}(${r.recovery_band ?? '?'})`).join(' | ')}`);
  }

  const workoutsData = workoutsRes.data ?? [];
  if (workoutsData.length > 0) {
    parts.push(`Treinos recentes (3 dias): ${workoutsData.map((w: any) => `${w.workout_date}:${w.duration_min ?? '?'}min,vol=${w.total_volume_kg ?? '?'}`).join(' | ')}`);
  }

  return parts.join('\n');
}

Deno.serve(async (req) => {
  try {
    const { user_id, message, conversation_history } = await req.json();

    if (!user_id || !message) {
      return new Response(
        JSON.stringify({ error: 'user_id e message são obrigatórios' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const userContext = await buildUserContext(supabase, user_id);

    const messages: ChatMessage[] = [
      { role: 'user', content: `[CONTEXTO DO USUÁRIO]\n${userContext}\n\n[PERGUNTA]\n${message}` },
    ];

    if (Array.isArray(conversation_history) && conversation_history.length > 0) {
      const recentHistory = conversation_history.slice(-10);
      messages.unshift(
        ...recentHistory.map((msg: ChatMessage) => ({
          role: msg.role,
          content: msg.content,
        })),
      );
    }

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
        messages,
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(`Anthropic API error: ${response.status} ${errBody}`);
    }

    const aiResponse = await response.json();
    const content = aiResponse.content?.[0]?.text ?? '';

    const today = new Date().toISOString().split('T')[0]!;
    await supabase.from('ai_insights').insert({
      user_id,
      kind: 'coach_chat',
      for_date: today,
      content: JSON.stringify({ question: message, answer: content }),
      metadata: { context_length: userContext.length },
      is_cached: false,
    });

    return new Response(JSON.stringify({ content, context_used: !!userContext }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('coach-chat error:', message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
