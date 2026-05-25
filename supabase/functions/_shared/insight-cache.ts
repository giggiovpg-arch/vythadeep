import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export async function getCachedInsight(
  supabase: ReturnType<typeof createClient>,
  userId: string,
  kind: string,
  forDate: string,
) {
  const { data } = await supabase
    .from('ai_insights')
    .select('content')
    .eq('user_id', userId)
    .eq('kind', kind)
    .eq('for_date', forDate)
    .eq('is_cached', true)
    .maybeSingle();

  return data?.content ?? null;
}

export async function saveInsight(
  supabase: ReturnType<typeof createClient>,
  userId: string,
  kind: string,
  forDate: string | null,
  content: string,
  metadata: Record<string, unknown> = {},
) {
  const { error } = await supabase.from('ai_insights').upsert(
    {
      user_id: userId,
      kind,
      for_date: forDate,
      content,
      metadata,
      is_cached: true,
      generated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,kind,for_date' },
  );

  if (error) throw error;
}
