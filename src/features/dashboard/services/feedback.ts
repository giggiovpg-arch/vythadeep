import { supabase } from '@/src/lib/supabase';

export async function saveWellnessFeedback(userId: string, score: number) {
  const today = new Date().toISOString().split('T')[0]!;

  const { error } = await supabase.from('biometric_readings').upsert(
    {
      user_id: userId,
      recorded_at: today,
      source: 'manual',
      metadata: { wellness_feedback: score },
    },
    { onConflict: 'user_id,recorded_at', ignoreDuplicates: false },
  );

  if (error) {
    console.warn('Failed to save wellness feedback:', error.message);
  }
}
