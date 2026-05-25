import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Link } from 'expo-router';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { Badge } from '@/src/design/components/Badge';
import { SectionHeader } from '@/src/design/components/SectionHeader';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useWorkoutHistory } from '@/src/features/training/hooks/useWorkoutHistory';
import { useRunHistory } from '@/src/features/running/hooks/useRunHistory';

function formatToday(): string {
  return new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

const mockTemplates = [
  { id: 1, name: 'Upper Body A', exercises: 7, lastUsed: '22 Mai' },
  { id: 2, name: 'Lower Body A', exercises: 6, lastUsed: '21 Mai' },
  { id: 3, name: 'Push Day', exercises: 5, lastUsed: '19 Mai' },
  { id: 4, name: 'Pull Day', exercises: 6, lastUsed: '18 Mai' },
];

export default function TrainScreen() {
  const [expandedWorkout, setExpandedWorkout] = useState<number | null>(null);
  const { data: historyPages } = useWorkoutHistory();
  const { data: runs } = useRunHistory();
  const history = historyPages?.pages.flat() ?? [];

  return (
    <AuroraBackground>
      <ScrollView
        contentContainerStyle={{ paddingBottom: spacing.huge + 64 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: spacing.base, paddingTop: spacing.section }}>
          <View style={{ marginBottom: spacing.section }}>
            <Text variant="h2">{strings.training.title}</Text>
            <Text variant="caption" color={colors.textSecondary}>
              {formatToday()}
            </Text>
          </View>

          <Link href="/workout-active" asChild>
            <GlassCard
              glowColor={colors.violet}
              intensity={0.08}
              onPress={() => {}}
              style={{ marginBottom: spacing.section, alignItems: 'center' }}
            >
              <Text style={{ fontSize: 32, marginBottom: spacing.tight }}>🏋️</Text>
              <Text variant="h3" color={colors.violet}>
                {strings.training.freeSession}
              </Text>
              <Text variant="bodyMedium" color={colors.textSecondary} style={{ marginTop: 4 }}>
                Comece um treino sem ficha pré-definida
              </Text>
            </GlassCard>
          </Link>

          <SectionHeader
            title={strings.training.templates}
            action={{
              label: strings.training.manageTemplates,
              onPress: () => {},
            }}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: spacing.section }}
          >
            {mockTemplates.map((template) => (
              <GlassCard
                key={template.id}
                style={{
                  width: 180,
                  marginRight: spacing.tight,
                }}
              >
                <Text variant="bodyMedium" style={{ marginBottom: spacing.tight }}>
                  {template.name}
                </Text>
                <View style={{ flexDirection: 'row', gap: spacing.tight, marginBottom: 4 }}>
                  <Badge label={`${template.exercises} ex`} color={colors.violet} size="sm" variant="outlined" />
                </View>
                <Text variant="caption" color={colors.textMuted}>
                  Última: {template.lastUsed}
                </Text>
              </GlassCard>
            ))}
          </ScrollView>

          <SectionHeader title={strings.running.title} />
          {runs && runs.length > 0 ? (
            runs.map((run) => {
              const dateStr = new Date(run.run_date).toLocaleDateString('pt-BR', {
                day: 'numeric',
                month: 'short',
              });
              const km = run.distance_m ? (run.distance_m / 1000).toFixed(1) : '?';
              const pace = run.avg_pace_sec_per_km
                ? `${Math.floor(run.avg_pace_sec_per_km / 60)}'${String(Math.round(run.avg_pace_sec_per_km % 60)).padStart(2, '0')}"`
                : '--';
              const duration = run.duration_sec
                ? `${Math.floor(run.duration_sec / 60)}min`
                : '--';
              return (
                <GlassCard key={run.id} style={{ marginBottom: spacing.tight }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View>
                      <Text variant="bodyMedium">{km} km</Text>
                      <Text variant="caption" color={colors.textSecondary}>
                        {dateStr} · {duration} · {pace}/km
                      </Text>
                    </View>
                    <Badge label={pace} color={colors.cyan} size="sm" variant="outlined" />
                  </View>
                </GlassCard>
              );
            })
          ) : (
            <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center', marginVertical: spacing.base }}>
              {strings.running.noRuns}
            </Text>
          )}

          <SectionHeader title={strings.training.history} />
          {history.map((workout, i) => {
            const expanded = expandedWorkout === workout.id;
            const dateStr = new Date(workout.workout_date).toLocaleDateString('pt-BR', {
              day: 'numeric',
              month: 'short',
            });
            return (
              <GlassCard
                key={workout.id}
                onPress={() => setExpandedWorkout(expanded ? null : workout.id)}
                style={{ marginBottom: spacing.tight }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <View>
                    <Text variant="bodyMedium">
                      {workout.template_id ? 'Treino com Ficha' : 'Treino Livre'}
                    </Text>
                    <Text variant="caption" color={colors.textSecondary}>
                      {dateStr} · {workout.duration_min ?? '?'}min · {workout.total_volume_kg ? Math.round(workout.total_volume_kg) + ' kg' : '--'}
                    </Text>
                  </View>
                  <Badge
                    label={workout.template_id ? 'Ficha' : 'Livre'}
                    color={colors.violet}
                    size="sm"
                    variant="outlined"
                  />
                </View>
                {expanded && (
                  <View style={{ marginTop: spacing.base }}>
                    <Text variant="caption" color={colors.textMuted} style={{ marginBottom: spacing.tight }}>
                      Detalhes do treino — {workout.notes || 'Sem notas'}
                    </Text>
                    <View style={{ flexDirection: 'row', gap: spacing.tight, marginTop: spacing.base }}>
                      <Link href={`/workout-active?templateId=${workout.template_id ?? ''}`} asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          label={strings.training.repeat}
                          onPress={() => {}}
                        />
                      </Link>
                    </View>
                  </View>
                )}
              </GlassCard>
            );
          })}

          {history.length === 0 && (
            <Text
              variant="body"
              color={colors.textSecondary}
              style={{ textAlign: 'center', marginTop: spacing.major }}
            >
              {strings.training.noWorkouts}
            </Text>
          )}
        </View>
      </ScrollView>

      <Link
        href="/workout-active"
        asChild
        style={{
          position: 'absolute',
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: colors.violet,
          alignItems: 'center',
          justifyContent: 'center',
          elevation: 8,
        }}
      >
        <Text style={{ fontSize: 24, color: '#FFFFFF' }}>+</Text>
      </Link>
    </AuroraBackground>
  );
}
