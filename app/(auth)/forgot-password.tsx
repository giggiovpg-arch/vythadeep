import { useState } from 'react';
import { View, TextInput } from 'react-native';
import { Link } from 'expo-router';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { resetPassword } from '@/src/features/auth/auth.service';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReset = async () => {
    setError(null);
    setSent(false);

    if (!email.includes('@')) {
      setError('Email inválido');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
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
          <Text variant="h2">{strings.auth.resetPassword}</Text>
          <Text variant="bodyMedium" color={colors.textSecondary} style={{ marginTop: spacing.tight, textAlign: 'center' }}>
            Enviaremos um link de recuperação para o seu email
          </Text>
        </View>

        {sent ? (
          <View style={{ alignItems: 'center' }}>
            <Text variant="body" style={{ textAlign: 'center', marginBottom: spacing.major }}>
              {strings.auth.resetEmailSent}
            </Text>
            <Link href="/(auth)/sign-in" asChild>
              <Button variant="primary" size="md" label="Voltar ao login" onPress={() => {}} />
            </Link>
          </View>
        ) : (
          <>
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

            <Button
              label={strings.auth.sendResetLink}
              onPress={handleReset}
              loading={loading}
              disabled={loading}
              fullWidth
              size="lg"
            />

            <View style={{ alignItems: 'center', marginTop: spacing.base }}>
              <Link href="/(auth)/sign-in" asChild>
                <Button variant="ghost" size="sm" label={strings.common.back} onPress={() => {}} />
              </Link>
            </View>
          </>
        )}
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
