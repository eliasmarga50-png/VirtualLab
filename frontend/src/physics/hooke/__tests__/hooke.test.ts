import { describe, expect, it } from 'vitest';
import {
  calculateAppliedForce,
  calculateGravitationalForce,
  calculateMassFromForce,
  calculateRestoringForce,
  calculateSpringExtension,
  calculateSpringStiffness,
  evaluateSpringEquilibrium,
  SPRING_STANDARD_GRAVITY_MS2,
} from '../index';

describe('Hooke’s Law mathematical calculations', () => {
  it('computes F = kx, x = F/k, and k = F/x accurately', () => {
    expect(calculateAppliedForce(50, 0.2)).toBeCloseTo(10, 6);
    expect(calculateSpringExtension(10, 50)).toBeCloseTo(0.2, 6);
    expect(calculateSpringStiffness(10, 0.2)).toBeCloseTo(50, 6);
    expect(calculateSpringStiffness(0, 0)).toBeNull();
  });

  it('computes gravitational loading F_g = mg and restoring force sign convention', () => {
    const forceN = calculateGravitationalForce(2.0, SPRING_STANDARD_GRAVITY_MS2);
    expect(forceN).toBeCloseTo(19.62, 6);
    expect(calculateMassFromForce(forceN, SPRING_STANDARD_GRAVITY_MS2)).toBeCloseTo(2.0, 6);

    expect(calculateRestoringForce(50, 0.2)).toBeCloseTo(-10, 6);
    expect(calculateRestoringForce(50, 0)).toBe(0);
  });

  it('evaluates vertical spring equilibrium in both force and mass loading modes', () => {
    const forceMode = evaluateSpringEquilibrium({
      stiffnessNm: 50,
      appliedForceN: 10,
      massKg: 0,
      gravityMs2: SPRING_STANDARD_GRAVITY_MS2,
      loadingMode: 'force',
    });
    expect(forceMode.appliedForceN).toBeCloseTo(10, 6);
    expect(forceMode.restoringForceN).toBeCloseTo(-10, 6);
    expect(forceMode.extensionM).toBeCloseTo(0.2, 6);
    expect(forceMode.equilibriumPositionM).toBeCloseTo(forceMode.naturalLengthM + 0.2, 6);
    expect(forceMode.withinElasticLimit).toBe(true);

    const massMode = evaluateSpringEquilibrium({
      stiffnessNm: 100,
      appliedForceN: 0,
      massKg: 2.0,
      gravityMs2: 10,
      loadingMode: 'mass',
    });
    expect(massMode.appliedForceN).toBeCloseTo(20, 6);
    expect(massMode.extensionM).toBeCloseTo(0.2, 6);
  });

  it('throws RangeError on invalid stiffness, negative force/extension, or non-finite inputs', () => {
    expect(() => calculateAppliedForce(0, 0.2)).toThrow(RangeError);
    expect(() => calculateSpringExtension(-5, 50)).toThrow(RangeError);
    expect(() => calculateSpringStiffness(10, -0.1)).toThrow(RangeError);
    expect(() => calculateGravitationalForce(1, Number.NaN)).toThrow(RangeError);
  });
});
