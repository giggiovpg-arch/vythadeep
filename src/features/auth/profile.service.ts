import { supabase } from '@/src/lib/supabase';
import type { Insert, Profile } from '@/src/types';

export async function createProfile(
  profile: Insert<'profiles'>,
): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .upsert(profile)
    .select()
    .single();

  if (error) throw error;
  return data as Profile;
}
