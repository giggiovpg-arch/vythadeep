import React, { forwardRef, useCallback, useMemo } from 'react';
import { View, type ViewStyle, TouchableOpacity } from 'react-native';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { Text } from '@/src/design/components/Text';
import { colors } from '@/src/design/tokens';

interface BottomSheetWrapperProps {
  children: React.ReactNode;
  snapPoints?: (string | number)[];
  onClose?: () => void;
  title?: string;
}

export const BottomSheetWrapper = forwardRef<BottomSheet, BottomSheetWrapperProps>(
  function BottomSheetWrapper(
    { children, snapPoints = ['50%', '90%'], onClose, title },
    ref,
  ) {
    const defaultSnapPoints = useMemo(() => snapPoints, [snapPoints]);

    const renderBackdrop = useCallback(
      (props: React.ComponentProps<typeof BottomSheetBackdrop>) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          opacity={0.5}
          pressBehavior="close"
        />
      ),
      [],
    );

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={defaultSnapPoints}
        enablePanDownToClose
        onClose={onClose}
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={handleIndicatorStyle}
        backgroundStyle={backgroundStyle}
        animationConfigs={{
          damping: 18,
          stiffness: 200,
          mass: 1,
        }}
      >
        <BottomSheetView style={contentStyle}>
          {title && (
            <View style={headerStyle}>
              <Text variant="h3">{title}</Text>
              <TouchableOpacity
                onPress={() => {
                  if (ref && 'current' in ref && ref.current) {
                    ref.current.close();
                  }
                }}
                hitSlop={12}
              >
                <Text color={colors.textMuted} style={{ fontSize: 20 }}>
                  ✕
                </Text>
              </TouchableOpacity>
            </View>
          )}
          {children}
        </BottomSheetView>
      </BottomSheet>
    );
  },
);

const handleIndicatorStyle: ViewStyle = {
  backgroundColor: 'rgba(255,255,255,0.3)',
  width: 40,
  height: 4,
  borderRadius: 2,
};

const backgroundStyle: ViewStyle = {
  backgroundColor: colors.surface,
  borderTopLeftRadius: 20,
  borderTopRightRadius: 20,
};

const contentStyle: ViewStyle = {
  paddingHorizontal: 16,
  paddingBottom: 24,
};

const headerStyle: ViewStyle = {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 16,
};
