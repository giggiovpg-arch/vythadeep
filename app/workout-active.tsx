import { useEffect, useRef, useState } from 'react';
import { FlatList, TextInput, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { router, useLocalSearchParams } from 'expo-router';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { Badge } from '@/src/design/components/Badge';
import { MotiPressable } from '@/src/design/moti';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useWorkoutSession } from '@/src/features/training/hooks/useWorkoutSession';
import { usePreviousPerformance } from '@/src/features/training/hooks/usePreviousPerformance';
import type { SetData, ExerciseSession } from '@/src/stores/workout.store';

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function WorkoutActiveScreen() {
  const { templateId } = useLocalSearchParams<{ templateId?: string }>();
  const numericTemplateId = templateId ? Number(templateId) : null;

  const {
    exercises,
    startTime,
    addExercise,
    removeExercise,
    updateSet,
    addSet,
    toggleSetCompleted,
    completeWorkout,
    startRestTimer,
    stopRestTimer,
    restTimers,
  } = useWorkoutSession(numericTemplateId);

  const [elapsed, setElapsed] = useState(0);
  const [activeRest, setActiveRest] = useState<number | null>(null);
  const [restSeconds, setRestSeconds] = useState(0);
  const restIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!startTime) return;
    const timer = setInterval(() => {
      setElapsed(Math.floor((Date.now() - new Date(startTime).getTime()) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime]);

  const handleToggleSet = (exIdx: number, setIdx: number) => {
    toggleSetCompleted(exIdx, setIdx);
    const exercise = exercises[exIdx];
    if (!exercise) return;
    const set = exercise.sets[setIdx];
    if (!set) return;

    if (!set.isCompleted) {
      startRestTimer(exIdx);
      setActiveRest(exIdx);
      const secs = set.restTimerSec ?? 90;
      setRestSeconds(secs);

      if (restIntervalRef.current) clearInterval(restIntervalRef.current);
      restIntervalRef.current = setInterval(() => {
        setRestSeconds((prev) => {
          if (prev <= 1) {
            if (restIntervalRef.current) clearInterval(restIntervalRef.current);
            stopRestTimer(exIdx);
            setActiveRest(null);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const handleComplete = async () => {
    setSaving(true);
    try {
      await completeWorkout();
      router.replace('/(app)/train');
    } catch {
      setSaving(false);
    }
  };

  const renderItem = ({ item: exercise, index }: { item: typeof exercises[number]; index: number }) => (
    <ExerciseCard
      exercise={exercise}
      index={index}
      onRemove={() => removeExercise(index)}
      onUpdateSet={(setIdx, data) => updateSet(index, setIdx, data)}
      onToggleSet={(setIdx) => handleToggleSet(index, setIdx)}
      onAddSet={() => addSet(index)}
      isResting={activeRest === index}
      restSeconds={activeRest === index ? restSeconds : null}
      onExtendRest={() => setRestSeconds((p) => p + 30)}
      onSkipRest={() => {
        if (restIntervalRef.current) clearInterval(restIntervalRef.current);
        setActiveRest(null);
        stopRestTimer(index);
      }}
    />
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.void }}>
      <View style={headerStyle}>
        <Button variant="ghost" size="sm" label="✕" onPress={() => router.back()} />
        <View style={{ alignItems: 'center' }}>
          <Text variant="h3">{numericTemplateId ? 'Treino com Ficha' : strings.training.freeSession}</Text>
          <Text variant="metricSm" color={colors.violet}>
            {formatTimer(elapsed)}
          </Text>
        </View>
        <Button
          variant="primary"
          size="sm"
          label={strings.training.completeWorkout}
          onPress={handleComplete}
          loading={saving}
          disabled={saving || exercises.length === 0}
        />
      </View>

      <FlatList
        data={exercises}
        keyExtractor={(item, index) => `${item.exerciseId}-${index}`}
        renderItem={renderItem}
        contentContainerStyle={{ padding: spacing.base, paddingBottom: spacing.huge }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: spacing.huge }}>
            <Text style={{ fontSize: 48, marginBottom: spacing.base }}>🏋️</Text>
            <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center', marginBottom: spacing.base }}>
              Nenhum exercício adicionado.{'\n'}Toque no botão abaixo para começar.
            </Text>
          </View>
        }
        ListFooterComponent={
          <View style={{ marginTop: spacing.base }}>
            <Button
              variant="secondary"
              size="md"
              label={strings.training.addExercise}
              onPress={() => router.push('/exercise-picker')}
              fullWidth
            />
          </View>
        }
      />
    </View>
  );
}

function ExerciseCard({
  exercise,
  index,
  onRemove,
  onUpdateSet,
  onToggleSet,
  onAddSet,
  isResting,
  restSeconds,
  onExtendRest,
  onSkipRest,
}: {
  exercise: ExerciseSession;
  index: number;
  onRemove: () => void;
  onUpdateSet: (setIdx: number, data: Partial<SetData>) => void;
  onToggleSet: (setIdx: number) => void;
  onAddSet: () => void;
  isResting: boolean;
  restSeconds: number | null;
  onExtendRest: () => void;
  onSkipRest: () => void;
}) {
  const { data: previous } = usePreviousPerformance(exercise.exerciseId);

  return (
    <GlassCard style={{ marginBottom: spacing.tight }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.tight }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.tight }}>
          <Text variant="bodyMedium">{exercise.exerciseName || `Exercício ${index + 1}`}</Text>
          <Badge label={`${exercise.sets.length} sets`} color={colors.violet} size="sm" variant="outlined" />
        </View>
        <Button variant="ghost" size="sm" label="✕" onPress={onRemove} />
      </View>

      {previous && previous.sets.length > 0 && (
        <View
          style={{
            marginBottom: spacing.tight,
            paddingVertical: spacing.tight,
            paddingHorizontal: spacing.tight,
            backgroundColor: 'rgba(255,255,255,0.03)',
            borderRadius: 8,
          }}
        >
          <Text variant="caption" color={colors.textMuted}>
            {strings.training.previousPerformance} ({new Date(previous.date).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}):
          </Text>
          {previous.sets.map((ps, psi) => (
            <Text key={psi} variant="caption" color={colors.textMuted} style={{ marginTop: 2 }}>
              Set {psi + 1}: {ps.weightKg ?? '-'}kg × {ps.reps ?? '-'} × {ps.rpe ?? '-'} RPE
            </Text>
          ))}
        </View>
      )}

      <View style={{
        flexDirection: 'row',
        paddingBottom: spacing.tight,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        marginBottom: spacing.tight,
      }}>
        <Text variant="caption" color={colors.textMuted} style={{ width: 36 }}>Set</Text>
        <Text variant="caption" color={colors.textMuted} style={{ width: 64 }}>Peso</Text>
        <Text variant="caption" color={colors.textMuted} style={{ width: 56 }}>Reps</Text>
        <Text variant="caption" color={colors.textMuted} style={{ width: 48 }}>RPE</Text>
        <Text variant="caption" color={colors.textMuted}>✓</Text>
      </View>

      {exercise.sets.map((set, setIdx) => (
        <SetRow
          key={setIdx}
          setNumber={setIdx + 1}
          set={set}
          onChange={(data) => onUpdateSet(setIdx, data)}
          onToggle={() => onToggleSet(setIdx)}
          isResting={isResting}
          restSeconds={restSeconds}
        />
      ))}

      <Button
        variant="ghost"
        size="sm"
        label={strings.training.addSet}
        onPress={onAddSet}
      />

      {isResting && (
        <RestTimer
          seconds={restSeconds ?? 0}
          totalSeconds={90}
          onExtend={onExtendRest}
          onSkip={onSkipRest}
        />
      )}
    </GlassCard>
  );
}

function RestTimer({
  seconds,
  totalSeconds,
  onExtend,
  onSkip,
}: {
  seconds: number;
  totalSeconds: number;
  onExtend: () => void;
  onSkip: () => void;
}) {
  const size = 120;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = seconds / totalSeconds;
  const progressOffset = circumference * (1 - progress);
  const ringColor = progress < 0.15 ? colors.strain : progress < 0.5 ? colors.caution : colors.violet;

  return (
    <View style={{
      marginTop: spacing.base,
      alignItems: 'center',
      paddingVertical: spacing.base,
      backgroundColor: `${colors.violet}14`,
      borderRadius: 12,
    }}>
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <Circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <Circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke={ringColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={progressOffset}
            rotation="-90"
            origin={`${size / 2}, ${size / 2}`}
          />
        </Svg>
        <Text variant="metricSm" style={{ position: 'absolute', fontSize: 22 }} color={ringColor}>
          {formatTimer(seconds)}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', gap: spacing.tight, marginTop: spacing.tight }}>
        <Button variant="ghost" size="sm" label={strings.training.extendRest} onPress={onExtend} />
        <Button variant="ghost" size="sm" label={strings.training.skip} onPress={onSkip} />
      </View>
    </View>
  );
}
function SetRow({
  setNumber,
  set,
  onChange,
  onToggle,
}: {
  setNumber: number;
  set: SetData;
  onChange: (data: Partial<SetData>) => void;
  onToggle: () => void;
  isResting: boolean;
  restSeconds: number | null;
}) {
  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.tight,
    }}>
      <Text variant="caption" color={colors.textMuted} style={{ width: 36 }}>
        {setNumber}
      </Text>
      <TextInput
        value={set.weightKg != null ? String(set.weightKg) : ''}
        onChangeText={(t) => {
          const v = t.replace(',', '.');
          const num = parseFloat(v);
          if (v === '' || v === '-') {
            onChange({ weightKg: null });
          } else if (!isNaN(num) && num >= 0 && num <= 999.9) {
            onChange({ weightKg: Math.round(num * 10) / 10 });
          }
        }}
        keyboardType="numeric"
        placeholder="-"
        placeholderTextColor={colors.textMuted}
        style={cellInputStyle}
      />
      <TextInput
        value={set.reps != null ? String(set.reps) : ''}
        onChangeText={(t) => {
          const num = parseInt(t, 10);
          if (t === '') {
            onChange({ reps: null });
          } else if (!isNaN(num) && num >= 1 && num <= 100) {
            onChange({ reps: num });
          }
        }}
        keyboardType="numeric"
        placeholder="-"
        placeholderTextColor={colors.textMuted}
        style={cellInputStyle}
      />
      <TextInput
        value={set.rpe != null ? String(set.rpe) : ''}
        onChangeText={(t) => {
          const v = t.replace(',', '.');
          const num = parseFloat(v);
          if (t === '') {
            onChange({ rpe: null });
          } else if (!isNaN(num) && num >= 1 && num <= 10) {
            onChange({ rpe: Math.round(num * 2) / 2 });
          }
        }}
        keyboardType="numeric"
        placeholder="-"
        placeholderTextColor={colors.textMuted}
        style={{ ...cellInputStyle, width: 44 }}
      />
      <MotiPressable
        onPress={onToggle}
        from={{ scale: 1 }}
        animate={{ scale: set.isCompleted ? 1.15 : 1 }}
        transition={{ type: 'spring', damping: 12, stiffness: 250 }}
        style={{
          width: 32,
          height: 32,
          borderRadius: 16,
          backgroundColor: set.isCompleted ? `${colors.ready}26` : 'rgba(255,255,255,0.06)',
          borderWidth: 1,
          borderColor: set.isCompleted ? colors.ready : colors.border,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          color={set.isCompleted ? colors.ready : colors.textMuted}
          style={{ fontSize: 14 }}
        >
          {set.isCompleted ? '✓' : '○'}
        </Text>
      </MotiPressable>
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
  borderBottomWidth: 1,
  borderBottomColor: colors.border,
};

const cellInputStyle = {
  backgroundColor: 'rgba(255,255,255,0.05)',
  borderRadius: 6,
  paddingHorizontal: 8,
  paddingVertical: 6,
  color: colors.textPrimary,
  fontSize: 14,
  fontFamily: 'Inter_400Regular',
  textAlign: 'center' as const,
  width: 60,
  marginRight: 4,
};
