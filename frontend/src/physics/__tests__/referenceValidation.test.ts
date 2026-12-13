import { describe, expect, it } from 'vitest';
import { createDefaultOhmsLawSchematic } from '../../circuit/defaultCircuit';
import { simulateOhmsLawCircuit } from '../simulationEngine';

interface ReferenceCase {
  voltageV: number;
  resistanceOhm: number;
  expectedCurrentA: number;
}

/**
 * Independently calculated Ohm's Law reference dataset (I = V / R)
 * for secondary-school laboratory ranges.
 */
const REFERENCE_CASES: readonly ReferenceCase[] = [
  { voltageV: 1.5, resistanceOhm: 10, expectedCurrentA: 0.15 },
  { voltageV: 3.0, resistanceOhm: 10, expectedCurrentA: 0.3 },
  { voltageV: 6.0, resistanceOhm: 100, expectedCurrentA: 0.06 },
  { voltageV: 9.0, resistanceOhm: 150, expectedCurrentA: 0.06 },
  { voltageV: 12.0, resistanceOhm: 240, expectedCurrentA: 0.05 },
  { voltageV: 18.0, resistanceOhm: 45, expectedCurrentA: 0.4 },
  { voltageV: 24.0, resistanceOhm: 1000, expectedCurrentA: 0.024 },
];

describe('Ohm’s Law reference dataset validation', () => {
  it.each(REFERENCE_CASES)(
    'matches I = V/R for V=$voltageV V and R=$resistanceOhm Ω',
    ({ voltageV, resistanceOhm, expectedCurrentA }) => {
      const schematic = createDefaultOhmsLawSchematic();
      const snapshot = simulateOhmsLawCircuit(schematic, {
        voltageV,
        resistanceOhm,
        switchClosed: true,
      });

      expect(snapshot.status).toBe('closed-valid');
      expect(snapshot.reading.voltageV).toBeCloseTo(voltageV, 6);
      expect(snapshot.reading.currentA).toBeCloseTo(expectedCurrentA, 6);
    }
  );
});
