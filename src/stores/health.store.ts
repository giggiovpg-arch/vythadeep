import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface BiometricSnapshot {
  hrvMs: number | null;
  restingHrBpm: number | null;
  sleepDurationMin: number | null;
  sleepScore: number | null;
  readinessScore: number | null;
  recordedAt: string | null;
}

interface HealthState {
  biometrics: BiometricSnapshot;
  isSyncing: boolean;
  lastSync: string | null;
  setBiometrics: (data: Partial<BiometricSnapshot>) => void;
  setSyncing: (syncing: boolean) => void;
  setLastSync: (timestamp: string) => void;
}

export const useHealthStore = create<HealthState>()(
  persist(
    (set) => ({
      biometrics: {
        hrvMs: null,
        restingHrBpm: null,
        sleepDurationMin: null,
        sleepScore: null,
        readinessScore: null,
        recordedAt: null,
      },
      isSyncing: false,
      lastSync: null,
      setBiometrics: (data) =>
        set((state) => ({
          biometrics: { ...state.biometrics, ...data },
        })),
      setSyncing: (isSyncing) => set({ isSyncing }),
      setLastSync: (lastSync) => set({ lastSync }),
    }),
    {
      name: 'health-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        biometrics: state.biometrics,
        lastSync: state.lastSync,
      }),
    },
  ),
);
