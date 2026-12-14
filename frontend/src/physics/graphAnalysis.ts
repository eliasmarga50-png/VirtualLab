import type { MeasurementRecord } from '@virtuallab/shared';
import { calculateResistance } from './ohmsLaw';

export function calculateExperimentalResistance(record: MeasurementRecord): number | null {
  return calculateResistance(record.voltageV, record.currentA);
}

export function computeMeanMeasuredResistance(
  records: readonly MeasurementRecord[]
): number | null {
  const valid = records
    .map(calculateExperimentalResistance)
    .filter((value): value is number => value !== null && Number.isFinite(value));

  if (valid.length === 0) {
    return null;
  }

  const sum = valid.reduce((acc, value) => acc + value, 0);
  return sum / valid.length;
}
