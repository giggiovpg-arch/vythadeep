import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Redirect } from 'expo-router';
import { MotiView, springConfig } from '@/src/design/moti';
import { Text } from '@/src/design/components/Text';
import { colors, spacing } from '@/src/design/tokens';
import { useAuthStore } from '@/src/stores/auth.store';

export default function Index() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isAuthReady = useAuthStore((s) => s.isAuthReady);
  const [shouldRedirect, setShouldRedirect] = useState(false);

  useEffect(() => {
    if (isAuthReady) {
      const timer = setTimeout(() => setShouldRedirect(true), 800);
      return () => clearTimeout(timer);
    }
    return;
  }, [isAuthReady]);

  if (!shouldRedirect) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.void,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', ...springConfig, delay: 200 }}
        >
          <Text variant="metric" color={colors.violet}>
            ⬡
          </Text>
        </MotiView>
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'spring', ...springConfig, delay: 500 }}
        >
          <Text
            variant="h3"
            color={colors.textSecondary}
            style={{ marginTop: spacing.base }}
          >
            VythaLab
          </Text>
        </MotiView>
      </View>
    );
  }

  if (isAuthenticated) {
    return <Redirect href="/(app)/home" />;
  }

  return <Redirect href="/(auth)/sign-in" />;
}
