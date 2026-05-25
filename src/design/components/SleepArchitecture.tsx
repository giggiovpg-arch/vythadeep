import React, { useEffect, useRef } from 'react';
import { Animated, View, type ViewStyle } from 'react-native';
import { MotiView } from '@/src/design/moti';
import { Text } from '@/src/design/components/Text';
import { colors, spacing, borderRadius } from '@/src/design/tokens';

interface SleepPhases {
  deep: number;
  rem: number;
  light: number;
  awake: number;
}

interface SleepArchitectureProps {
  sleepSession: SleepPhases;
}

interface PhaseConfig {
  key: keyof SleepPhases;
  label: string;
  color: string;
  opacity: number;
}

const phaseConfigs: PhaseConfig[] = [
  { key: 'deep', label: 'Profundo', color: colors.violet, opacity: 1 },
  { key: 'rem', label: 'REM', color: colors.magenta, opacity: 1 },
  { key: 'light', label: 'Leve', color: colors.cyan, opacity: 0.4 },
  { key: 'awake', label: 'Acordado', color: colors.caution, opacity: 0.3 },
];

export const SleepArchitecture = React.memo(function SleepArchitecture({
  sleepSession,
}: SleepArchitectureProps) {
  const totalMin =
    sleepSession.deep + sleepSession.rem + sleepSession.light + sleepSession.awake;
  const totalHours = Math.floor(totalMin / 60);
  const totalRemainingMin = totalMin % 60;

  const animatedWidths = useRef(
    phaseConfigs.map(() => new Animated.Value(0)),
  ).current;

  useEffect(() => {
    const animations = phaseConfigs.map(({ key }, index) => {
      const fraction = totalMin > 0 ? sleepSession[key] / totalMin : 0;
      return Animated.timing(animatedWidths[index]!, {
        toValue: fraction,
        duration: 800,
        delay: index * 100,
        useNativeDriver: false,
      });
    });
    Animated.parallel(animations).start();
  }, [sleepSession, totalMin, animatedWidths]);

  return (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: 'timing', duration: 400 }}
    >
      <View style={headerRowStyle}>
        <View>
          <Text variant="h3">
            {totalHours}h {totalRemainingMin}min
          </Text>
          <Text variant="caption" color={colors.textSecondary}>
            Duração total
          </Text>
        </View>
      </View>
      <View style={barContainerStyle}>
        {phaseConfigs.map(({ key, color, opacity }, index) => {
          const fraction = totalMin > 0 ? sleepSession[key] / totalMin : 0;
          return (
            <Animated.View
              key={key}
              style={[
                phaseBarStyle,
                {
                  backgroundColor: color,
                  opacity,
                  flex: animatedWidths[index]!,
                },
                index === 0 && { borderTopLeftRadius: borderRadius.sm, borderBottomLeftRadius: borderRadius.sm },
                index === phaseConfigs.length - 1 && { borderTopRightRadius: borderRadius.sm, borderBottomRightRadius: borderRadius.sm },
              ]}
            />
          );
        })}
      </View>
      <View style={legendContainerStyle}>
        {phaseConfigs.map(({ key, label, color, opacity }) => (
          <View key={key} style={legendItemStyle}>
            <View
              style={[legendDotStyle, { backgroundColor: color, opacity }]}
            />
            <Text variant="caption" color={colors.textSecondary}>
              {label}: {sleepSession[key]}min ({totalMin > 0 ? Math.round((sleepSession[key] / totalMin) * 100) : 0}%)
            </Text>
          </View>
        ))}
      </View>
    </MotiView>
  );
});

const headerRowStyle: ViewStyle = {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  marginBottom: spacing.tight,
};

const barContainerStyle: ViewStyle = {
  flexDirection: 'row',
  height: 48,
  borderRadius: borderRadius.sm,
  overflow: 'hidden',
};

const phaseBarStyle: ViewStyle = {
  height: '100%',
};

const legendContainerStyle: ViewStyle = {
  marginTop: spacing.tight,
  gap: 6,
};

const legendItemStyle: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
};

const legendDotStyle: ViewStyle = {
  width: 8,
  height: 8,
  borderRadius: 4,
};
