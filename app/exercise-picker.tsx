import { useState, useMemo } from 'react';
import { FlatList, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { Badge } from '@/src/design/components/Badge';
import { SkeletonRow } from '@/src/design/components/Skeleton';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useExercises, type Exercise } from '@/src/features/training/hooks/useExercises';

const muscleGroups: { key: string; label: string }[] = [
  { key: 'chest', label: strings.exercisePicker.chest },
  { key: 'back', label: strings.exercisePicker.back },
  { key: 'legs', label: strings.exercisePicker.legs },
  { key: 'shoulders', label: strings.exercisePicker.shoulders },
  { key: 'arms', label: strings.exercisePicker.arms },
  { key: 'core', label: strings.exercisePicker.core },
  { key: 'cardio', label: strings.exercisePicker.cardio },
];

export default function ExercisePickerScreen() {
  const { data: exercises, isLoading } = useExercises();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Exercise[]>([]);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!exercises) return [];
    const q = search.toLowerCase().trim();
    if (!q) return exercises;
    return exercises.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        (e.muscle_group ?? '').toLowerCase().includes(q),
    );
  }, [exercises, search]);

  const grouped = useMemo(() => {
    const map = new Map<string, Exercise[]>();
    filtered.forEach((e) => {
      const group = e.muscle_group ?? 'other';
      if (!map.has(group)) map.set(group, []);
      map.get(group)!.push(e);
    });
    return muscleGroups
      .map((mg) => ({ key: mg.key, label: mg.label, exercises: map.get(mg.key) ?? [] }))
      .filter((g) => g.exercises.length > 0);
  }, [filtered]);

  const toggleSelect = (ex: Exercise) => {
    setSelected((prev) =>
      prev.some((s) => s.id === ex.id)
        ? prev.filter((s) => s.id !== ex.id)
        : [...prev, ex],
    );
  };

  const handleConfirm = () => {
    router.back();
  };

  return (
    <AuroraBackground>
      <View style={{ flex: 1 }}>
        <View style={headerStyle}>
          <View style={{ flex: 1, marginRight: spacing.base }}>
            <Text variant="h2">{strings.exercisePicker.title}</Text>
            <Text variant="caption" color={colors.textSecondary}>
              {selected.length > 0
                ? `${selected.length} selecionado(s)`
                : 'Toque para selecionar'}
            </Text>
          </View>
          <Button
            variant="ghost"
            size="sm"
            label={strings.common.close}
            onPress={() => router.back()}
          />
        </View>

        <View style={{ paddingHorizontal: spacing.base, marginBottom: spacing.base }}>
          <View style={searchContainerStyle}>
            <Text color={colors.textMuted} style={{ marginRight: 8, fontSize: 16 }}>
              🔍
            </Text>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder={strings.exercisePicker.search}
              placeholderTextColor={colors.textMuted}
              style={searchInputStyle}
              autoCapitalize="none"
            />
          </View>
        </View>

        {isLoading ? (
          <View style={{ paddingHorizontal: spacing.base, gap: spacing.tight }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </View>
        ) : (
          <FlatList
            data={grouped}
            keyExtractor={(item) => item.key}
            contentContainerStyle={{ paddingHorizontal: spacing.base, paddingBottom: spacing.huge }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item: group }) => {
              const isExpanded = expandedGroup === group.key;
              return (
                <View style={{ marginBottom: spacing.base }}>
                  <GlassCard
                    onPress={() => setExpandedGroup(isExpanded ? null : group.key)}
                    style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <Text variant="bodyMedium">{group.label}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.tight }}>
                      <Badge label={`${group.exercises.length}`} color={colors.violet} size="sm" variant="outlined" />
                      <Text color={colors.textMuted}>{isExpanded ? '▲' : '▼'}</Text>
                    </View>
                  </GlassCard>
                  {isExpanded && group.exercises.map((ex) => {
                    const isSelected = selected.some((s) => s.id === ex.id);
                    return (
                      <GlassCard
                        key={ex.id}
                        onPress={() => toggleSelect(ex)}
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          paddingVertical: spacing.tight,
                          paddingHorizontal: spacing.base,
                          borderColor: isSelected ? colors.violet : colors.border,
                        }}
                      >
                        <View style={{ flex: 1 }}>
                          <Text variant="bodyMedium">{ex.name}</Text>
                          <Text variant="caption" color={colors.textMuted}>
                            {ex.equipment ?? 'N/I'}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: 12,
                            borderWidth: 2,
                            borderColor: isSelected ? colors.violet : colors.textMuted,
                            backgroundColor: isSelected ? `${colors.violet}26` : 'transparent',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {isSelected && <Text color={colors.violet} style={{ fontSize: 12 }}>✓</Text>}
                        </View>
                      </GlassCard>
                    );
                  })}
                </View>
              );
            }}
            ListEmptyComponent={
              <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center', marginTop: spacing.major }}>
                {search ? 'Nenhum exercício encontrado' : strings.common.noResults}
              </Text>
            }
          />
        )}

        {selected.length > 0 && (
          <View
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              paddingHorizontal: spacing.base,
              paddingBottom: spacing.section,
              paddingTop: spacing.base,
              backgroundColor: `${colors.void}EE`,
              borderTopWidth: 1,
              borderTopColor: colors.border,
            }}
          >
            <Button
              variant="primary"
              size="lg"
              label={`${strings.training.addExercise} (${selected.length})`}
              onPress={handleConfirm}
              fullWidth
            />
          </View>
        )}
      </View>
    </AuroraBackground>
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

const searchContainerStyle = {
  flexDirection: 'row' as const,
  alignItems: 'center' as const,
  backgroundColor: 'rgba(255,255,255,0.06)',
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 12,
  paddingHorizontal: spacing.base,
};

const searchInputStyle = {
  flex: 1,
  paddingVertical: spacing.tight + 4,
  color: colors.textPrimary,
  fontSize: 16,
  fontFamily: 'Inter_400Regular',
};
