/**
 * Calculates theoretical simple pendulum period T = 2 * pi * sqrt(L / g) in seconds.
 */
export function calculateTheoreticalPeriod(lengthM: number, gravityMs2: number): number {
  if (!Number.isFinite(lengthM) || !Number.isFinite(gravityMs2)) {
    throw new RangeError('Pendulum length and gravity must be finite numbers.');
  }
  if (lengthM <= 0 || gravityMs2 <= 0) {
    throw new RangeError('Pendulum length and gravity must be strictly positive.');
  }
  return 2 * Math.PI * Math.sqrt(lengthM / gravityMs2);
}

/**
 * Calculates angular frequency omega = sqrt(g / L) in rad/s.
 */
export function calculateAngularFrequency(lengthM: number, gravityMs2: number): number {
  if (!Number.isFinite(lengthM) || !Number.isFinite(gravityMs2)) {
    throw new RangeError('Pendulum length and gravity must be finite numbers.');
  }
  if (lengthM <= 0 || gravityMs2 <= 0) {
    throw new RangeError('Pendulum length and gravity must be strictly positive.');
  }
  return Math.sqrt(gravityMs2 / lengthM);
}
