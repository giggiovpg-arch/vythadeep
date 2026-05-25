import React from 'react';
import { Text as RNText, type TextProps, type TextStyle } from 'react-native';
import { colors, typography } from '@/src/design/tokens';

export type TextVariant = keyof typeof typography;

interface Props extends Omit<TextProps, 'style'> {
  variant?: TextVariant;
  color?: string;
  style?: TextStyle;
  children: React.ReactNode;
}

export const Text = React.memo(function Text({
  variant = 'body',
  color = colors.textPrimary,
  style,
  children,
  ...rest
}: Props) {
  return (
    <RNText
      style={[{ color, ...typography[variant] }, style]}
      {...rest}
    >
      {children}
    </RNText>
  );
});
