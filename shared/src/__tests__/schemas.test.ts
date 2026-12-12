import { describe, expect, it } from 'vitest';
import {
  ELECTRICAL_BOUNDS,
  electricalParametersSchema,
  registerSchema,
  saveExperimentSessionSchema,
} from '../index.js';

describe('shared validation schemas', () => {
  it('accepts valid electrical parameters within bounds', () => {
    const parsed = electricalParametersSchema.parse({
      voltageV: 6,
      resistanceOhm: 100,
      switchClosed: true,
    });

    expect(parsed.voltageV).toBe(6);
    expect(parsed.resistanceOhm).toBe(100);
    expect(parsed.switchClosed).toBe(true);
  });

  it('rejects negative voltage or out-of-range resistance', () => {
    expect(() =>
      electricalParametersSchema.parse({
        voltageV: -1,
        resistanceOhm: 10,
        switchClosed: true,
      })
    ).toThrow();

    expect(() =>
      electricalParametersSchema.parse({
        voltageV: 5,
        resistanceOhm: ELECTRICAL_BOUNDS.resistanceMaxOhm + 1,
        switchClosed: true,
      })
    ).toThrow();
  });

  it('normalizes registration email and applies defaults', () => {
    const parsed = registerSchema.parse({
      fullName: 'Abebe Kebede',
      email: 'Abebe@Example.EDU.ET',
      password: 'secure-password-123',
    });

    expect(parsed.email).toBe('abebe@example.edu.et');
    expect(parsed.gradeLevel).toBe('10');
    expect(parsed.preferredLanguage).toBe('en');
  });

  it('validates experiment session payload', () => {
    const parsed = saveExperimentSessionSchema.parse({
      title: "Ohm's Law Trial 1",
      mode: 'constant-resistance',
      measurements: [
        {
          id: 'm1',
          voltageV: 3,
          currentA: 0.03,
          resistanceOhm: 100,
          recordedAt: '2026-12-11T12:00:00.000Z',
        },
      ],
    });

    expect(parsed.measurements).toHaveLength(1);
    expect(parsed.completed).toBe(false);
  });
});
