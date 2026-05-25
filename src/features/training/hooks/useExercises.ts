import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/src/lib/supabase';
import type { MuscleGroup, Equipment } from '@/src/types';

export interface Exercise {
  id: number;
  name: string;
  muscle_group: MuscleGroup | null;
  equipment: Equipment | null;
}

export function useExercises() {
  return useQuery<Exercise[]>({
    queryKey: ['exercises'],
    queryFn: async () => {
      const { data } = await supabase
        .from('exercises')
        .select('id, name, muscle_group, equipment')
        .order('name');
      return (data ?? []) as Exercise[];
    },
    staleTime: 60 * 60 * 1000,
  });
}
