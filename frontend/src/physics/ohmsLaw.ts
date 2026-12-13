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
