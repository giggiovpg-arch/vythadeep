import { Platform } from 'react-native';

export function initializeAppleHealth(): boolean {
  return Platform.OS === 'ios';
}

export async function readAppleHealthData(): Promise<[]> {
  return [];
}
