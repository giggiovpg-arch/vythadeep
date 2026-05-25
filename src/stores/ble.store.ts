import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ConnectionState = 'idle' | 'connecting' | 'connected' | 'streaming' | 'error';

interface BleDevice {
  id: string;
  name: string;
}

interface BleState {
  lastConnectedDevice: BleDevice | null;
  connectionState: ConnectionState;
  heartRate: number | null;
  setDevice: (device: BleDevice) => void;
  setConnectionState: (state: ConnectionState) => void;
  setHeartRate: (hr: number | null) => void;
  clearDevice: () => void;
}

export const useBleStore = create<BleState>()(
  persist(
    (set) => ({
      lastConnectedDevice: null,
      connectionState: 'idle',
      heartRate: null,
      setDevice: (lastConnectedDevice) =>
        set({ lastConnectedDevice, connectionState: 'connected' }),
      setConnectionState: (connectionState) => set({ connectionState }),
      setHeartRate: (heartRate) => set({ heartRate }),
      clearDevice: () =>
        set({
          lastConnectedDevice: null,
          connectionState: 'idle',
          heartRate: null,
        }),
    }),
    {
      name: 'ble-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        lastConnectedDevice: state.lastConnectedDevice,
      }),
    },
  ),
);
