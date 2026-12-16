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

/**
 * Calculates oscillation frequency f = 1 / T in hertz (Hz).
 */
export function calculateFrequency(periodS: number): number {
  if (!Number.isFinite(periodS) || periodS <= 0) {
    throw new RangeError('Period must be a finite, strictly positive number.');
  }
  return 1 / periodS;
}

export function degreesToRadians(degrees: number): number {
  if (!Number.isFinite(degrees)) {
    throw new RangeError('Angle in degrees must be finite.');
  }
  return (degrees * Math.PI) / 180;
}

export function radiansToDegrees(radians: number): number {
  if (!Number.isFinite(radians)) {
    throw new RangeError('Angle in radians must be finite.');
  }
  return (radians * 180) / Math.PI;
}

/**
 * Idealized small-angle simple harmonic motion: theta(t) = theta_0 * cos(omega * t).
 */
export function calculateAngularDisplacementRad(
  initialAngleDeg: number,
  angularFrequencyRadS: number,
  timeS: number
): number {
  if (
    !Number.isFinite(initialAngleDeg) ||
    !Number.isFinite(angularFrequencyRadS) ||
    !Number.isFinite(timeS)
  ) {
    throw new RangeError('Angular displacement inputs must be finite numbers.');
  }
  if (timeS < 0 || angularFrequencyRadS <= 0) {
    throw new RangeError('Time must be non-negative and angular frequency strictly positive.');
  }
  const initialAngleRad = degreesToRadians(initialAngleDeg);
  return initialAngleRad * Math.cos(angularFrequencyRadS * timeS);
}

/**
 * Calculates horizontal bob offset x = L * sin(theta) in metres (positive = right of pivot).
 */
export function calculateHorizontalPositionM(lengthM: number, angleRad: number): number {
  if (!Number.isFinite(lengthM) || !Number.isFinite(angleRad) || lengthM <= 0) {
    throw new RangeError('Length must be positive and angle finite.');
  }
  return lengthM * Math.sin(angleRad);
}

/**
 * Calculates vertical bob distance y = L * cos(theta) in metres below the pivot.
 */
export function calculateVerticalPositionM(lengthM: number, angleRad: number): number {
  if (!Number.isFinite(lengthM) || !Number.isFinite(angleRad) || lengthM <= 0) {
    throw new RangeError('Length must be positive and angle finite.');
  }
  return lengthM * Math.cos(angleRad);
}
