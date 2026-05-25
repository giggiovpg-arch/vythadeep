import { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import Svg, { Circle, Polyline } from 'react-native-svg';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { MotiView } from '@/src/design/moti';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useGpsTracking } from '@/src/features/running/hooks/useGpsTracking';
import { saveCompletedRun } from '@/src/features/running/services/saveRun';
import { useAuthStore } from '@/src/stores/auth.store';
import { GlassCard } from '@/src/design/components/GlassCard';
import { GlowLineChart } from '@/src/design/components/GlowLineChart';

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatPace(secPerKm: number): string {
  const m = Math.floor(secPerKm / 60);
  const s = Math.round(secPerKm % 60);
  return `${m}'${String(s).padStart(2, '0')}"`;
}

function formatDistance(meters: number): string {
  return (meters / 1000).toFixed(2) + ' km';
}

function getPaceColor(pace: number): string {
  if (pace < 330) return colors.ready;
  if (pace < 390) return colors.caution;
  return colors.strain;
}

function MiniRouteMap({ points }: { points: { lat: number; lng: number }[] }) {
  if (points.length < 2) return null;
  const lats = points.map((p) => p.lat);
  const lngs = points.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const padding = 10;
  const width = 300;
  const height = 180;

  const scaleX = (width - padding * 2) / (maxLng - minLng || 1);
  const scaleY = (height - padding * 2) / (maxLat - minLat || 1);

  const toX = (lng: number) => padding + (lng - minLng) * scaleX;
  const toY = (lat: number) => height - padding - (lat - minLat) * scaleY;

  const pointsStr = points.map((p) => `${toX(p.lng)},${toY(p.lat)}`).join(' ');

  return (
    <View style={mapContainerStyle}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Polyline
          points={pointsStr}
          fill="none"
          stroke={`${colors.cyan}14`}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Polyline
          points={pointsStr}
          fill="none"
          stroke={colors.cyan}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Circle
          cx={toX(points[0]!.lng)}
          cy={toY(points[0]!.lat)}
          r={4}
          fill={colors.ready}
        />
        <Circle
          cx={toX(points[points.length - 1]!.lng)}
          cy={toY(points[points.length - 1]!.lat)}
          r={5}
          fill={colors.violet}
        />
      </Svg>
    </View>
  );
}

export default function RunActiveScreen() {
  const userId = useAuthStore((s) => s.user?.id);
  const {
    isTracking,
    isPaused,
    totalDistance,
    currentPace,
    avgPace,
    elapsedTime,
    routePoints,
    startTracking,
    pauseTracking,
    resumeTracking,
    stopTracking,
  } = useGpsTracking();

  const [isCompleted, setIsCompleted] = useState(false);
  const [summary, setSummary] = useState<{
    distanceM: number;
    durationSec: number;
    avgPaceSecPerKm: number | null;
    pointsCount: number;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    startTracking();
  }, []);

  const mapPoints = useMemo(
    () =>
      routePoints.map((p) => ({
        lat: p.latitude,
        lng: p.longitude,
      })),
    [routePoints],
  );

  const handlePause = () => {
    if (isPaused) {
      resumeTracking();
    } else {
      pauseTracking();
    }
  };

  const handleEnd = () => {
    if (!isPaused) pauseTracking();
    Alert.alert(
      strings.running.end,
      strings.running.endConfirm,
      [
        { text: strings.common.cancel, style: 'cancel' },
        {
          text: strings.running.end,
          style: 'destructive',
          onPress: async () => {
            stopTracking();
            setSaving(true);
            if (userId) {
              try {
                const result = await saveCompletedRun({
                  userId,
                  routePoints: [...routePoints],
                  totalDistance,
                  elapsedTime,
                });
                setSummary(result.summary);
              } catch {
                // fallback: show summary with local data
                setSummary({
                  distanceM: totalDistance,
                  durationSec: Math.round(elapsedTime),
                  avgPaceSecPerKm: avgPace,
                  pointsCount: routePoints.length,
                });
              }
            } else {
              setSummary({
                distanceM: totalDistance,
                durationSec: Math.round(elapsedTime),
                avgPaceSecPerKm: avgPace,
                pointsCount: routePoints.length,
              });
            }
            setSaving(false);
            setIsCompleted(true);
          },
        },
      ],
    );
  };

  if (saving) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.void, alignItems: 'center', justifyContent: 'center' }}>
        <Text variant="h3" color={colors.textSecondary}>Salvando corrida...</Text>
      </View>
    );
  }

  if (isCompleted && summary) {
    const splits = Math.ceil(summary.distanceM / 1000);
    const splitData = Array.from({ length: splits }, (_, i) => ({
      value: summary.avgPaceSecPerKm ? summary.avgPaceSecPerKm + (Math.random() * 20 - 10) : 360,
      label: `${i + 1}k`,
    }));

    return (
      <ScrollView style={{ flex: 1, backgroundColor: colors.void }} contentContainerStyle={{ paddingBottom: spacing.huge }}>
        <View style={{ paddingHorizontal: spacing.base, paddingTop: spacing.section }}>
          <Text variant="h2">Resumo da Corrida</Text>
        </View>

        <View style={{ paddingHorizontal: spacing.base, marginTop: spacing.section }}>
          <MiniRouteMap points={mapPoints} />
        </View>

        <View style={{ paddingHorizontal: spacing.base, marginTop: spacing.section }}>
          <GlassCard>
            <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
              <View style={{ alignItems: 'center' }}>
                <Text variant="metricSm">{formatDistance(summary.distanceM)}</Text>
                <Text variant="caption" color={colors.textSecondary}>{strings.running.distance}</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text variant="metricSm">{formatDuration(summary.durationSec)}</Text>
                <Text variant="caption" color={colors.textSecondary}>{strings.running.duration}</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text variant="metricSm">
                  {summary.avgPaceSecPerKm ? formatPace(summary.avgPaceSecPerKm) : '--'}
                </Text>
                <Text variant="caption" color={colors.textSecondary}>{strings.running.pace}</Text>
              </View>
            </View>
          </GlassCard>
        </View>

        {splitData.length > 1 && (
          <View style={{ paddingHorizontal: spacing.base, marginTop: spacing.section }}>
            <GlassCard>
              <GlowLineChart
                data={splitData}
                glowColor={colors.cyan}
                height={160}
              />
            </GlassCard>
          </View>
        )}

        <View style={{ paddingHorizontal: spacing.base, marginTop: spacing.major }}>
          <Button
            variant="primary"
            size="lg"
            label={strings.running.saveAndReturn}
            onPress={() => router.replace('/(app)/home')}
            fullWidth
          />
        </View>
      </ScrollView>
    );
  }

  const displayPace = currentPace ?? avgPace ?? 0;

  return (
    <View style={{ flex: 1, backgroundColor: colors.void }}>
      <View style={headerStyle}>
        <Button
          variant="ghost"
          size="sm"
          label="✕"
          onPress={() => {
            if (!isPaused) pauseTracking();
            router.back();
          }}
        />
        <Text variant="bodyMedium" color={colors.textSecondary}>
          {strings.running.title}
        </Text>
        <View style={{ width: 48 }} />
      </View>

      <View style={metricsContainerStyle}>
        <MotiView
          key={`${Math.floor(totalDistance)}`}
          from={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'timing', duration: 200 }}
        >
          <Text variant="metric" style={{ fontSize: 56, textAlign: 'center' }}>
            {formatDistance(totalDistance)}
          </Text>
        </MotiView>
        <View style={{ flexDirection: 'row', gap: spacing.major, marginTop: spacing.base }}>
          <View style={{ alignItems: 'center' }}>
            <Text variant="metricSm">{formatDuration(elapsedTime)}</Text>
            <Text variant="caption" color={colors.textSecondary}>
              {strings.running.duration}
            </Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text variant="metricSm" color={getPaceColor(displayPace)}>
              {displayPace > 0 ? formatPace(displayPace) : '--\u2032--\u2033'}
            </Text>
            <Text variant="caption" color={colors.textSecondary}>
              /km
            </Text>
          </View>
        </View>
      </View>

      <View style={{ alignItems: 'center', flex: 1, justifyContent: 'center' }}>
        {mapPoints.length >= 2 ? (
          <MiniRouteMap points={mapPoints} />
        ) : (
          <View style={mapContainerStyle}>
            <Text variant="body" color={colors.textMuted} style={{ textAlign: 'center', padding: spacing.major }}>
              Aguardando sinal GPS...{'\n'}Comece a se mover para traçar a rota.
            </Text>
          </View>
        )}
      </View>

      <View style={controlsStyle}>
        <Button
          variant="primary"
          size="lg"
          label={isPaused ? `▶ ${strings.running.resume}` : `⏸ ${strings.running.pause}`}
          onPress={handlePause}
        />
        <Button
          variant="ghost"
          size="lg"
          label={strings.running.end}
          onPress={handleEnd}
          disabled={elapsedTime < 5}
        />
        <Button
          variant="ghost"
          size="lg"
          label={strings.running.end}
          onPress={handleEnd}
          disabled={elapsedTime < 5}
        />
      </View>
    </View>
  );
}

const headerStyle = {
  flexDirection: 'row' as const,
  justifyContent: 'space-between' as const,
  alignItems: 'center' as const,
  paddingHorizontal: spacing.base,
  paddingTop: spacing.section,
  paddingBottom: spacing.base,
};

const metricsContainerStyle = {
  alignItems: 'center' as const,
  paddingVertical: spacing.section,
};

const mapContainerStyle = {
  backgroundColor: 'rgba(255,255,255,0.03)',
  borderRadius: 16,
  overflow: 'hidden' as const,
  padding: spacing.tight,
};

const controlsStyle = {
  flexDirection: 'row' as const,
  justifyContent: 'space-around' as const,
  alignItems: 'center' as const,
  paddingHorizontal: spacing.major,
  paddingBottom: spacing.section,
  paddingTop: spacing.base,
};
