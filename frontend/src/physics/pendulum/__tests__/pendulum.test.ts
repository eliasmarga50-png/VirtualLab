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
  formatAngleDeg,
  formatAngleRad,
  formatAngularFrequency,
  formatFrequencyHz,
  formatLengthM,
  formatPeriodS,
  IDEAL_PENDULUM_ASSUMPTIONS,
  PENDULUM_BOUNDS,
  SMALL_ANGLE_APPROXIMATION_NOTE,
  STANDARD_GRAVITY_MS2,
  validatePendulumParameters,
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
    expect(start.bobPosition.xM).toBeCloseTo(
      calculateHorizontalPositionM(lengthM, start.angleRad),
      6
    );
    expect(start.bobPosition.yM).toBeCloseTo(
      calculateVerticalPositionM(lengthM, start.angleRad),
      6
    );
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

  it('validates parameter bounds and emits small-angle warning above 15 degrees', () => {
    const validSmall = validatePendulumParameters({
      lengthM: 1.5,
      initialAngleDeg: 10,
      gravityMs2: STANDARD_GRAVITY_MS2,
      timeS: 0,
    });
    expect(validSmall.valid).toBe(true);
    expect(validSmall.errors).toHaveLength(0);
    expect(validSmall.warnings).toHaveLength(0);

    const largeAngle = validatePendulumParameters({
      lengthM: 1.5,
      initialAngleDeg: 30,
      gravityMs2: STANDARD_GRAVITY_MS2,
      timeS: 0,
    });
    expect(largeAngle.valid).toBe(true);
    expect(largeAngle.warnings).toHaveLength(1);

    const invalid = validatePendulumParameters({
      lengthM: 0,
      initialAngleDeg: PENDULUM_BOUNDS.angleMaxDeg + 5,
      gravityMs2: -9.8,
      timeS: -1,
    });
    expect(invalid.valid).toBe(false);
    expect(invalid.errors).toHaveLength(4);
  });

  it('formats pendulum quantities with SI units and exposes ideal assumptions', () => {
    expect(formatLengthM(1.5)).toBe('1.50 m');
    expect(formatPeriodS(2.0061)).toBe('2.006 s');
    expect(formatFrequencyHz(0.5)).toBe('0.500 Hz');
    expect(formatAngularFrequency(3.1321)).toBe('3.132 rad/s');
    expect(formatAngleDeg(15)).toBe('15.0°');
    expect(formatAngleRad(0.2618)).toBe('0.262 rad');
    expect(SMALL_ANGLE_APPROXIMATION_NOTE).toContain('±15°');
    expect(IDEAL_PENDULUM_ASSUMPTIONS.length).toBeGreaterThanOrEqual(4);
  });
});
