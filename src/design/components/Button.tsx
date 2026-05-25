import React from 'react';
import { ActivityIndicator, type ViewStyle } from 'react-native';
import { MotiPressable } from '@/src/design/moti';
import { Text } from '@/src/design/components/Text';
import { colors, borderRadius } from '@/src/design/tokens';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

const sizeConfig: Record<
  ButtonSize,
  { height: number; paddingX: number; fontSize: number }
> = {
  sm: { height: 40, paddingX: 16, fontSize: 14 },
  md: { height: 48, paddingX: 24, fontSize: 16 },
  lg: { height: 56, paddingX: 32, fontSize: 18 },
};

function getButtonStyle(
  variant: ButtonVariant,
  size: ButtonSize,
  disabled: boolean,
  fullWidth: boolean | undefined,
): ViewStyle {
  const sizeCfg = sizeConfig[size];
  const base: ViewStyle = {
    height: sizeCfg.height,
    paddingHorizontal: sizeCfg.paddingX,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    opacity: disabled ? 0.4 : 1,
    alignSelf: fullWidth ? 'stretch' : 'center',
    minWidth: fullWidth ? undefined : sizeCfg.height * 2,
  };

  switch (variant) {
    case 'primary':
      return {
        ...base,
        backgroundColor: colors.violet,
      };
    case 'secondary':
      return {
        ...base,
        backgroundColor: 'rgba(255,255,255,0.08)',
      };
    case 'ghost':
      return {
        ...base,
        backgroundColor: 'transparent',
      };
  }
}

function getTextColor(variant: ButtonVariant): string {
  switch (variant) {
    case 'primary':
      return '#FFFFFF';
    case 'secondary':
      return colors.textPrimary;
    case 'ghost':
      return colors.violet;
  }
}

export const Button = React.memo(function Button({
  variant = 'primary',
  size = 'md',
  label,
  onPress,
  loading = false,
  disabled = false,
  icon,
  fullWidth,
}: ButtonProps) {
  const buttonStyle = getButtonStyle(variant, size, disabled, fullWidth);
  const textColor = getTextColor(variant);
  const sizeCfg = sizeConfig[size];

  return (
    <MotiPressable
      onPress={onPress}
      disabled={disabled || loading}
      from={{ scale: 1 }}
      animate={{ scale: 0.97 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      style={buttonStyle}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <>
          {icon}
          <Text
            variant="bodyMedium"
            style={{ fontSize: sizeCfg.fontSize, color: textColor }}
          >
            {label}
          </Text>
        </>
      )}
    </MotiPressable>
  );
});
