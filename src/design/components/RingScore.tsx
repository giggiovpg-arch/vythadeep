import React, { useEffect, useRef } from 'react';
import { Animated, View, type ViewStyle } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { MotiView } from '@/src/design/moti';
import { Text } from '@/src/design/components/Text';
import { colors } from '@/src/design/tokens';

interface RingScoreProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  animated?: boolean;
}

function getScoreColor(score: number): string {
  if (score >= 70) return colors.ready;
  if (score >= 40) return colors.caution;
  return colors.strain;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const RingScore = React.memo(function RingScore({
  score,
  size = 160,
  strokeWidth = 10,
  color,
  animated = true,
}: RingScoreProps) {
  const clampedScore = Math.min(100, Math.max(0, score));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference * (1 - clampedScore / 100);

  const progressAnim = useRef(new Animated.Value(animated ? circumference : progressOffset))
    .current;

  useEffect(() => {
    if (animated) {
      progressAnim.setValue(circumference);
      Animated.timing(progressAnim, {
        toValue: progressOffset,
        duration: 1500,
        useNativeDriver: false,
      }).start();
    }
  }, [progressOffset, circumference, animated, progressAnim]);

  const ringColor = color ?? getScoreColor(clampedScore);

  return (
    <MotiView
      from={animated ? { scale: 0.8, opacity: 0 } : undefined}
      animate={animated ? { scale: 1, opacity: 1 } : undefined}
      transition={{ type: 'spring', damping: 15, stiffness: 150 }}
      style={[containerStyle, { width: size, height: size }]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius + strokeWidth * 0.5}
          fill="none"
          stroke={`${ringColor}14`}
          strokeWidth={strokeWidth * 2}
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={progressAnim}
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={centerStyle}>
        <Text variant="metric" style={{ fontSize: size * 0.25 }}>
          {Math.round(clampedScore)}
        </Text>
      </View>
    </MotiView>
  );
});

const containerStyle: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
};

const centerStyle: ViewStyle = {
  position: 'absolute',
  alignItems: 'center',
  justifyContent: 'center',
};
