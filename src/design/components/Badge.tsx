import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { Text } from '@/src/design/components/Text';
import { colors, borderRadius } from '@/src/design/tokens';

type BadgeVariant = 'filled' | 'outlined';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  label: string;
  color?: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ReactNode;
}

const sizeConfig: Record<BadgeSize, { height: number; paddingX: number; fontSize: number }> = {
  sm: { height: 24, paddingX: 8, fontSize: 11 },
  md: { height: 28, paddingX: 12, fontSize: 13 },
};

export const Badge = React.memo(function Badge({
  label,
  color = colors.violet,
  variant = 'filled',
  size = 'md',
  icon,
}: BadgeProps) {
  const { height, paddingX, fontSize } = sizeConfig[size];

  const isFilled = variant === 'filled';

  const containerStyle: ViewStyle = {
    height,
    paddingHorizontal: paddingX,
    borderRadius: borderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: isFilled ? `${color}26` : 'transparent',
    borderWidth: isFilled ? 0 : 1,
    borderColor: `${color}4D`,
    alignSelf: 'flex-start',
  };

  return (
    <View style={containerStyle}>
      {icon}
      <Text variant="caption" style={{ fontSize, color }} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
});
