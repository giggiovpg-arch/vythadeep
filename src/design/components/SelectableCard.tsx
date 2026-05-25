import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { GlassCard } from '@/src/design/components/GlassCard';
import { Text } from '@/src/design/components/Text';
import { colors } from '@/src/design/tokens';

interface SelectableCardProps {
  selected: boolean;
  onPress: () => void;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export const SelectableCard = React.memo(function SelectableCard({
  selected,
  onPress,
  title,
  description,
  icon,
  children,
}: SelectableCardProps) {
  return (
    <GlassCard
      onPress={onPress}
      glowColor={selected ? colors.violet : undefined}
      intensity={selected ? 0.06 : undefined}
      style={selected ? selectedBorderStyle : undefined}
    >
      <View style={contentStyle}>
        {icon && <View style={iconContainerStyle}>{icon}</View>}
        <View style={textContainerStyle}>
          {title && (
            <Text variant="h3" style={{ marginBottom: 4 }}>
              {title}
            </Text>
          )}
          {description && (
            <Text variant="bodyMedium" color={colors.textSecondary}>
              {description}
            </Text>
          )}
          {children}
        </View>
        {selected && <CheckIcon />}
      </View>
    </GlassCard>
  );
});

function CheckIcon() {
  return (
    <View style={checkContainerStyle}>
      <Text color={colors.violet} style={{ fontSize: 18 }}>
        ✓
      </Text>
    </View>
  );
}

const selectedBorderStyle: ViewStyle = {
  borderColor: colors.violet,
};

const contentStyle: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
};

const iconContainerStyle: ViewStyle = {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: 'rgba(255,255,255,0.06)',
  alignItems: 'center',
  justifyContent: 'center',
};

const textContainerStyle: ViewStyle = {
  flex: 1,
};

const checkContainerStyle: ViewStyle = {
  width: 28,
  height: 28,
  borderRadius: 14,
  backgroundColor: `${colors.violet}26`,
  alignItems: 'center',
  justifyContent: 'center',
};
