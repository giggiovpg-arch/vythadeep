import { useCallback, useEffect, useRef, useState } from 'react';
import * as Location from 'expo-location';

interface RoutePoint {
  latitude: number;
  longitude: number;
  timestamp: number;
  altitude: number | null;
}

function haversineDistance(p1: RoutePoint, p2: RoutePoint): number {
  const R = 6371000;
  const dLat = ((p2.latitude - p1.latitude) * Math.PI) / 180;
  const dLng = ((p2.longitude - p1.longitude) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((p1.latitude * Math.PI) / 180) *
      Math.cos((p2.latitude * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function useGpsTracking() {
  const [isTracking, setIsTracking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [totalDistance, setTotalDistance] = useState(0);
  const [currentPace, setCurrentPace] = useState<number | null>(null);
  const [avgPace, setAvgPace] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [hasPermission, setHasPermission] = useState(false);

  const routePointsRef = useRef<RoutePoint[]>([]);
  const watchRef = useRef<Location.LocationSubscription | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedDurationRef = useRef(0);
  const pauseStartRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isPausedRef = useRef(false);
  const isTrackingRef = useRef(false);

  const requestPermission = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    const granted = status === 'granted';
    setHasPermission(granted);
    return granted;
  }, []);

  const startTracking = useCallback(async () => {
    if (isTrackingRef.current) return;
    const permitted = await requestPermission();
    if (!permitted) return;

    routePointsRef.current = [];
    setTotalDistance(0);
    setCurrentPace(null);
    setAvgPace(null);
    setElapsedTime(0);
    pausedDurationRef.current = 0;

    startTimeRef.current = Date.now();
    isTrackingRef.current = true;
    isPausedRef.current = false;
    setIsTracking(true);
    setIsPaused(false);

    timerRef.current = setInterval(() => {
      if (isPausedRef.current) return;
      const elapsed =
        (Date.now() - startTimeRef.current - pausedDurationRef.current) / 1000;
      setElapsedTime(elapsed);

      const distance = totalDistanceRef.current;
      if (distance > 0) {
        setAvgPace(elapsed / (distance / 1000));
      }
    }, 1000);

    watchRef.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.BestForNavigation,
        distanceInterval: 5,
        timeInterval: 2000,
      },
      (location) => {
        if (isPausedRef.current) return;

        const newPoint: RoutePoint = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          timestamp: location.timestamp,
          altitude: location.coords.altitude ?? null,
        };

        const prev = routePointsRef.current[routePointsRef.current.length - 1];
        if (prev) {
          const dist = haversineDistance(prev, newPoint);
          totalDistanceRef.current += dist;
          setTotalDistance(totalDistanceRef.current);

          const now = Date.now();
          const recentWindow = routePointsRef.current.filter(
            (p) => p.timestamp > now - 60 * 1000,
          );
          if (recentWindow.length >= 2) {
            const recentDist = recentWindow.reduce(
              (sum, p, i) =>
                i > 0 ? sum + haversineDistance(recentWindow[i - 1]!, p) : sum,
              0,
            );
            const recentTime =
              (recentWindow[recentWindow.length - 1]!.timestamp -
                recentWindow[0]!.timestamp) /
              1000;
            if (recentTime > 0 && recentDist > 0) {
              setCurrentPace(recentTime / (recentDist / 1000));
            }
          }
        }

        routePointsRef.current.push(newPoint);
      },
    );
  }, [requestPermission]);

  const pauseTracking = useCallback(() => {
    if (!isTrackingRef.current) return;
    pauseStartRef.current = Date.now();
    isPausedRef.current = true;
    setIsPaused(true);
  }, []);

  const resumeTracking = useCallback(() => {
    if (!isTrackingRef.current) return;
    pausedDurationRef.current += Date.now() - pauseStartRef.current;
    isPausedRef.current = false;
    setIsPaused(false);
  }, []);

  const stopTracking = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (watchRef.current) watchRef.current.remove();
    isTrackingRef.current = false;
    isPausedRef.current = false;
    setIsTracking(false);
    setIsPaused(false);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (watchRef.current) watchRef.current.remove();
    };
  }, []);

  const totalDistanceRef = useRef(0);

  return {
    isTracking,
    isPaused,
    totalDistance,
    currentPace,
    avgPace,
    elapsedTime,
    hasPermission,
    routePoints: routePointsRef.current,
    startTracking,
    pauseTracking,
    resumeTracking,
    stopTracking,
    requestPermission,
  };
}
