import {
  initialize,
  requestPermission,
  readRecords,
} from 'react-native-health-connect';

export async function initializeHealthConnect(): Promise<boolean> {
  try {
    const granted = await initialize();
    return !!granted;
  } catch {
    return false;
  }
}

export async function requestHealthPermissions(): Promise<boolean> {
  try {
    const result = await requestPermission([
      { recordType: 'HeartRateVariabilityRmssd', accessType: 'read' },
      { recordType: 'RestingHeartRate', accessType: 'read' },
      { recordType: 'SleepSession', accessType: 'read' },
      { recordType: 'ActiveCaloriesBurned', accessType: 'read' },
      { recordType: 'TotalCaloriesBurned', accessType: 'read' },
      { recordType: 'Steps', accessType: 'read' },
      { recordType: 'Distance', accessType: 'read' },
      { recordType: 'ExerciseSession', accessType: 'read' },
    ] as any);
    return result.length > 0;
  } catch {
    return false;
  }
}

export async function hasPermissions(): Promise<boolean> {
  try {
    const result = await requestPermission([
      { recordType: 'HeartRateVariabilityRmssd', accessType: 'read' },
      { recordType: 'RestingHeartRate', accessType: 'read' },
    ] as any);
    return result.length > 0;
  } catch {
    return false;
  }
}

export async function readHrv(startDate: string, endDate: string) {
  return readRecords('HeartRateVariabilityRmssd' as any, {
    timeRangeFilter: {
      operator: 'between' as any,
      startTime: startDate,
      endTime: endDate,
    },
  });
}

export async function readRestingHeartRate(startDate: string, endDate: string) {
  return readRecords('RestingHeartRate' as any, {
    timeRangeFilter: {
      operator: 'between' as any,
      startTime: startDate,
      endTime: endDate,
    },
  });
}

export async function readSleepSessions(startDate: string, endDate: string) {
  return readRecords('SleepSession' as any, {
    timeRangeFilter: {
      operator: 'between' as any,
      startTime: startDate,
      endTime: endDate,
    },
  });
}

export async function readActiveCalories(startDate: string, endDate: string) {
  return readRecords('ActiveCaloriesBurned' as any, {
    timeRangeFilter: {
      operator: 'between' as any,
      startTime: startDate,
      endTime: endDate,
    },
  });
}

export async function readTotalCaloriesBurned(startDate: string, endDate: string) {
  return readRecords('TotalCaloriesBurned' as any, {
    timeRangeFilter: {
      operator: 'between' as any,
      startTime: startDate,
      endTime: endDate,
    },
  });
}
