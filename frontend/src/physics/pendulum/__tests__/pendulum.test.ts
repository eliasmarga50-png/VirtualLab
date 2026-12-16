import { describe, expect, it } from 'vitest';
import {
  calculateAngularDisplacementRad,
  calculateAngularFrequency,
  calculateFrequency,
  calculateHorizontalPositionM,
  calculatePendulumMetrics,
  calculateTheoreticalPeriod,
  calculateVerticalPositionM,
  evaluatePendulumAtTime,
  STANDARD_GRAVITY_MS2,
} from '../index';

describe('Simple Pendulum mathematical calculations', () => {
  it('computes theoretical period T = 2π√(L/g) accurately', () => {
    // Standard 1 m pendulum on Earth: T ≈ 2.00607 s
    const period = calculateTheoreticalPeriod(1.0, STANDARD_GRAVITY_MS2);
    expect(period).toBeCloseTo(2 * Math.PI * Math.sqrt(1 / 9.81), 6);

    // Quadrupling length doubles period
    const period4m = calculateTheoreticalPeriod(4.0, STANDARD_GRAVITY_MS2);
    expect(period4m).toBeCloseTo(period * 2, 6);
  });

  it('computes angular frequency ω = √(g/L) and oscillation frequency f = 1/T', () => {
    const metrics = calculatePendulumMetrics(1.0, STANDARD_GRAVITY_MS2);
    expect(metrics.angularFrequencyRadS).toBeCloseTo(Math.sqrt(9.81), 6);
    expect(metrics.frequencyHz).toBeCloseTo(1 / metrics.periodS, 6);
    expect(calculateFrequency(2.0)).toBeCloseTo(0.5, 6);
  });

  it('computes angular displacement and bob (x, y) coordinates over a full period', () => {
    const lengthM = 1.0;
    const metrics = calculatePendulumMetrics(lengthM, STANDARD_GRAVITY_MS2);

    // At t = 0, bob is at initial angle +10°
    const start = evaluatePendulumAtTime({
      lengthM,
      initialAngleDeg: 10,
      gravityMs2: STANDARD_GRAVITY_MS2,
      timeS: 0,
    });
    expect(start.angleDeg).toBeCloseTo(10, 6);
    expect(start.bobPosition.xM).toBeCloseTo(calculateHorizontalPositionM(lengthM, start.angleRad), 6);
    expect(start.bobPosition.yM).toBeCloseTo(calculateVerticalPositionM(lengthM, start.angleRad), 6);
    expect(start.bobPosition.xM).toBeGreaterThan(0);

    // At t = T / 4, bob crosses equilibrium (angle = 0, x = 0, y = L)
    const quarter = evaluatePendulumAtTime({
      lengthM,
      initialAngleDeg: 10,
      gravityMs2: STANDARD_GRAVITY_MS2,
      timeS: metrics.periodS / 4,
    });
    expect(quarter.angleDeg).toBeCloseTo(0, 5);
    expect(quarter.bobPosition.xM).toBeCloseTo(0, 5);
    expect(quarter.bobPosition.yM).toBeCloseTo(lengthM, 5);

    // At t = T / 2, bob reaches opposite extreme (-10°)
    const half = evaluatePendulumAtTime({
      lengthM,
      initialAngleDeg: 10,
      gravityMs2: STANDARD_GRAVITY_MS2,
      timeS: metrics.periodS / 2,
    });
    expect(half.angleDeg).toBeCloseTo(-10, 5);
    expect(half.bobPosition.xM).toBeLessThan(0);
  });

  it('throws RangeError on non-positive or non-finite inputs in equation helpers', () => {
    expect(() => calculateTheoreticalPeriod(0, STANDARD_GRAVITY_MS2)).toThrow(RangeError);
    expect(() => calculateTheoreticalPeriod(-1, STANDARD_GRAVITY_MS2)).toThrow(RangeError);
    expect(() => calculateAngularFrequency(1, Number.NaN)).toThrow(RangeError);
    expect(() => calculateAngularDisplacementRad(10, 3, -0.1)).toThrow(RangeError);
  });
});
