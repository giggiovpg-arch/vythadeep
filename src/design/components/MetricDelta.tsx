import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { Text } from '@/src/design/components/Text';
import { colors } from '@/src/design/tokens';

type DeltaDirection = 'up-good' | 'down-good' | 'neutral';

interface MetricDeltaProps {
  value: string;
  delta?: number | null;
  unit?: string;
  label?: string;
  direction?: DeltaDirection;
}

function getDeltaColor(delta: number, direction: DeltaDirection): string {
  if (direction === 'neutral') return colors.textSecondary;
  const isUpGood = direction === 'up-good';
  const isPositive = delta > 0;
  const favorable = isUpGood ? isPositive : !isPositive;
  return favorable ? colors.ready : colors.strain;
}

function getDeltaArrow(delta: number): string {
  return delta > 0 ? '↑' : delta < 0 ? '↓' : '→';
}

export const MetricDelta = React.memo(function MetricDelta({
  value,
  delta,
  unit,
  label,
  direction = 'neutral',
}: MetricDeltaProps) {
  const hasDelta = delta !== undefined && delta !== null && delta !== 0;
  const deltaColor = hasDelta ? getDeltaColor(delta!, direction) : colors.textSecondary;

  return (
    <View style={containerStyle}>
      <Text variant="metricSm">
        {value}
        {unit && (
          <Text variant="bodyMedium" color={colors.textSecondary}>
            {' '}
            {unit}
          </Text>
        )}
      </Text>
      {hasDelta && (
        <View style={deltaRowStyle}>
          <Text color={deltaColor} style={{ fontSize: 13 }}>
            {getDeltaArrow(delta!)} {Math.abs(delta!).toFixed(1)}
          </Text>
        </View>
      )}
      {label && (
        <Text variant="caption" color={colors.textSecondary}>
          {label}
        </Text>
      )}
    </View>
  );
});

const containerStyle: ViewStyle = {
  alignItems: 'flex-start',
};

const deltaRowStyle: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 2,
};
