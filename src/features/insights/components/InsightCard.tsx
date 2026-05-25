import React from 'react';
import { View } from 'react-native';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { Badge } from '@/src/design/components/Badge';
import { MotiView } from '@/src/design/moti';
import { SkeletonCard } from '@/src/design/components/Skeleton';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';
import type { InsightKind } from '@/src/types';

interface InsightCardProps {
  kind: InsightKind;
  title: string;
  icon: string;
  color: string;
  description: string;
  content: string | null;
  generatedAt: string | null;
  isLoading: boolean;
  isError: boolean;
  onGenerate: () => void;
  onRetry: () => void;
}

export const InsightCard = React.memo(function InsightCard({
  kind,
  title,
  icon,
  color,
  description,
  content,
  generatedAt,
  isLoading,
  isError,
  onGenerate,
  onRetry,
}: InsightCardProps) {
  return (
    <GlassCard
      glowColor={color}
      intensity={0.04}
      style={{ marginBottom: spacing.tight }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.tight,
          marginBottom: spacing.tight,
        }}
      >
        <Text style={{ fontSize: 24 }}>{icon}</Text>
        <View style={{ flex: 1 }}>
          <Text variant="h3">{title}</Text>
        </View>
        {generatedAt && (
          <Badge
            label={`${strings.insights.cached} ${new Date(generatedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`}
            color={color}
            size="sm"
            variant="outlined"
          />
        )}
      </View>

      {isLoading ? (
        <SkeletonCard />
      ) : isError ? (
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ type: 'timing', duration: 300 }}
        >
          <View
            style={{
              borderWidth: 1,
              borderColor: colors.strain,
              borderRadius: 8,
              padding: spacing.base,
            }}
          >
            <Text variant="bodyMedium" color={colors.strain} style={{ marginBottom: spacing.tight }}>
              ⚠️ {strings.common.error}
            </Text>
            <Text variant="caption" color={colors.textSecondary}>
              {strings.insights.unavailable}
            </Text>
            <Button
              variant="ghost"
              size="sm"
              label={strings.common.retry}
              onPress={onRetry}
            />
          </View>
        </MotiView>
      ) : content ? (
        <MotiView
          from={{ opacity: 0, translateY: 8 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
        >
          <Text variant="body" color={colors.textSecondary}>
            {content.length > 300 ? content.slice(0, 300) + '...' : content}
          </Text>
        </MotiView>
      ) : (
        <Text variant="bodyMedium" color={colors.textMuted} style={{ textAlign: 'center' }}>
          {description}
        </Text>
      )}

      <View style={{ flexDirection: 'row', gap: spacing.tight, marginTop: spacing.base }}>
        <Button
          variant={content ? 'ghost' : 'primary'}
          size="sm"
          label={content ? strings.insights.regeneration : strings.insights.generate}
          onPress={onGenerate}
          loading={isLoading}
          disabled={isLoading}
        />
      </View>
    </GlassCard>
  );
});
