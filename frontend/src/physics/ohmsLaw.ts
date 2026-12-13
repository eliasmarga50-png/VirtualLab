/**
 * Calculates electric potential difference (V = I * R) in volts.
 */
export function calculateVoltage(currentA: number, resistanceOhm: number): number {
  if (!Number.isFinite(currentA) || !Number.isFinite(resistanceOhm)) {
    throw new RangeError('Current and resistance must be finite numbers.');
  }
  if (currentA < 0 || resistanceOhm < 0) {
    throw new RangeError('Current and resistance must be non-negative.');
  }
  return currentA * resistanceOhm;
}

/**
 * Calculates electric current (I = V / R) in amperes.
 * Safely returns null when resistance is 0 Ω to prevent division by zero.
 */
export function calculateCurrent(voltageV: number, resistanceOhm: number): number | null {
  if (!Number.isFinite(voltageV) || !Number.isFinite(resistanceOhm)) {
    throw new RangeError('Voltage and resistance must be finite numbers.');
  }
  if (voltageV < 0 || resistanceOhm < 0) {
    throw new RangeError('Voltage and resistance must be non-negative.');
  }
  if (resistanceOhm === 0) {
    return null;
  }
  return voltageV / resistanceOhm;
}

/**
 * Calculates electrical resistance (R = V / I) in ohms.
 * Safely returns null when current is 0 A to prevent division by zero.
 */
export function calculateResistance(voltageV: number, currentA: number): number | null {
  if (!Number.isFinite(voltageV) || !Number.isFinite(currentA)) {
    throw new RangeError('Voltage and current must be finite numbers.');
  }
  if (voltageV < 0 || currentA < 0) {
    throw new RangeError('Voltage and current must be non-negative.');
  }
  if (currentA === 0) {
    return null;
  }
  return voltageV / currentA;
}
