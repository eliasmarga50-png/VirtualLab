import type { MeasurementRecord } from '@virtuallab/shared';
import { calculateResistance } from './ohmsLaw';

export interface LinearRegressionResult {
  slopeOhm: number;
  interceptV: number;
  rSquared: number;
  sampleCount: number;
}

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

/**
 * Computes ordinary least-squares linear regression for Voltage (y) vs Current (x).
 * The slope ΔV / ΔI represents electrical resistance in ohms (Ω).
 */
export function calculateLinearRegression(
  records: readonly MeasurementRecord[]
): LinearRegressionResult | null {
  if (records.length < 2) {
    return null;
  }

  const n = records.length;
  const meanX = records.reduce((acc, r) => acc + r.currentA, 0) / n;
  const meanY = records.reduce((acc, r) => acc + r.voltageV, 0) / n;

  let sxx = 0;
  let sxy = 0;
  let syy = 0;

  for (const r of records) {
    const dx = r.currentA - meanX;
    const dy = r.voltageV - meanY;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }

  if (sxx === 0) {
    return null;
  }

  const slopeOhm = sxy / sxx;
  const interceptV = meanY - slopeOhm * meanX;

  let ssRes = 0;
  for (const r of records) {
    const predicted = slopeOhm * r.currentA + interceptV;
    const err = r.voltageV - predicted;
    ssRes += err * err;
  }

  const rSquared = syy === 0 ? 1 : Math.max(0, Math.min(1, 1 - ssRes / syy));

  return {
    slopeOhm,
    interceptV,
    rSquared,
    sampleCount: n,
  };
}
