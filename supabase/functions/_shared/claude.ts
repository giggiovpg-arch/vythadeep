const ANTHROPIC_API_KEY = Deno.env.get('ANTHROPIC_API_KEY')!;
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1000;

interface ClaudeMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ClaudeResponse {
  id: string;
  type: string;
  role: string;
  content: Array<{
    type: string;
    text: string;
  }>;
  model: string;
  stop_reason: string | null;
  usage: {
    input_tokens: number;
    output_tokens: number;
    cache_creation_input_tokens?: number;
    cache_read_input_tokens?: number;
  };
}

interface ClaudeCallOptions {
  systemPrompt: string;
  messages: ClaudeMessage[];
  maxTokens?: number;
  cacheSystemPrompt?: boolean;
}

export function buildCachedSystemPrompt(prompt: string): Array<{
  type: string;
  text: string;
  cache_control?: { type: string };
}> {
  return [
    {
      type: 'text' as const,
      text: prompt,
      cache_control: { type: 'ephemeral' },
    },
  ];
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function callClaude({
  systemPrompt,
  messages,
  maxTokens = 500,
  cacheSystemPrompt = true,
}: ClaudeCallOptions): Promise<string> {
  let lastError: Error | null = null;

  const systemContent = cacheSystemPrompt
    ? buildCachedSystemPrompt(systemPrompt)
    : systemPrompt;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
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
          max_tokens: maxTokens,
          system: systemContent,
          messages,
        }),
      });

      if (!response.ok) {
        const errBody = await response.text();

        if (response.status === 429 && attempt < MAX_RETRIES) {
          await sleep(RETRY_DELAY_MS * attempt);
          continue;
        }

        throw new Error(`Anthropic API error: ${response.status} ${errBody}`);
      }

      const data: ClaudeResponse = await response.json();
      return parseClaudeResponse(data);
    } catch (error: unknown) {
      lastError = error instanceof Error ? error : new Error(String(error));

      if (attempt < MAX_RETRIES) {
        await sleep(RETRY_DELAY_MS * attempt);
        continue;
      }
    }
  }

  throw new Error(
    `Falha ao chamar Claude após ${MAX_RETRIES} tentativas: ${lastError?.message ?? 'Erro desconhecido'}`,
  );
}

export function parseClaudeResponse(response: ClaudeResponse): string {
  const textContent = response.content
    .filter((block) => block.type === 'text')
    .map((block) => block.text)
    .join('');

  if (!textContent) {
    throw new Error('Resposta do Claude não contém texto');
  }

  return textContent;
}

export function getFallbackMessage(kind: string): string {
  const fallbacks: Record<string, string> = {
    daily_brief:
      'Não foi possível gerar seu resumo diário no momento. Por favor, tente novamente mais tarde. Sua saúde é nossa prioridade e estamos trabalhando para processar seus dados.',
    recovery:
      'Não foi possível analisar seus dados de recuperação no momento. Tente novamente em alguns minutos.',
    training:
      'A análise de treino está temporariamente indisponível. Seus dados estão seguros e você pode tentar novamente.',
    sleep:
      'A análise de sono não pôde ser gerada agora. Tente novamente mais tarde.',
    weekly_review:
      'Sua revisão semanal está sendo processada. Tente novamente em alguns instantes.',
    weekly_narrative:
      'Sua narrativa semanal não pôde ser gerada no momento. Tente novamente mais tarde.',
    coach_chat:
      'O Coach IA está temporariamente indisponível. Por favor, tente novamente em alguns minutos.',
  };

  return fallbacks[kind] ?? 'Serviço temporariamente indisponível. Tente novamente mais tarde.';
}
