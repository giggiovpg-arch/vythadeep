import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import type { LineChartPropsType } from 'react-native-gifted-charts';
import { MotiView } from '@/src/design/moti';
import { colors } from '@/src/design/tokens';

interface GlowLineChartProps extends Omit<LineChartPropsType, 'color'> {
  glowColor?: string;
  glowIntensity?: number;
  height?: number;
}

export const GlowLineChart = React.memo(function GlowLineChart({
  glowColor = colors.cyan,
  glowIntensity = 0.15,
  height = 200,
  ...chartProps
}: GlowLineChartProps) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 12 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 600 }}
      style={containerStyle}
    >
      <View style={{ height, position: 'relative' }}>
        <View
          pointerEvents="none"
          style={[
            glowLayerStyle,
            {
              backgroundColor: glowColor,
              opacity: glowIntensity,
              height: height * 0.6,
              top: height * 0.1,
              left: '5%',
              right: '5%',
            },
          ]}
        />
        <LineChart
          color={glowColor}
          dataPointsColor={glowColor}
          startFillColor={`${glowColor}22`}
          endFillColor={`${glowColor}00`}
          startOpacity={0.25}
          endOpacity={0}
          thickness={2}
          curved
          hideRules
          hideYAxisText
          yAxisColor="rgba(255,255,255,0.05)"
          xAxisColor="rgba(255,255,255,0.05)"
          yAxisTextStyle={{ color: colors.textSecondary, fontSize: 10 }}
          xAxisLabelTextStyle={{ color: colors.textSecondary, fontSize: 10 }}
          noOfSections={4}
          maxValue={chartProps.maxValue}
          height={height}
          width={chartProps.width}
          data={chartProps.data}
          data2={chartProps.data2}
          data3={chartProps.data3}
          data4={chartProps.data4}
          data5={chartProps.data5}
          {...chartProps}
        />
      </View>
    </MotiView>
  );
});

const containerStyle: ViewStyle = {
  width: '100%',
};

const glowLayerStyle: ViewStyle = {
  position: 'absolute',
  borderRadius: 12,
};
