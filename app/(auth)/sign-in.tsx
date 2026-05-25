import { useState } from 'react';
import { View, TextInput } from 'react-native';
import { Link, router } from 'expo-router';
import { AuroraBackground } from '@/src/design/components/AuroraBackground';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import { signIn } from '@/src/features/auth/auth.service';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setError(null);

    if (!email.includes('@')) {
      setError('Email inválido');
      return;
    }
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    setLoading(true);
    try {
      await signIn(email, password);
      router.replace('/(app)/home');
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
        <View style={{ alignItems: 'center', marginBottom: spacing.huge }}>
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              backgroundColor: colors.violet,
              opacity: 0.15,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: spacing.base,
            }}
          >
            <Text variant="h1" color={colors.violet}>
              ⬡
            </Text>
          </View>
          <Text variant="h2">VythaLab</Text>
          <Text variant="bodyMedium" color={colors.textSecondary} style={{ marginTop: spacing.tight }}>
            Seu corpo, finalmente compreendido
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
          textContentType="password"
          autoComplete="current-password"
          accessibilityLabel={strings.auth.password}
          style={inputStyle}
        />

        <Button
          label={strings.auth.signIn}
          onPress={handleSignIn}
          loading={loading}
          disabled={loading}
          fullWidth
          size="lg"
        />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.base }}>
          <Link href="/(auth)/forgot-password" asChild>
            <Button variant="ghost" size="sm" label={strings.auth.forgotPassword} onPress={() => {}} />
          </Link>
          <Link href="/(auth)/sign-up" asChild>
            <Button variant="ghost" size="sm" label={strings.auth.noAccount} onPress={() => {}} />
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
