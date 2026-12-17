import { describe, expect, it } from 'vitest';
import {
  calculateExperimentalPeriod,
  calculatePeriodPercentageDifference,
  countCompletedOscillations,
  detectEquilibriumCrossing,
} from '../measurements';

describe('Simple Pendulum measurement calculations', () => {
  it('detects equilibrium crossings and counts only completed oscillation cycles', () => {
    expect(detectEquilibriumCrossing(0.1, -0.05)).toBe(true);
    expect(detectEquilibriumCrossing(-0.1, 0)).toBe(true);
    expect(detectEquilibriumCrossing(0.2, 0.1)).toBe(false);

    const period = 2.0;
    expect(countCompletedOscillations(0, period)).toBe(0);
    expect(countCompletedOscillations(1.9, period)).toBe(0);
    expect(countCompletedOscillations(2.0, period)).toBe(1);
    expect(countCompletedOscillations(4.5, period)).toBe(2);
  });

  it('calculates experimental period and percentage difference safely', () => {
    expect(calculateExperimentalPeriod(1.5, 0)).toBeNull();
    expect(calculateExperimentalPeriod(6.0, 3)).toBeCloseTo(2.0, 6);

    expect(calculatePeriodPercentageDifference(null, 2.0)).toBeNull();
    expect(calculatePeriodPercentageDifference(2.0, 0)).toBeNull();
    expect(calculatePeriodPercentageDifference(2.04, 2.0)).toBeCloseTo(2.0, 6);
  });
});
