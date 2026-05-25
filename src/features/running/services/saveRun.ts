import { supabase } from '@/src/lib/supabase';

interface RoutePoint {
  latitude: number;
  longitude: number;
  timestamp: number;
  altitude: number | null;
}

interface SaveRunParams {
  userId: string;
  routePoints: RoutePoint[];
  totalDistance: number;
  elapsedTime: number;
}

export async function saveCompletedRun({
  userId,
  routePoints,
  totalDistance,
  elapsedTime,
}: SaveRunParams) {
  const durationSec = Math.round(elapsedTime);
  const distanceM = Math.round(totalDistance * 10) / 10;
  const avgPaceSecPerKm =
    distanceM > 0 ? Math.round((durationSec / (distanceM / 1000)) * 10) / 10 : null;

  const compressed =
    routePoints.length > 500
      ? routePoints.filter((_, i) => i % Math.ceil(routePoints.length / 500) === 0)
      : routePoints;

  const { data: run, error } = await supabase
    .from('runs')
    .insert({
      user_id: userId,
      run_date: new Date().toISOString().split('T')[0]!,
      started_at: new Date(Date.now() - durationSec * 1000).toISOString(),
      completed_at: new Date().toISOString(),
      duration_sec: durationSec,
      distance_m: distanceM,
      avg_pace_sec_per_km: avgPaceSecPerKm,
      route_points: JSON.parse(JSON.stringify(compressed)),
      is_completed: true,
    })
    .select()
    .single();

  if (error) throw error;

  return {
    run,
    summary: {
      distanceM,
      durationSec,
      avgPaceSecPerKm,
      pointsCount: routePoints.length,
    },
  };
}
