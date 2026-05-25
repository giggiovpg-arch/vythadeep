import { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { Link } from 'expo-router';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { Badge } from '@/src/design/components/Badge';
import { SectionHeader } from '@/src/design/components/SectionHeader';
import { RingScore } from '@/src/design/components/RingScore';
import { SkeletonRing } from '@/src/design/components/Skeleton';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useReadinessScore } from '@/src/features/dashboard/hooks/useReadinessScore';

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
  const { data: readiness, isLoading: readinessLoading } = useReadinessScore();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 1000));
    setRefreshing(false);
  }, []);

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

          <SectionHeader title={strings.dashboard.hrv} variant="card" />
          <View
            style={{
              flexDirection: 'row',
              gap: spacing.tight,
              marginBottom: spacing.section,
            }}
          >
            <VitalCard
              icon="💓"
              label={strings.dashboard.hrv}
              value="62 ms"
              delta="+3 ms"
              deltaGood
            />
            <VitalCard
              icon="🫀"
              label={strings.dashboard.restingHr}
              value="54 bpm"
              delta="-2 bpm"
              deltaGood
            />
            <VitalCard
              icon="😴"
              label={strings.dashboard.sleep}
              value="7h 23m"
              delta="+15m"
              deltaGood
            />
          </View>

          <SectionHeader
            title={strings.dashboard.coachPreview}
            action={{ label: strings.dashboard.viewFullAnalysis, onPress: () => {} }}
            variant="card"
          />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: spacing.tight }}
            >
              <Badge label="Hoje" color={colors.violet} size="sm" />
            </View>
            <Text variant="body" color={colors.textSecondary}>
              Sua VFC está 5% acima do basal e sua recuperação está em boa tendência. O sono de
              7h23min contribuiu para uma boa prontidão hoje. Recomendo um treino moderado — seu
              corpo está respondendo bem.
            </Text>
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
              <View style={quickActionStyle}>
                <Text style={{ fontSize: 28 }}>🏋️</Text>
                <Text variant="caption" style={{ marginTop: 4, textAlign: 'center' }}>
                  {strings.dashboard.logWorkout}
                </Text>
              </View>
            </Link>
            <Link href="/run-active" asChild>
              <View style={quickActionStyle}>
                <Text style={{ fontSize: 28 }}>🏃</Text>
                <Text variant="caption" style={{ marginTop: 4, textAlign: 'center' }}>
                  {strings.dashboard.startRun}
                </Text>
              </View>
            </Link>
            <Link href="/(app)/nutrition" asChild>
              <View style={quickActionStyle}>
                <Text style={{ fontSize: 28 }}>🍽️</Text>
                <Text variant="caption" style={{ marginTop: 4, textAlign: 'center' }}>
                  {strings.dashboard.logMeal}
                </Text>
              </View>
            </Link>
            <Link href="/(app)/body-composition" asChild>
              <View style={quickActionStyle}>
                <Text style={{ fontSize: 28 }}>⚖️</Text>
                <Text variant="caption" style={{ marginTop: 4, textAlign: 'center' }}>
                  {strings.dashboard.logWeight}
                </Text>
              </View>
            </Link>
          </View>

          <SectionHeader title={strings.dashboard.wellnessCheck} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section, alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', gap: spacing.base }}>
              {emojis.map((emoji, index) => (
                <Button
                  key={emoji}
                  variant={wellness === index ? 'primary' : 'ghost'}
                  size="sm"
                  label={emoji}
                  onPress={() => setWellness(index)}
                />
              ))}
            </View>
            {wellness !== null && (
              <Badge
                label="Obrigado! Isso ajuda o Coach a entender melhor seu estado"
                color={colors.ready}
                size="sm"
                icon={<Text style={{ fontSize: 12 }}>✓</Text>}
              />
            )}
          </GlassCard>
        </View>
      </ScrollView>
    </AuroraBackground>
  );
}

function VitalCard({
  icon,
  label,
  value,
  delta,
  deltaGood,
}: {
  icon: string;
  label: string;
  value: string;
  delta: string;
  deltaGood: boolean;
}) {
  return (
    <GlassCard style={{ flex: 1, alignItems: 'center', minWidth: 0 }}>
      <Text style={{ fontSize: 24, marginBottom: spacing.tight }}>{icon}</Text>
      <Text variant="metricSm">{value}</Text>
      <Text
        variant="caption"
        color={deltaGood ? colors.ready : colors.strain}
        style={{ marginTop: 2 }}
      >
        {delta}
      </Text>
      <Text variant="caption" color={colors.textSecondary} style={{ marginTop: 2 }}>
        {label}
      </Text>
    </GlassCard>
  );
}

const quickActionStyle = {
  width: '47%' as const,
  backgroundColor: 'rgba(255,255,255,0.05)',
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 12,
  paddingVertical: spacing.base,
  alignItems: 'center' as const,
  justifyContent: 'center' as const,
};
