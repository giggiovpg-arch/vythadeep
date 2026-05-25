import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Persister, PersistedClient } from '@tanstack/react-query-persist-client';

const PERSIST_KEY = 'vythalab-query-cache';

export const asyncStoragePersister: Persister = {
  persistClient: async (client: PersistedClient) => {
    await AsyncStorage.setItem(PERSIST_KEY, JSON.stringify(client));
  },
  restoreClient: async () => {
    const value = await AsyncStorage.getItem(PERSIST_KEY);
    return value ? (JSON.parse(value) as PersistedClient) : undefined;
  },
  removeClient: async () => {
    await AsyncStorage.removeItem(PERSIST_KEY);
  },
};
