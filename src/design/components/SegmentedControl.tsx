import React from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';
import { MotiView } from '@/src/design/moti';
import { Text } from '@/src/design/components/Text';
import { colors, spacing, borderRadius } from '@/src/design/tokens';

interface Segment {
  label: string;
  value: string;
}

interface SegmentedControlProps {
  segments: Segment[];
  value: string;
  onChange: (value: string) => void;
}

export const SegmentedControl = React.memo(function SegmentedControl({
  segments,
  value,
  onChange,
}: SegmentedControlProps) {
  return (
    <View style={containerStyle}>
      {segments.map((segment, index) => {
        const isActive = segment.value === value;
        const isLast = index === segments.length - 1;

        return (
          <Pressable
            key={segment.value}
            onPress={() => onChange(segment.value)}
            style={[segmentStyle, isLast && segmentLastStyle]}
          >
            <MotiView
              animate={
                isActive
                  ? { opacity: 1, backgroundColor: colors.violet }
                  : { opacity: 0, backgroundColor: 'transparent' }
              }
              transition={{ type: 'timing', duration: 250 }}
              style={activeBackgroundStyle}
              pointerEvents="none"
            />
            <Text
              variant="bodyMedium"
              style={{
                fontSize: 14,
                color: isActive ? '#FFFFFF' : colors.textSecondary,
              }}
            >
              {segment.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
});

const containerStyle: ViewStyle = {
  flexDirection: 'row',
  backgroundColor: colors.surface,
  borderRadius: borderRadius.full,
  height: 40,
  padding: 2,
};

const segmentStyle: ViewStyle = {
  flex: 1,
  paddingHorizontal: spacing.base,
  borderRadius: borderRadius.full,
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
};

const segmentLastStyle: ViewStyle = {
  marginRight: 0,
};

const activeBackgroundStyle: ViewStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  borderRadius: borderRadius.full,
};
