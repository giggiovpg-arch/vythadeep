import { useCallback, useRef, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Link } from 'expo-router';
import BottomSheet from '@gorhom/bottom-sheet';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { Badge } from '@/src/design/components/Badge';
import { SectionHeader } from '@/src/design/components/SectionHeader';
import { RingScore } from '@/src/design/components/RingScore';
import { GlowLineChart } from '@/src/design/components/GlowLineChart';
import { SleepArchitecture } from '@/src/design/components/SleepArchitecture';
import { FactorRow } from '@/src/design/components/FactorRow';
import { SkeletonCard } from '@/src/design/components/Skeleton';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useHrvTrend } from '@/src/features/recovery/hooks/useHrvTrend';
import { useRhrTrend } from '@/src/features/recovery/hooks/useRhrTrend';
import { useLatestSleep } from '@/src/features/recovery/hooks/useLatestSleep';
import { useAnomalies } from '@/src/features/recovery/hooks/useAnomalies';
import { useReadinessHistory } from '@/src/features/recovery/hooks/useReadinessHistory';
import { useStrainData, getStrainLabel } from '@/src/features/recovery/hooks/useStrainData';
import { useFatigueScore, getFatigueLevel } from '@/src/features/recovery/hooks/useFatigueScore';
import { BottomSheetWrapper } from '@/src/design/components/BottomSheet';
import { useBiometrics } from '@/src/features/dashboard/hooks/useBiometrics';

function formatToday(): string {
  return new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export default function RecoveryScreen() {
  const [selectedCell, setSelectedCell] = useState<{ day: string; week: string; value: number } | null>(null);
  const heatmapSheetRef = useRef<BottomSheet>(null);

  const handleCellPress = useCallback(
    (day: string, week: string, value: number) => {
      setSelectedCell({ day, week, value });
      heatmapSheetRef.current?.snapToIndex(0);
    },
    [],
  );

  const { data: hrvData, isLoading: hrvLoading } = useHrvTrend();
  const { data: rhrData, isLoading: rhrLoading } = useRhrTrend();
  const { data: latestSleep, isLoading: sleepLoading } = useLatestSleep();
  const { data: biometrics } = useBiometrics();
  const { data: anomalies } = useAnomalies();
  const { data: history } = useReadinessHistory();
  const { data: strain } = useStrainData();
  const { data: fatigueScore } = useFatigueScore();

  return (
    <AuroraBackground>
      <ScrollView
        contentContainerStyle={{ paddingBottom: spacing.huge }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: spacing.base, paddingTop: spacing.section }}>
          <View style={{ marginBottom: spacing.section }}>
            <Text variant="h2">{strings.recovery.title}</Text>
            <Text variant="caption" color={colors.textSecondary}>
              {formatToday()}
            </Text>
          </View>

          <SectionHeader title={strings.dashboard.readiness} variant="card" />
          <GlassCard
            glowColor={colors.violet}
            intensity={0.06}
            style={{ marginBottom: spacing.section, alignItems: 'center' }}
          >
            <RingScore score={68} size={140} strokeWidth={10} />
            <Badge
              label={strings.dashboard.withinBaseline}
              color={colors.caution}
              variant="outlined"
              size="sm"
            />
            <Text
              variant="bodyMedium"
              color={colors.textSecondary}
              style={{ marginTop: spacing.tight }}
            >
              Sua prontidão está dentro do esperado
            </Text>
          </GlassCard>

          <SectionHeader title={strings.recovery.hrvTrend} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            {hrvLoading ? (
              <SkeletonCard />
            ) : hrvData && hrvData.length > 0 ? (
              <GlowLineChart
                data={hrvData}
                glowColor={colors.cyan}
                maxValue={Math.max(...hrvData.map((d) => d.value ?? 0)) + 10}
                height={200}
              />
            ) : (
              <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center' }}>
                Nenhum dado de VFC nos últimos 14 dias
              </Text>
            )}
          </GlassCard>

          <SectionHeader title={strings.recovery.rhrTrend} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            {rhrLoading ? (
              <SkeletonCard />
            ) : rhrData && rhrData.length > 0 ? (
              <GlowLineChart
                data={rhrData}
                glowColor={colors.magenta}
                maxValue={Math.max(...rhrData.map((d) => d.value ?? 0)) + 10}
                height={200}
              />
            ) : (
              <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center' }}>
                Nenhum dado de FCR nos últimos 14 dias
              </Text>
            )}
          </GlassCard>

          <SectionHeader title={strings.recovery.sleepArchitecture} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            {sleepLoading ? (
              <SkeletonCard />
            ) : latestSleep ? (
              <SleepArchitecture
                sleepSession={{
                  deep: latestSleep.deep_sleep_min ?? 0,
                  rem: latestSleep.rem_sleep_min ?? 0,
                  light: latestSleep.light_sleep_min ?? 0,
                  awake: latestSleep.awake_min ?? 0,
                }}
              />
            ) : (
              <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center' }}>
                Nenhum dado de sono disponível
              </Text>
            )}
          </GlassCard>

          <SectionHeader title={strings.recovery.factors} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <FactorRow
              label="VFC (HRV)"
              value={biometrics?.today?.hrv_ms ? `${Math.round(biometrics.today.hrv_ms)} ms` : '--'}
              weight={0.4}
              trend={
                biometrics?.today?.hrv_ms && biometrics?.yesterday?.hrv_ms
                  ? biometrics.today.hrv_ms > biometrics.yesterday.hrv_ms
                    ? 'up'
                    : 'down'
                  : undefined
              }
              interpretation={
                biometrics?.today?.hrv_ms
                  ? `Atual: ${Math.round(biometrics.today.hrv_ms)} ms`
                  : 'Sem dados de VFC'
              }
            />
            <FactorRow
              label="FCR (RHR)"
              value={biometrics?.today?.resting_hr_bpm ? `${Math.round(biometrics.today.resting_hr_bpm)} bpm` : '--'}
              weight={0.35}
              trend={
                biometrics?.today?.resting_hr_bpm && biometrics?.yesterday?.resting_hr_bpm
                  ? biometrics.today.resting_hr_bpm < biometrics.yesterday.resting_hr_bpm
                    ? 'up'
                    : 'down'
                  : undefined
              }
              interpretation={
                biometrics?.today?.resting_hr_bpm
                  ? `Atual: ${Math.round(biometrics.today.resting_hr_bpm)} bpm`
                  : 'Sem dados de FCR'
              }
            />
            <FactorRow
              label="Sono"
              value={
                latestSleep
                  ? `${Math.floor(latestSleep.duration_min / 60)}h ${latestSleep.duration_min % 60}min`
                  : '--'
              }
              weight={0.25}
              trend="stable"
              interpretation={
                latestSleep
                  ? `${latestSleep.duration_min} min totais`
                  : 'Sem dados de sono'
              }
            />
          </GlassCard>

          <SectionHeader title={strings.recovery.anomalies} variant="card" />
          <GlassCard
            style={{
              marginBottom: spacing.section,
              borderColor:
                anomalies && anomalies.length > 0 ? colors.strain : colors.border,
            }}
          >
            {anomalies && anomalies.length > 0 ? (
              <View style={{ gap: spacing.tight }}>
                {anomalies.map((anomaly) => (
                  <View key={anomaly.id}>
                    <Badge
                      label={`${anomaly.score_date} — Anomalia`}
                      color={colors.strain}
                      size="sm"
                    />
                    {anomaly.anomaly_detail && (
                      <Text
                        variant="bodyMedium"
                        color={colors.textSecondary}
                        style={{ marginTop: spacing.tight }}
                      >
                        {anomaly.anomaly_detail}
                      </Text>
                    )}
                  </View>
                ))}
              </View>
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.tight }}>
                <Text style={{ fontSize: 16 }}>✓</Text>
                <Text variant="body" color={colors.ready}>
                  {strings.recovery.noAnomalies}
                </Text>
              </View>
            )}
          </GlassCard>

          <SectionHeader title={strings.recovery.readinessHistory} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            {history && history.length > 0 ? (
              history.map((entry, i) => {
                const prevEntry = history[i + 1];
                const delta = prevEntry
                  ? Math.round(entry.readiness_score - prevEntry.readiness_score)
                  : null;
                const dateStr = new Date(entry.score_date).toLocaleDateString('pt-BR', {
                  day: 'numeric',
                  month: 'short',
                });
                return (
                  <View
                    key={entry.id}
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingVertical: spacing.tight,
                      borderBottomWidth: i < history.length - 1 ? 1 : 0,
                      borderBottomColor: colors.border,
                    }}
                  >
                    <Text variant="bodyMedium" color={colors.textSecondary}>
                      {dateStr}
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: spacing.tight,
                      }}
                    >
                      <Badge
                        label={`${Math.round(entry.readiness_score)}`}
                        color={
                          entry.readiness_score >= 70
                            ? colors.ready
                            : entry.readiness_score >= 40
                              ? colors.caution
                              : colors.strain
                        }
                        size="sm"
                      />
                      {delta !== null && delta !== 0 && (
                        <Text
                          variant="caption"
                          color={delta > 0 ? colors.ready : colors.strain}
                        >
                          {delta > 0 ? '↑' : '↓'} {Math.abs(delta)}
                        </Text>
                      )}
                    </View>
                  </View>
                );
              })
            ) : (
              <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center' }}>
                Nenhum histórico de prontidão disponível
              </Text>
            )}
          </GlassCard>

          <SectionHeader title={strings.recovery.strainEngine} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            {strain ? (
              <>
                <View style={{ marginBottom: spacing.base }}>
                  <Text variant="bodyMedium" style={{ marginBottom: 4 }}>
                    {strings.recovery.cardiovascular}
                  </Text>
                  <View style={{ height: 8, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
                    <View style={{ width: `${strain.cardiovascular}%`, height: '100%', backgroundColor: colors.magenta, borderRadius: 4 }} />
                  </View>
                  <Text variant="caption" color={colors.textSecondary} style={{ marginTop: 2 }}>
                    {strain.cardiovascular} — {getStrainLabel(strain.cardiovascular)}
                  </Text>
                </View>
                <View>
                  <Text variant="bodyMedium" style={{ marginBottom: 4 }}>
                    {strings.recovery.muscular}
                  </Text>
                  <View style={{ height: 8, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
                    <View style={{ width: `${strain.muscular}%`, height: '100%', backgroundColor: colors.violet, borderRadius: 4 }} />
                  </View>
                  <Text variant="caption" color={colors.textSecondary} style={{ marginTop: 2 }}>
                    {strain.muscular} — {getStrainLabel(strain.muscular)}
                  </Text>
                </View>
              </>
            ) : (
              <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center' }}>
                Nenhum dado de strain disponível
              </Text>
            )}
          </GlassCard>

          <SectionHeader title={strings.recovery.accumulatedFatigue} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            {fatigueScore !== undefined ? (
              <View style={{ alignItems: 'center' }}>
                <View
                  style={{
                    width: 120,
                    height: 60,
                    borderTopLeftRadius: 60,
                    borderTopRightRadius: 60,
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    overflow: 'hidden',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingBottom: 4,
                    marginBottom: spacing.tight,
                  }}
                >
                  <View
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      width: '100%',
                      height: `${fatigueScore}%`,
                      backgroundColor: getFatigueLevel(fatigueScore).color,
                      opacity: 0.3,
                    }}
                  />
                  <Text variant="metricSm" style={{ fontSize: 24 }}>
                    {fatigueScore}
                  </Text>
                </View>
                <Badge
                  label={getFatigueLevel(fatigueScore).label}
                  color={getFatigueLevel(fatigueScore).color}
                  size="sm"
                />
                {fatigueScore >= 80 && (
                  <Text
                    variant="bodyMedium"
                    color={colors.strain}
                    style={{ marginTop: spacing.tight, textAlign: 'center' }}
                  >
                    Risco elevado de overtraining. Recomendamos redução de carga esta semana.
                  </Text>
                )}
              </View>
            ) : (
              <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center' }}>
                Dados insuficientes para calcular fadiga
              </Text>
            )}
          </GlassCard>

          <SectionHeader title={strings.recovery.prediction} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section, alignItems: 'center' }}>
            <View
              style={{
                width: '100%',
                height: 120,
                backgroundColor: 'rgba(255,255,255,0.03)',
                borderRadius: 8,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: spacing.base,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 12, height: 60 }}>
                {[65, 70, 72, 58, 75, 80, 72].map((value, i) => (
                  <View key={i} style={{ alignItems: 'center' }}>
                    <View
                      style={{
                        width: 4,
                        height: value * 0.6,
                        backgroundColor: i < 5 ? colors.cyan : 'transparent',
                        borderRadius: 2,
                        opacity: i < 5 ? 0.4 : 0,
                      }}
                    />
                    <View
                      style={{
                        width: 4,
                        height: value * 0.6,
                        backgroundColor: colors.violet,
                        borderRadius: 2,
                        opacity: i >= 5 ? 0.3 : 0,
                        borderStyle: 'dashed',
                        position: 'absolute',
                        top: 0,
                      }}
                    />
                    <Text variant="caption" color={colors.textMuted} style={{ marginTop: 4, fontSize: 9 }}>
                      {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][i]}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
            <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center' }}>
              Em breve — Prediction Engine
            </Text>
            <Text variant="caption" color={colors.textMuted} style={{ marginTop: spacing.tight, marginBottom: spacing.base }}>
              Previsão de prontidão para os próximos 7 dias
            </Text>
            <Link href="/digital-twin" asChild>
              <Button variant="ghost" size="sm" label={strings.digitalTwin.title} onPress={() => {}} />
            </Link>
          </GlassCard>

          <SectionHeader title={strings.recovery.heatmaps} variant="card" />
          <GlassCard style={{ marginBottom: spacing.section }}>
            <View style={{ flexDirection: 'row', marginBottom: spacing.tight }}>
              <View style={{ width: 32 }} />
              {['S18', 'S19', 'S20', 'S21', 'S22'].map((week) => (
                <Text
                  key={week}
                  variant="caption"
                  color={colors.textMuted}
                  style={{ width: 28, textAlign: 'center', fontSize: 9 }}
                >
                  {week}
                </Text>
              ))}
            </View>
            {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((day, row) => (
              <View key={day} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 3 }}>
                <Text variant="caption" color={colors.textMuted} style={{ width: 32, fontSize: 9 }}>
                  {day}
                </Text>
                {Array.from({ length: 5 }).map((_, col) => {
                  const seed = row * 7 + col;
                  const value = Math.sin(seed * 0.7) * 0.5 + 0.5;
                  const colorHex = value > 0.7 ? colors.ready : value > 0.4 ? colors.caution : colors.strain;
                  const weekLabel = `S${18 + col}`;
                  return (
                    <Pressable
                      key={col}
                      onPress={() => handleCellPress(day, weekLabel, Math.round(value * 100))}
                      style={{
                        width: 28,
                        height: 20,
                        borderRadius: 3,
                        marginHorizontal: 2,
                        backgroundColor: `${colorHex}${Math.round(value * 60 + 20).toString(16).padStart(2, '0')}`,
                      }}
                      accessibilityLabel={`${day} ${weekLabel}: ${Math.round(value * 100)}`}
                    />
                  );
                })}
              </View>
            ))}
            <Text variant="caption" color={colors.textMuted} style={{ marginTop: spacing.base, textAlign: 'center' }}>
              Heatmap de prontidão — semanas × dias (dados simulados)
            </Text>
          </GlassCard>
        </View>
      </ScrollView>

      <BottomSheetWrapper
        ref={heatmapSheetRef}
        snapPoints={['40%']}
        title="Detalhes da Célula"
      >
        {selectedCell && (
          <View style={{ alignItems: 'center', paddingTop: spacing.base }}>
            <Text variant="bodyMedium" color={colors.textSecondary} style={{ marginBottom: spacing.tight }}>
              {selectedCell.day} — {selectedCell.week}
            </Text>
            <RingScore score={selectedCell.value} size={80} strokeWidth={8} animated />
            <View
              style={{
                width: '100%',
                height: 6,
                backgroundColor: 'rgba(255,255,255,0.06)',
                borderRadius: 3,
                overflow: 'hidden',
                marginTop: spacing.base,
              }}
            >
              <View
                style={{
                  width: `${selectedCell.value}%`,
                  height: '100%',
                  backgroundColor:
                    selectedCell.value >= 70
                      ? colors.ready
                      : selectedCell.value >= 40
                        ? colors.caution
                        : colors.strain,
                  borderRadius: 3,
                }}
              />
            </View>
            <Text variant="caption" color={colors.textMuted} style={{ marginTop: spacing.tight }}>
              Score de prontidão estimado: {selectedCell.value}%
            </Text>
            <Text
              variant="body"
              color={colors.textSecondary}
              style={{ marginTop: spacing.base, textAlign: 'center' }}
            >
              {selectedCell.value >= 70
                ? 'Boa recuperação neste período. O corpo respondeu bem ao estímulo.'
                : selectedCell.value >= 40
                  ? 'Recuperação moderada. Considere ajustes na carga de treino.'
                  : 'Recuperação abaixo do ideal. Atenção à sobrecarga acumulada.'}
            </Text>
          </View>
        )}
      </BottomSheetWrapper>
    </AuroraBackground>
  );
}
