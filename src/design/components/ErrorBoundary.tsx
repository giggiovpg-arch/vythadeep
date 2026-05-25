import { Component } from 'react';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { GlassCard } from './GlassCard';
import { Text } from './Text';
import { Button } from './Button';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';

interface ErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error): void {
    console.error('[ErrorBoundary]', error);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  handleBackToHome = (): void => {
    this.setState({ hasError: false, error: null });
    router.replace('/(app)/home');
  };

  render(): ReactNode {
    if (this.state.hasError) {
      const isDev = __DEV__;

      return (
        <View
          style={{
            flex: 1,
            backgroundColor: colors.void,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: spacing.base,
          }}
        >
          <GlassCard
            style={{
              alignItems: 'center',
              maxWidth: 340,
              width: '100%',
            }}
          >
            <Text variant="metricSm" style={{ marginBottom: spacing.tight }}>
              ⚠️
            </Text>
            <Text
              variant="h3"
              style={{ marginBottom: spacing.tight, textAlign: 'center' }}
            >
              {strings.error.boundary}
            </Text>
            {isDev && this.state.error && (
              <Text
                variant="caption"
                color={colors.textSecondary}
                style={{ marginBottom: spacing.base, textAlign: 'center' }}
              >
                {this.state.error.message}
              </Text>
            )}
            <View style={{ gap: spacing.tight, width: '100%' }}>
              <Button
                variant="primary"
                size="sm"
                label={strings.common.retry}
                onPress={this.handleReset}
                fullWidth
              />
              <Button
                variant="ghost"
                size="sm"
                label={strings.error.backToHome}
                onPress={this.handleBackToHome}
                fullWidth
              />
            </View>
          </GlassCard>
        </View>
      );
    }

    return this.props.children;
  }
}

export function withErrorBoundary<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  onReset?: () => void,
): React.FC<P> {
  return function WithErrorBoundary(props: P) {
    return (
      <ErrorBoundary onReset={onReset}>
        <WrappedComponent {...props} />
      </ErrorBoundary>
    );
  };
}
