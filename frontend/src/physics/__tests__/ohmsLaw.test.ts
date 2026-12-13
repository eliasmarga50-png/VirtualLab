import { describe, expect, it } from 'vitest';
import { createDefaultOhmsLawSchematic } from '../../circuit/defaultCircuit';
import { IDEAL_CIRCUIT_ASSUMPTIONS } from '../assumptions';
import { formatCurrent, formatResistance, formatVoltage, roundToPrecision } from '../formatting';
import { calculateCurrent, calculateResistance, calculateVoltage } from '../ohmsLaw';
import { simulateOhmsLawCircuit } from '../simulationEngine';
import { validateElectricalInputs } from '../validation';

describe('Ohm’s Law pure physics functions', () => {
  it('computes V = I * R accurately', () => {
    expect(calculateVoltage(0.5, 24)).toBeCloseTo(12, 6);
    expect(calculateVoltage(0, 100)).toBe(0);
  });

  it('computes I = V / R and guards against zero resistance', () => {
    expect(calculateCurrent(12, 100)).toBeCloseTo(0.12, 6);
    expect(calculateCurrent(0, 100)).toBe(0);
    expect(calculateCurrent(12, 0)).toBeNull();
  });

  it('computes R = V / I and guards against zero current', () => {
    expect(calculateResistance(9, 0.09)).toBeCloseTo(100, 6);
    expect(calculateResistance(9, 0)).toBeNull();
  });

  it('throws on negative or non-finite inputs', () => {
    expect(() => calculateVoltage(-1, 10)).toThrow(RangeError);
    expect(() => calculateCurrent(Number.NaN, 10)).toThrow(RangeError);
    expect(() => calculateResistance(5, -0.1)).toThrow(RangeError);
  });

  it('validates bounds and flags zero resistance warning', () => {
    expect(
      validateElectricalInputs({ voltageV: 12, resistanceOhm: 100, switchClosed: true }).valid
    ).toBe(true);
    expect(
      validateElectricalInputs({ voltageV: -2, resistanceOhm: 100, switchClosed: true }).valid
    ).toBe(false);
    expect(
      validateElectricalInputs({ voltageV: 30, resistanceOhm: 100, switchClosed: true }).valid
    ).toBe(false);

    const zeroRes = validateElectricalInputs({ voltageV: 6, resistanceOhm: 0, switchClosed: true });
    expect(zeroRes.valid).toBe(true);
    expect(zeroRes.warnings).toHaveLength(1);
  });

  it('simulates open-circuit, zero-voltage, and closed-circuit states', () => {
    const schematic = createDefaultOhmsLawSchematic();

    const openSnapshot = simulateOhmsLawCircuit(schematic, {
      voltageV: 9,
      resistanceOhm: 150,
      switchClosed: false,
    });
    expect(openSnapshot.status).toBe('open-circuit');
    expect(openSnapshot.reading.currentA).toBe(0);
    expect(openSnapshot.reading.voltageV).toBe(0);
    expect(openSnapshot.sourceEmfV).toBe(9);

    const zeroVoltSnapshot = simulateOhmsLawCircuit(schematic, {
      voltageV: 0,
      resistanceOhm: 150,
      switchClosed: true,
    });
    expect(zeroVoltSnapshot.status).toBe('closed-valid');
    expect(zeroVoltSnapshot.reading.currentA).toBe(0);
    expect(zeroVoltSnapshot.isCurrentFlowing).toBe(false);

    const closedSnapshot = simulateOhmsLawCircuit(schematic, {
      voltageV: 9,
      resistanceOhm: 150,
      switchClosed: true,
    });
    expect(closedSnapshot.status).toBe('closed-valid');
    expect(closedSnapshot.reading.currentA).toBeCloseTo(0.06, 6);
    expect(closedSnapshot.reading.isIdealCircuit).toBe(true);
  });

  it('formats measurements and exposes ideal circuit assumptions', () => {
    expect(roundToPrecision(0.123456, 3)).toBe(0.123);
    expect(formatVoltage(6)).toBe('6.00 V');
    expect(formatCurrent(0.06, true)).toBe('60.0 mA');
    expect(formatCurrent(0.25, true)).toBe('0.250 A');
    expect(formatResistance(100)).toBe('100.0 Ω');
    expect(IDEAL_CIRCUIT_ASSUMPTIONS.length).toBeGreaterThanOrEqual(4);
  });
});
