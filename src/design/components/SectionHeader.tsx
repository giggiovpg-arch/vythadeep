import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { Text } from '@/src/design/components/Text';
import { Button } from '@/src/design/components/Button';
import { spacing } from '@/src/design/tokens';

interface SectionHeaderProps {
  title: string;
  action?: {
    label: string;
    onPress: () => void;
  };
  variant?: 'section' | 'card';
}

export const SectionHeader = React.memo(function SectionHeader({
  title,
  action,
  variant = 'section',
}: SectionHeaderProps) {
  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.base,
    paddingHorizontal: variant === 'section' ? spacing.base : 0,
  };

  return (
    <View style={containerStyle}>
      <Text variant="label">{title}</Text>
      {action && (
        <Button
          variant="ghost"
          size="sm"
          label={action.label}
          onPress={action.onPress}
        />
      )}
    </View>
  );
});
