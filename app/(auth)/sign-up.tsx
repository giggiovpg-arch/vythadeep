import { useState } from 'react';
import { View, TextInput } from 'react-native';
import { Link, router } from 'expo-router';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { signUp } from '@/src/features/auth/auth.service';

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async () => {
    setError(null);

    if (!name.trim()) {
      setError('Nome é obrigatório');
      return;
    }
    if (!email.includes('@')) {
      setError('Email inválido');
      return;
    }
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    setLoading(true);
    try {
      await signUp(email, password, name.trim());
      router.replace('/(auth)/onboarding');
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : strings.common.error,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuroraBackground>
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: spacing.major }}>
        <View style={{ alignItems: 'center', marginBottom: spacing.major }}>
          <Text variant="h2">Criar Conta</Text>
          <Text variant="bodyMedium" color={colors.textSecondary} style={{ marginTop: spacing.tight }}>
            Preencha seus dados para começar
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
          textContentType="name"
          autoComplete="name"
          accessibilityLabel={strings.auth.name}
          style={inputStyle}
        />

        <TextInput
          placeholder={strings.auth.email}
          placeholderTextColor={colors.textMuted}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="emailAddress"
          autoComplete="email"
          accessibilityLabel={strings.auth.email}
          style={inputStyle}
        />

        <TextInput
          placeholder={strings.auth.password}
          placeholderTextColor={colors.textMuted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          textContentType="newPassword"
          autoComplete="new-password"
          accessibilityLabel={strings.auth.password}
          style={inputStyle}
        />

        <TextInput
          placeholder={strings.auth.confirmPassword}
          placeholderTextColor={colors.textMuted}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          textContentType="newPassword"
          autoComplete="new-password"
          accessibilityLabel={strings.auth.confirmPassword}
          style={inputStyle}
        />

        <Button
          label={strings.auth.signUp}
          onPress={handleSignUp}
          loading={loading}
          disabled={loading}
          fullWidth
          size="lg"
        />

        <View style={{ alignItems: 'center', marginTop: spacing.base }}>
          <Link href="/(auth)/sign-in" asChild>
            <Button variant="ghost" size="sm" label={strings.auth.hasAccount} onPress={() => {}} />
          </Link>
        </View>
      </View>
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
