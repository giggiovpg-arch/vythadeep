import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { MotiView } from '@/src/design/moti';
import { borderRadius as br } from '@/src/design/tokens';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

const skeletonBg = 'rgba(255,255,255,0.06)';

export const Skeleton = React.memo(function Skeleton({
  width = '100%',
  height = 20,
  borderRadius = br.sm,
  style,
}: SkeletonProps) {
  return (
    <MotiView
      from={{ opacity: 0.3 }}
      animate={{ opacity: 0.6 }}
      transition={{
        type: 'timing',
        duration: 1500,
        loop: true,
        repeatReverse: true,
      }}
      style={[{ width: width as ViewStyle['width'], height, borderRadius, backgroundColor: skeletonBg }, style]}
    />
  );
});

export const SkeletonCard = React.memo(function SkeletonCard() {
  return <Skeleton width="100%" height={160} borderRadius={br.lg} />;
});

export const SkeletonMetric = React.memo(function SkeletonMetric() {
  return <Skeleton width="45%" height={80} borderRadius={br.md} />;
});

interface SkeletonRowProps {
  width?: number | string;
}

export const SkeletonRow = React.memo(function SkeletonRow({ width = '100%' }: SkeletonRowProps) {
  return <Skeleton width={width} height={20} borderRadius={br.sm} />;
});

export const SkeletonRing = React.memo(function SkeletonRing() {
  return (
    <Skeleton
      width={160}
      height={160}
      borderRadius={80}
      style={{ alignSelf: 'center' }}
    />
  );
});
