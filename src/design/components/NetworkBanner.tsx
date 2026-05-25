import { useEffect, useState } from 'react';
import { View } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from '@/src/design/moti';
import { Text } from './Text';
import { colors, spacing } from '@/src/design/tokens';
import { strings } from '@/src/i18n/strings';

export function useNetworkStatus(): { isConnected: boolean; isInternetReachable: boolean | null } {
  const [isConnected, setIsConnected] = useState(true);
  const [isInternetReachable, setIsInternetReachable] = useState<boolean | null>(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected ?? true);
      setIsInternetReachable(state.isInternetReachable);
    });
    return () => unsubscribe();
  }, []);

  return { isConnected, isInternetReachable };
}

export function NetworkBanner() {
  const { isConnected } = useNetworkStatus();
  const offline = !isConnected;

  return (
    <MotiView
      animate={{
        translateY: offline ? 0 : -60,
        opacity: offline ? 1 : 0,
      }}
      transition={{ type: 'spring', damping: 18, stiffness: 200 }}
      pointerEvents={offline ? 'auto' : 'none'}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        height: 40,
        backgroundColor: colors.strain,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.base,
        gap: spacing.tight,
      }}
    >
      <Ionicons name="wifi-outline" size={16} color={colors.textPrimary} />
      <Text variant="caption" color={colors.textPrimary}>
        {strings.network.offline}
      </Text>
    </MotiView>
  );
}
