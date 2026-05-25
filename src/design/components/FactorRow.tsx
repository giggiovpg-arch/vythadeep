import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { Text } from '@/src/design/components/Text';
import { colors, spacing } from '@/src/design/tokens';

type Trend = 'up' | 'down' | 'stable';

interface FactorRowProps {
  icon?: React.ReactNode;
  label: string;
  value: string;
  weight?: number;
  trend?: Trend;
  interpretation?: string;
}

function getTrendArrow(trend: Trend): string {
  switch (trend) {
    case 'up':
      return '↑';
    case 'down':
      return '↓';
    case 'stable':
      return '→';
  }
}

function getTrendColor(trend: Trend): string {
  switch (trend) {
    case 'up':
      return colors.ready;
    case 'down':
      return colors.strain;
    case 'stable':
      return colors.textSecondary;
  }
}

export const FactorRow = React.memo(function FactorRow({
  icon,
  label,
  value,
  weight,
  trend,
  interpretation,
}: FactorRowProps) {
  return (
    <View style={containerStyle}>
      <View style={mainRowStyle}>
        {icon && <View style={iconContainerStyle}>{icon}</View>}
        <View style={labelContainerStyle}>
          <Text variant="bodyMedium">{label}</Text>
          {weight !== undefined && (
            <View style={weightContainerStyle}>
              <View
                style={[
                  weightBarStyle,
                  { width: `${Math.round(weight * 100)}%` as unknown as number },
                ]}
              />
            </View>
          )}
        </View>
        <View style={valueContainerStyle}>
          <Text variant="bodyMedium">{value}</Text>
          {trend && (
            <Text
              variant="caption"
              color={getTrendColor(trend)}
              style={{ marginLeft: 4 }}
            >
              {getTrendArrow(trend)}
            </Text>
          )}
        </View>
      </View>
      {interpretation && (
        <Text variant="caption" color={colors.textSecondary} style={{ marginTop: 2 }}>
          {interpretation}
        </Text>
      )}
    </View>
  );
});

const containerStyle: ViewStyle = {
  paddingVertical: spacing.tight,
};

const mainRowStyle: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  gap: spacing.tight,
};

const iconContainerStyle: ViewStyle = {
  width: 32,
  height: 32,
  borderRadius: 16,
  backgroundColor: 'rgba(255,255,255,0.06)',
  alignItems: 'center',
  justifyContent: 'center',
};

const labelContainerStyle: ViewStyle = {
  flex: 1,
};

const weightContainerStyle: ViewStyle = {
  height: 4,
  backgroundColor: 'rgba(255,255,255,0.06)',
  borderRadius: 2,
  marginTop: 4,
  overflow: 'hidden',
};

const weightBarStyle: ViewStyle = {
  height: 4,
  backgroundColor: colors.violet,
  borderRadius: 2,
};

const valueContainerStyle: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
};
