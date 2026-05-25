import { useState, useEffect } from 'react';
import { ScrollView, TextInput, View, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';

interface TemplateExercise {
  exerciseId: number;
  exerciseName: string;
  defaultSetsCount: number;
  defaultReps: number;
  defaultWeightKg: number | null;
  defaultRpe: number;
  restTimerSec: number;
}

export default function TemplateEditScreen() {
  const { templateId } = useLocalSearchParams<{ templateId?: string }>();
  const userId = useAuthStore((s) => s.user?.id);
  const isEditing = !!templateId;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [exercises, setExercises] = useState<TemplateExercise[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEditing && userId) {
      loadTemplate(Number(templateId));
    }
  }, [templateId, userId]);

  const loadTemplate = async (id: number) => {
    const { data: template } = await supabase
      .from('workout_templates')
      .select('*')
      .eq('id', id)
      .single();
    if (template) {
      setName(template.name);
      setDescription(template.description ?? '');
    }
    const { data: texs } = await supabase
      .from('workout_template_exercises')
      .select('*, exercises!inner(name)')
      .eq('template_id', id)
      .order('sort_order');
    if (texs) {
      setExercises(
        texs.map((t) => ({
          exerciseId: t.exercise_id,
          exerciseName: (t as any).exercises?.name ?? `Exercício ${t.exercise_id}`,
          defaultSetsCount: t.default_sets_count ?? 3,
          defaultReps: t.default_reps ?? 10,
          defaultWeightKg: t.default_weight_kg ?? null,
          defaultRpe: t.default_rpe ?? 7,
          restTimerSec: t.rest_timer_sec ?? 90,
        })),
      );
    }
  };

  const addExerciseFromPicker = () => {
    router.push('/exercise-picker');
  };

  const updateExercise = (index: number, data: Partial<TemplateExercise>) => {
    setExercises((prev) =>
      prev.map((e, i) => (i === index ? { ...e, ...data } : e)),
    );
  };

  const removeExercise = (index: number) => {
    setExercises((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!userId || !name.trim()) return;
    setSaving(true);
    try {
      const templateData = {
        user_id: userId,
        name: name.trim(),
        description: description || null,
        is_active: true,
      };

      let templateId2 = templateId ? Number(templateId) : null;

      if (isEditing && templateId2) {
        await supabase
          .from('workout_templates')
          .update(templateData)
          .eq('id', templateId2);
        await supabase
          .from('workout_template_exercises')
          .delete()
          .eq('template_id', templateId2);
      } else {
        const { data: newTemplate } = await supabase
          .from('workout_templates')
          .insert(templateData)
          .select()
          .single();
        templateId2 = newTemplate?.id ?? null;
      }

      if (templateId2) {
        for (let i = 0; i < exercises.length; i++) {
          const e = exercises[i]!;
          await supabase.from('workout_template_exercises').insert({
            template_id: templateId2,
            exercise_id: e.exerciseId,
            sort_order: i,
            default_sets_count: e.defaultSetsCount,
            default_reps: e.defaultReps,
            default_weight_kg: e.defaultWeightKg,
            default_rpe: e.defaultRpe,
            rest_timer_sec: e.restTimerSec,
          });
        }
      }

      router.back();
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a ficha.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      strings.templateEdit.deleteTemplate,
      strings.templateEdit.deleteConfirm,
      [
        { text: strings.common.cancel, style: 'cancel' },
        {
          text: strings.common.delete,
          style: 'destructive',
          onPress: async () => {
            if (templateId) {
              await supabase
                .from('workout_templates')
                .delete()
                .eq('id', Number(templateId));
            }
            router.back();
          },
        },
      ],
    );
  };

  return (
    <AuroraBackground>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: spacing.base,
          paddingTop: spacing.section,
          paddingBottom: spacing.huge,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={headerStyle}>
          <Text variant="h2">
            {isEditing ? strings.templateEdit.title : strings.templateEdit.newTemplate}
          </Text>
          <Button
            variant="ghost"
            size="sm"
            label={strings.common.close}
            onPress={() => router.back()}
          />
        </View>

        <Text variant="label" style={{ marginBottom: spacing.tight, marginTop: spacing.section }}>
          {strings.templateEdit.name}
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ex: Upper Body A"
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={strings.templateEdit.name}
          style={inputStyle}
        />

        <Text variant="label" style={{ marginBottom: spacing.tight, marginTop: spacing.base }}>
          {strings.templateEdit.description}
        </Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Ex: Foco em peito e ombros"
          placeholderTextColor={colors.textMuted}
          multiline
          accessibilityLabel={strings.templateEdit.description}
          style={{ ...inputStyle, minHeight: 80, textAlignVertical: 'top' }}
        />

        <View style={sectionHeaderStyle}>
          <Text variant="label">{strings.training.exercises}</Text>
        </View>

        {exercises.map((ex, index) => (
          <GlassCard
            key={index}
            style={{ marginBottom: spacing.tight }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.tight }}>
              <Text variant="bodyMedium">{ex.exerciseName}</Text>
              <Button
                variant="ghost"
                size="sm"
                label="✕"
                onPress={() => removeExercise(index)}
              />
            </View>
            <View style={{ flexDirection: 'row', gap: spacing.tight }}>
              <NumberInput
                label={strings.templateEdit.defaultSets}
                value={ex.defaultSetsCount}
                onChange={(v) => updateExercise(index, { defaultSetsCount: v })}
                min={1}
                max={10}
              />
              <NumberInput
                label={strings.templateEdit.defaultReps}
                value={ex.defaultReps}
                onChange={(v) => updateExercise(index, { defaultReps: v })}
                min={1}
                max={50}
              />
              <NumberInput
                label={strings.templateEdit.defaultRpe}
                value={ex.defaultRpe}
                onChange={(v) => updateExercise(index, { defaultRpe: v })}
                min={1}
                max={10}
              />
              <NumberInput
                label={strings.templateEdit.defaultRest}
                value={ex.restTimerSec}
                onChange={(v) => updateExercise(index, { restTimerSec: v })}
                min={30}
                max={300}
                unit="s"
              />
            </View>
          </GlassCard>
        ))}

        {exercises.length === 0 && (
          <Text variant="body" color={colors.textSecondary} style={{ textAlign: 'center', marginVertical: spacing.major }}>
            Nenhum exercício adicionado ainda
          </Text>
        )}

        <Button
          variant="secondary"
          size="md"
          label={strings.training.addExercise}
          onPress={addExerciseFromPicker}
          fullWidth
        />

        <View style={{ flexDirection: 'row', gap: spacing.tight, marginTop: spacing.major }}>
          <View style={{ flex: 1 }}>
            <Button
              variant="primary"
              size="lg"
              label={strings.common.save}
              onPress={handleSave}
              loading={saving}
              disabled={saving || !name.trim()}
              fullWidth
            />
          </View>
          {isEditing && (
            <Button
              variant="ghost"
              size="lg"
              label={strings.common.delete}
              onPress={handleDelete}
            />
          )}
        </View>
      </ScrollView>
    </AuroraBackground>
  );
}

function NumberInput({
  label,
  value,
  onChange,
  min,
  max,
  unit,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  unit?: string;
}) {
  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      <Text variant="caption" color={colors.textMuted} style={{ marginBottom: 4 }}>
        {label}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Button
          variant="ghost"
          size="sm"
          label="−"
          onPress={() => onChange(Math.max(min, value - 1))}
        />
        <Text variant="bodyMedium" style={{ minWidth: 28, textAlign: 'center' }}>
          {value}{unit ?? ''}
        </Text>
        <Button
          variant="ghost"
          size="sm"
          label="+"
          onPress={() => onChange(Math.min(max, value + 1))}
        />
      </View>
    </View>
  );
}

const headerStyle = {
  flexDirection: 'row' as const,
  justifyContent: 'space-between' as const,
  alignItems: 'center' as const,
};

const sectionHeaderStyle = {
  marginTop: spacing.section,
  marginBottom: spacing.base,
};

const inputStyle = {
  backgroundColor: 'rgba(255,255,255,0.06)',
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 12,
  paddingHorizontal: spacing.base,
  paddingVertical: spacing.tight + 4,
  color: colors.textPrimary,
  fontSize: 16,
  fontFamily: 'Inter_400Regular',
};
