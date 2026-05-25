import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { MotiView } from '@/src/design/moti';
import { colors } from '@/src/design/tokens';

interface AuroraBackgroundProps {
  children?: React.ReactNode;
}

const blobs = [
  {
    color: colors.violet,
    size: 300,
    top: '20%' as const,
    left: '-10%' as const,
    delay: 0,
  },
  {
    color: colors.cyan,
    size: 240,
    top: '50%' as const,
    right: '-5%' as const,
    delay: 5000,
  },
  {
    color: colors.magenta,
    size: 260,
    bottom: '10%' as const,
    left: '30%' as const,
    delay: 10000,
  },
];

export const AuroraBackground = React.memo(function AuroraBackground({
  children,
}: AuroraBackgroundProps) {
  return (
    <View style={containerStyle}>
      {blobs.map((blob, index) => (
        <MotiView
          key={index}
          from={{ translateY: -20, opacity: 0.04 }}
          animate={{ translateY: 20, opacity: 0.08 }}
          transition={{
            type: 'timing',
            duration: 20000,
            delay: blob.delay,
            loop: true,
            repeatReverse: true,
          }}
          style={{
            position: 'absolute',
            width: blob.size,
            height: blob.size,
            borderRadius: blob.size / 2,
            backgroundColor: blob.color,
            top: blob.top,
            left: blob.left,
            right: blob.right,
            bottom: blob.bottom,
          }}
          pointerEvents="none"
        />
      ))}
      {children}
    </View>
  );
});

const containerStyle: ViewStyle = {
  flex: 1,
  backgroundColor: colors.void,
};
