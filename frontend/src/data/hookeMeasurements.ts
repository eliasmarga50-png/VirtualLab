import type { HookesLawResult, SpringLoadingMode } from '../physics/hooke';

export interface SpringMeasurementRecord {
  id: string;
  stiffnessNm: number;
  appliedForceN: number;
  extensionM: number;
  loadingMode: SpringLoadingMode;
  recordedAt: string;
}

export interface SpringRecordAttempt {
  record: SpringMeasurementRecord | null;
  error: string | null;
}

export function createSpringMeasurementRecord(
  result: HookesLawResult,
  loadingMode: SpringLoadingMode,
  isLoaded: boolean
): SpringRecordAttempt {
  if (!isLoaded) {
    return {
      record: null,
      error: 'Apply a load to the spring before recording a force–extension measurement.',
    };
  }

  return {
    record: {
      id: `spring-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      stiffnessNm: result.stiffnessNm,
      appliedForceN: result.appliedForceN,
      extensionM: result.extensionM,
      loadingMode,
      recordedAt: new Date().toISOString(),
    },
    error: null,
  };
}

export function deleteSpringMeasurementById(
  records: readonly SpringMeasurementRecord[],
  id: string
): SpringMeasurementRecord[] {
  return records.filter((record) => record.id !== id);
}
