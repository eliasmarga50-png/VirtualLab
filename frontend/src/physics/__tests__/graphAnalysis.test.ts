import type { MeasurementRecord } from '@virtuallab/shared';
import { describe, expect, it } from 'vitest';
import { measurementsToCsv, measurementsToJson } from '../../data/exportData';
import {
  calculateExperimentalResistance,
  calculateLinearRegression,
  computeMeanMeasuredResistance,
} from '../graphAnalysis';

const SAMPLE_RECORDS: readonly MeasurementRecord[] = [
  {
    id: 'r1',
    voltageV: 3,
    currentA: 0.03,
    resistanceOhm: 100,
    recordedAt: '2026-12-14T00:00:00.000Z',
  },
  {
    id: 'r2',
    voltageV: 6,
    currentA: 0.06,
    resistanceOhm: 100,
    recordedAt: '2026-12-14T00:01:00.000Z',
  },
  {
    id: 'r3',
    voltageV: 9,
    currentA: 0.09,
    resistanceOhm: 100,
    recordedAt: '2026-12-14T00:02:00.000Z',
  },
  {
    id: 'r4',
    voltageV: 12,
    currentA: 0.12,
    resistanceOhm: 100,
    recordedAt: '2026-12-14T00:03:00.000Z',
  },
];

describe('graphAnalysis and data export', () => {
  it('computes experimental resistance and mean resistance accurately', () => {
    expect(calculateExperimentalResistance(SAMPLE_RECORDS[0]!)).toBeCloseTo(100, 6);
    expect(computeMeanMeasuredResistance(SAMPLE_RECORDS)).toBeCloseTo(100, 6);
    expect(computeMeanMeasuredResistance([])).toBeNull();
  });

  it('computes linear regression slope equal to resistance with R^2 = 1 for ohmic data', () => {
    const regression = calculateLinearRegression(SAMPLE_RECORDS);
    expect(regression).not.toBeNull();
    expect(regression?.slopeOhm).toBeCloseTo(100, 6);
    expect(regression?.interceptV).toBeCloseTo(0, 6);
    expect(regression?.rSquared).toBeCloseTo(1, 6);
  });

  it('returns null for empty, single-point, or zero-variance datasets', () => {
    expect(calculateLinearRegression([])).toBeNull();
    expect(calculateLinearRegression([SAMPLE_RECORDS[0]!])).toBeNull();
    expect(calculateLinearRegression([SAMPLE_RECORDS[0]!, SAMPLE_RECORDS[0]!])).toBeNull();
  });

  it('exports measurements to CSV and JSON safely', () => {
    const csv = measurementsToCsv([
      { ...SAMPLE_RECORDS[0]!, note: 'Trial, "A"' },
      SAMPLE_RECORDS[1]!,
    ]);
    expect(csv).toContain('Index,Voltage_V,Current_A,SetResistance_Ohm');
    expect(csv).toContain('"Trial, ""A"""');

    const json = measurementsToJson(SAMPLE_RECORDS);
    expect(JSON.parse(json)).toHaveLength(4);
  });
});
