import { useState } from 'react';
import { ScrollView, View, TextInput, Platform, Pressable } from 'react-native';
import { router } from 'expo-router';
import DateTimePicker, {
  type DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { SegmentedControl } from '@/src/design/components/SegmentedControl';
import { SelectableCard } from '@/src/design/components/SelectableCard';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { useAuthStore } from '@/src/stores/auth.store';
import { createProfile } from '@/src/features/auth/profile.service';

const objectives = [
  { key: 'fat_loss', title: strings.onboarding.fatLoss },
  { key: 'muscle_gain', title: strings.onboarding.muscleGain },
  { key: 'recomp', title: strings.onboarding.recomp },
  { key: 'maintenance', title: strings.onboarding.maintenance },
  { key: 'performance', title: strings.onboarding.performance },
];

const sexOptions = [
  { label: strings.onboarding.male, value: 'male' },
  { label: strings.onboarding.female, value: 'female' },
  { label: strings.onboarding.other, value: 'other' },
];

const unitOptions = [
  { label: strings.onboarding.metric, value: 'metric' },
  { label: strings.onboarding.imperial, value: 'imperial' },
];

export default function OnboardingScreen() {
  const user = useAuthStore((s) => s.user);
  const [name, setName] = useState(user?.email ?? '');
  const [dob, setDob] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [sex, setSex] = useState('');
  const [objective, setObjective] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [units, setUnits] = useState('metric');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatDate = (date: Date) => {
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
  };

  const onDateChange = (_event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDob(formatDate(selectedDate));
    }
  };

  const handleSubmit = async () => {
    setError(null);

    if (!name.trim()) {
      setError('Nome é obrigatório');
      return;
    }
    if (!sex) {
      setError('Selecione seu sexo biológico');
      return;
    }
    if (!objective) {
      setError('Selecione seu objetivo principal');
      return;
    }
    if (!heightCm || isNaN(Number(heightCm))) {
      setError('Altura inválida');
      return;
    }
    if (!weightKg || isNaN(Number(weightKg))) {
      setError('Peso inválido');
      return;
    }
    if (!user?.id) {
      setError('Sessão inválida. Faça login novamente.');
      return;
    }

    setLoading(true);
    try {
      await createProfile({
        id: user.id,
        name: name.trim(),
        dob: dob || null,
        sex,
        primary_objective: objective,
        height_cm: Number(heightCm),
        weight_kg: Number(weightKg),
        units,
      });
      router.replace('/(app)/home');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : strings.common.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuroraBackground>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: spacing.base,
          paddingTop: spacing.major,
          paddingBottom: spacing.huge,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ marginBottom: spacing.major }}>
          <Text variant="h2">{strings.onboarding.title}</Text>
          <Text variant="bodyMedium" color={colors.textSecondary} style={{ marginTop: spacing.tight }}>
            {strings.onboarding.subtitle}
          </Text>
        </View>

        {error && (
          <Text
            variant="bodyMedium"
            color={colors.strain}
            style={{ marginBottom: spacing.base, textAlign: 'center' }}
            accessibilityRole="alert"
          >
            {error}
          </Text>
        )}

        <TextInput
          placeholder={strings.auth.name}
          placeholderTextColor={colors.textMuted}
          value={name}
          onChangeText={setName}
          accessibilityLabel={strings.auth.name}
          style={inputStyle}
        />

        <Pressable onPress={() => setShowDatePicker(true)}>
          <View pointerEvents="none">
            <TextInput
              placeholder={strings.onboarding.dob}
              placeholderTextColor={colors.textMuted}
              value={dob}
              editable={false}
              accessibilityLabel={strings.onboarding.dob}
              style={inputStyle}
            />
          </View>
        </Pressable>
        {showDatePicker && (
          <DateTimePicker
            value={new Date(1995, 0, 1)}
            mode="date"
            display="spinner"
            maximumDate={new Date()}
            minimumDate={new Date(1930, 0, 1)}
            onChange={onDateChange}
          />
        )}

        <Text variant="label" style={{ marginBottom: spacing.tight, marginTop: spacing.base }}>
          {strings.onboarding.sex}
        </Text>
        <SegmentedControl segments={sexOptions} value={sex} onChange={setSex} />

        <Text variant="label" style={{ marginBottom: spacing.tight, marginTop: spacing.section }}>
          {strings.onboarding.objective}
        </Text>
        <View style={{ gap: spacing.tight }}>
          {objectives.map((obj) => (
            <SelectableCard
              key={obj.key}
              title={obj.title}
              selected={objective === obj.key}
              onPress={() => setObjective(obj.key)}
            />
          ))}
        </View>

        <Text variant="label" style={{ marginBottom: spacing.tight, marginTop: spacing.section }}>
          {strings.onboarding.height}
        </Text>
        <TextInput
          placeholder={strings.onboarding.height}
          placeholderTextColor={colors.textMuted}
          value={heightCm}
          onChangeText={setHeightCm}
          keyboardType="numeric"
          accessibilityLabel={strings.onboarding.height}
          style={inputStyle}
        />

        <Text variant="label" style={{ marginBottom: spacing.tight, marginTop: spacing.base }}>
          {strings.onboarding.weight}
        </Text>
        <TextInput
          placeholder={strings.onboarding.weight}
          placeholderTextColor={colors.textMuted}
          value={weightKg}
          onChangeText={setWeightKg}
          keyboardType="numeric"
          accessibilityLabel={strings.onboarding.weight}
          style={inputStyle}
        />

        <Text variant="label" style={{ marginBottom: spacing.tight, marginTop: spacing.base }}>
          {strings.onboarding.units}
        </Text>
        <SegmentedControl segments={unitOptions} value={units} onChange={setUnits} />

        <View style={{ marginTop: spacing.major }}>
          <Button
            label={strings.onboarding.start}
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            fullWidth
            size="lg"
          />
        </View>
      </ScrollView>
    </AuroraBackground>
  );
}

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
  marginBottom: spacing.base,
};
