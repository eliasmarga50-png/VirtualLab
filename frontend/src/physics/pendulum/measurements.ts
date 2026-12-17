/**
 * Counts completed full oscillations using consistent equilibrium-crossing detection.
 * For theta(t) = theta_0 * cos(omega * t) released from rest at t = 0:
 * equilibrium (theta = 0) is crossed at t = (2k + 1) * T / 4.
 * Two equilibrium crossings (out and back) equal one full oscillation cycle.
 */
export function countCompletedOscillations(elapsedTimeS: number, periodS: number): number {
  if (!Number.isFinite(elapsedTimeS) || !Number.isFinite(periodS) || elapsedTimeS <= 0 || periodS <= 0) {
    return 0;
  }

  const crossings = Math.floor((2 * elapsedTimeS) / periodS + 0.5);
  return Math.floor(crossings / 2);
}

/**
 * Calculates experimental period T_exp = elapsedTimeS / completedOscillations.
 * Returns null if no full oscillation has been completed yet.
 */
export function calculateExperimentalPeriod(
  elapsedTimeS: number,
  completedOscillations: number
): number | null {
  if (
    !Number.isFinite(elapsedTimeS) ||
    !Number.isFinite(completedOscillations) ||
    elapsedTimeS <= 0 ||
    completedOscillations < 1
  ) {
    return null;
  }
  return elapsedTimeS / completedOscillations;
}
