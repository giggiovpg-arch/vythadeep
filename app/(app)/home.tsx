import { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { Link } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { Badge } from '@/src/design/components/Badge';
import { SectionHeader } from '@/src/design/components/SectionHeader';
import { RingScore } from '@/src/design/components/RingScore';
import { SkeletonRing, SkeletonMetric, SkeletonCard, SkeletonRow } from '@/src/design/components/Skeleton';
import { MetricDelta } from '@/src/design/components/MetricDelta';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useReadinessScore } from '@/src/features/dashboard/hooks/useReadinessScore';
import { useAuthStore } from '@/src/stores/auth.store';
import { useBiometrics } from '@/src/features/dashboard/hooks/useBiometrics';
import { useSleep } from '@/src/features/dashboard/hooks/useSleep';
import { useDailyBrief } from '@/src/features/dashboard/hooks/useDailyBrief';
import { MotiView, MotiPressable } from '@/src/design/moti';
import { saveWellnessFeedback } from '@/src/features/dashboard/services/feedback';

function formatToday(): string {
  const now = new Date();
  return now.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

const emojis = ['😫', '😕', '😐', '🙂', '😊'];

export default function HomeScreen() {
  const [wellness, setWellness] = useState<number | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const userId = useAuthStore((s) => s.user?.id);
  const queryClient = useQueryClient();
  const { data: readiness, isLoading: readinessLoading } = useReadinessScore();
  const { data: biometrics, isLoading: biometricsLoading } = useBiometrics();
  const { data: sleep, isLoading: sleepLoading } = useSleep();
  const { data: dailyBrief, isLoading: briefLoading } = useDailyBrief();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['readiness', 'today'] }),
      queryClient.invalidateQueries({ queryKey: ['biometrics', 'vitals'] }),
      queryClient.invalidateQueries({ queryKey: ['sleep', 'vitals'] }),
      queryClient.invalidateQueries({ queryKey: ['insight', 'daily_brief'] }),
    ]);
    setLastSync(new Date());
    setRefreshing(false);
  }, [queryClient]);

  return (
    <AuroraBackground>
      <ScrollView
        contentContainerStyle={{ paddingBottom: spacing.huge }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.violet}
            colors={[colors.violet]}
            progressBackgroundColor={colors.surface}
          />
        }
      >
        <View style={{ paddingHorizontal: spacing.base, paddingTop: spacing.section }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: spacing.section,
            }}
          >
            <View>
              <Text variant="h2">{strings.dashboard.title}</Text>
              <Text variant="caption" color={colors.textSecondary}>
                {formatToday()}
              </Text>
              {lastSync && (
                <Text variant="caption" color={colors.ready}>
                  {strings.dashboard.syncedNow} ✓
                </Text>
              )}
            </View>
            <Link href="/(app)/profile" asChild>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                accessibilityLabel={strings.profile.title}
              >
                <Text color={colors.textSecondary} style={{ fontSize: 16 }}>
                  👤
                </Text>
              </View>
            </Link>
          </View>

          <GlassCard
            glowColor={colors.violet}
            intensity={0.06}
            style={{ marginBottom: spacing.section, alignItems: 'center' }}
          >
            <Text variant="label" style={{ marginBottom: spacing.tight }}>
              {strings.dashboard.readiness}
            </Text>
            {readinessLoading ? (
              <SkeletonRing />
            ) : readiness ? (
              <>
                <RingScore
                  score={readiness.readiness_score}
                  size={180}
                  strokeWidth={12}
                />
                <Badge
                  label={
                    readiness.recovery_band === 'above'
                      ? strings.dashboard.aboveBaseline
                      : readiness.recovery_band === 'below'
                        ? strings.dashboard.belowBaseline
                        : strings.dashboard.withinBaseline
                  }
                  color={
                    readiness.recovery_band === 'above'
                      ? colors.ready
                      : readiness.recovery_band === 'below'
                        ? colors.strain
                        : colors.caution
                  }
                  variant="outlined"
                  size="sm"
                />
                <View
                  style={{
                    width: '100%',
                    height: 6,
                    flexDirection: 'row',
                    borderRadius: 3,
                    overflow: 'hidden',
                    marginTop: spacing.tight,
                    marginBottom: spacing.tight,
                  }}
                >
                  <View style={{ flex: 1, backgroundColor: colors.strain, opacity: 0.3 }} />
                  <View style={{ flex: 1, backgroundColor: colors.caution, opacity: 0.3 }} />
                  <View style={{ flex: 1, backgroundColor: colors.ready, opacity: 0.3 }} />
                  <View
                    style={{
                      position: 'absolute',
                      top: -3,
                      width: 12,
                      height: 12,
                      borderRadius: 6,
                      backgroundColor:
                        readiness.recovery_band === 'above'
                          ? colors.ready
                          : readiness.recovery_band === 'below'
                            ? colors.strain
                            : colors.caution,
                      left: `${readiness.recovery_band === 'above' ? 83 : readiness.recovery_band === 'below' ? 17 : 50}%`,
                      marginLeft: -6,
                    }}
                  />
                </View>
                <Text
                  variant="bodyMedium"
                  color={colors.textSecondary}
                  style={{ marginTop: spacing.tight }}
                >
                  Sua prontidão está com score {Math.round(readiness.readiness_score)} —{' '}
                  {readiness.recovery_band === 'above'
                    ? 'acima'
                    : readiness.recovery_band === 'below'
                      ? 'abaixo'
                      : 'dentro'}{' '}
                  do seu basal
                </Text>
              </>
            ) : (
              <Text variant="body" color={colors.textSecondary}>
                Nenhum dado de prontidão hoje.{'\n'}Sincronize seu dispositivo.
              </Text>
            )}
          </GlassCard>

          <View
            style={{
              flexDirection: 'row',
              gap: spacing.tight,
              marginBottom: spacing.section,
            }}
          >
            {biometricsLoading || sleepLoading ? (
              <>
                <SkeletonMetric />
                <SkeletonMetric />
                <SkeletonMetric />
              </>
            ) : (
              <>
                <GlassCard style={{ flex: 1, alignItems: 'center', minWidth: 0 }}>
                  <Text style={{ fontSize: 24, marginBottom: spacing.tight }}>💓</Text>
                  <MetricDelta
                    value={
                      biometrics?.today?.hrv_ms
                        ? `${Math.round(biometrics.today.hrv_ms)}`
                        : '--'
                    }
                    unit="ms"
                    delta={
                      biometrics?.today?.hrv_ms && biometrics?.yesterday?.hrv_ms
                        ? biometrics.today.hrv_ms - biometrics.yesterday.hrv_ms
                        : null
                    }
                    label={strings.dashboard.hrv}
                    direction="up-good"
                  />
                </GlassCard>
                <GlassCard style={{ flex: 1, alignItems: 'center', minWidth: 0 }}>
                  <Text style={{ fontSize: 24, marginBottom: spacing.tight }}>🫀</Text>
                  <MetricDelta
                    value={
                      biometrics?.today?.resting_hr_bpm
                        ? `${Math.round(biometrics.today.resting_hr_bpm)}`
                        : '--'
                    }
                    unit="bpm"
                    delta={
                      biometrics?.today?.resting_hr_bpm &&
                      biometrics?.yesterday?.resting_hr_bpm
                        ? biometrics.today.resting_hr_bpm -
                          biometrics.yesterday.resting_hr_bpm
                        : null
                    }
                    label={strings.dashboard.restingHr}
                    direction="down-good"
                  />
                </GlassCard>
                <GlassCard style={{ flex: 1, alignItems: 'center', minWidth: 0 }}>
                  <Text style={{ fontSize: 24, marginBottom: spacing.tight }}>😴</Text>
                  <MetricDelta
                    value={
                      sleep?.today?.duration_min
                        ? `${Math.floor(sleep.today.duration_min / 60)}h ${sleep.today.duration_min % 60}m`
                        : '--'
                    }
                    delta={
                      sleep?.today?.duration_min && sleep?.yesterday?.duration_min
                        ? sleep.today.duration_min - sleep.yesterday.duration_min
                        : null
                    }
                    unit=""
                    label={strings.dashboard.sleep}
                    direction="up-good"
                  />
                </GlassCard>
              </>
            )}
          </View>

          <SectionHeader
            title={strings.dashboard.coachPreview}
            variant="card"
          />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: spacing.tight }}
            >
              <Badge label="Hoje" color={colors.violet} size="sm" />
              <Badge label="Claude" color={colors.magenta} size="sm" variant="outlined" />
            </View>
            {briefLoading ? (
              <SkeletonCard />
            ) : dailyBrief ? (
              <MotiView
                from={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ type: 'timing', duration: 400 }}
              >
                <Text variant="body" color={colors.textSecondary} numberOfLines={5}>
                  {dailyBrief.content}
                </Text>
              </MotiView>
            ) : (
              <Text variant="body" color={colors.textSecondary}>
                Seu resumo diário está sendo gerado pelo Coach IA. Sincronize seus dados para receber
                sua análise personalizada.
              </Text>
            )}
            <View
              style={{
                flexDirection: 'row',
                gap: spacing.tight,
                marginTop: spacing.base,
              }}
            >
              <Link href="/coach" asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  label={strings.dashboard.viewFullAnalysis}
                  onPress={() => {}}
                />
              </Link>
              <Link href="/coach" asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  label={strings.dashboard.askQuestion}
                  onPress={() => {}}
                />
              </Link>
            </View>
          </GlassCard>

          <SectionHeader title={strings.dashboard.quickActions} variant="card" />
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: spacing.tight,
              marginBottom: spacing.section,
            }}
          >
            <Link href="/workout-active" asChild>
              <View style={[quickActionBase, { borderColor: `${colors.violet}4D` }]}>
                <Text style={{ fontSize: 28 }}>🏋️</Text>
                <Text variant="caption" color={colors.violet} style={{ marginTop: 4, textAlign: 'center' }}>
                  {strings.dashboard.logWorkout}
                </Text>
              </View>
            </Link>
            <Link href="/run-active" asChild>
              <View style={[quickActionBase, { borderColor: `${colors.cyan}4D` }]}>
                <Text style={{ fontSize: 28 }}>🏃</Text>
                <Text variant="caption" color={colors.cyan} style={{ marginTop: 4, textAlign: 'center' }}>
                  {strings.dashboard.startRun}
                </Text>
              </View>
            </Link>
            <Link href="/(app)/nutrition" asChild>
              <View style={[quickActionBase, { borderColor: `${colors.magenta}4D` }]}>
                <Text style={{ fontSize: 28 }}>🍽️</Text>
                <Text variant="caption" color={colors.magenta} style={{ marginTop: 4, textAlign: 'center' }}>
                  {strings.dashboard.logMeal}
                </Text>
              </View>
            </Link>
            <Link href="/(app)/body-composition" asChild>
              <View style={[quickActionBase, { borderColor: `${colors.teal}4D` }]}>
                <Text style={{ fontSize: 28 }}>⚖️</Text>
                <Text variant="caption" color={colors.teal} style={{ marginTop: 4, textAlign: 'center' }}>
                  {strings.dashboard.logWeight}
                </Text>
              </View>
            </Link>
          </View>

          <SectionHeader title={strings.dashboard.wellnessCheck} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section, alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', gap: spacing.base }}>
              {emojis.map((emoji, index) => {
                const selected = wellness === index;
                return (
                  <MotiPressable
                    key={emoji}
                    onPress={() => {
                      setWellness(index);
                      if (userId) saveWellnessFeedback(userId, index + 1);
                    }}
                    from={{ scale: 1 }}
                    animate={{ scale: selected ? 1.2 : 1 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 24,
                      backgroundColor: selected ? `${colors.violet}26` : 'rgba(255,255,255,0.05)',
                      borderWidth: selected ? 1 : 0,
                      borderColor: selected ? colors.violet : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    accessibilityLabel={`${strings.dashboard.wellnessCheck} ${index + 1}`}
                  >
                    <Text style={{ fontSize: 24 }}>{emoji}</Text>
                  </MotiPressable>
                );
              })}
            </View>
            {wellness !== null && (
              <MotiView
                from={{ opacity: 0, translateY: 4 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 300 }}
                style={{ marginTop: spacing.tight }}
              >
                <Badge
                  label="Obrigado! Isso ajuda o Coach a entender melhor seu estado"
                  color={colors.ready}
                  size="sm"
                  icon={<Text style={{ fontSize: 12 }}>✓</Text>}
                />
              </MotiView>
            )}
          </GlassCard>
        </View>
      </ScrollView>
    </AuroraBackground>
  );
}

const quickActionBase = {
  width: '47%' as const,
  backgroundColor: 'rgba(255,255,255,0.05)',
  borderWidth: 1,
  borderRadius: 12,
  paddingVertical: spacing.base,
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
} as const;
