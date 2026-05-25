import React from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';
import { colors, spacing, borderRadius } from '@/src/design/tokens';
import { MotiPressable } from '@/src/design/moti';

interface GlassCardProps {
  children: React.ReactNode;
  glowColor?: string;
  intensity?: number;
  style?: ViewStyle;
  onPress?: () => void;
}

export const GlassCard = React.memo(function GlassCard({
  children,
  glowColor,
  intensity = 0.08,
  style,
  onPress,
}: GlassCardProps) {
  const cardStyle: ViewStyle = {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.base,
    overflow: 'hidden',
    ...style,
  };

  const glowStyle: ViewStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: glowColor,
    opacity: intensity,
    borderRadius: borderRadius.md,
  };

  const content = (
    <View style={cardStyle}>
      {glowColor && <View style={glowStyle} pointerEvents="none" />}
      {children}
    </View>
  );

  if (onPress) {
    return (
      <MotiPressable
        onPress={onPress}
        from={{ scale: 1 }}
        animate={{ scale: 0.98 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        {content}
      </MotiPressable>
    );
  }

  return content;
});
