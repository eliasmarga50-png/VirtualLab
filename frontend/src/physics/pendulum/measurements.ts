/**
 * Returns true if the pendulum crossed vertical equilibrium (theta = 0)
 * between two consecutive angle samples.
 */
export function detectEquilibriumCrossing(prevAngleRad: number, nextAngleRad: number): boolean {
  if (!Number.isFinite(prevAngleRad) || !Number.isFinite(nextAngleRad)) {
    return false;
  }
  return (prevAngleRad > 0 && nextAngleRad <= 0) || (prevAngleRad < 0 && nextAngleRad >= 0);
}

/**
 * Counts only fully completed oscillation cycles (never incomplete cycles).
 * One full oscillation corresponds to two equilibrium crossings and a return
 * to the initial release side at t = k * T.
 */
export function countCompletedOscillations(elapsedTimeS: number, periodS: number): number {
  if (
    !Number.isFinite(elapsedTimeS) ||
    !Number.isFinite(periodS) ||
    elapsedTimeS <= 0 ||
    periodS <= 0
  ) {
    return 0;
  }
  return Math.floor(elapsedTimeS / periodS + 1e-9);
}

/**
 * Calculates experimental period T_exp = elapsedTimeS / completedOscillations.
 * Returns null if fewer than 1 full oscillation has been completed.
 */
export function calculateExperimentalPeriod(
  elapsedTimeS: number,
  completedOscillations: number
): number | null {
  const wholeCycles = Math.floor(completedOscillations);
  if (!Number.isFinite(elapsedTimeS) || elapsedTimeS <= 0 || wholeCycles < 1) {
    return null;
  }
  return elapsedTimeS / wholeCycles;
}

/**
 * Calculates percentage difference between experimental and theoretical period:
 * |T_exp - T_theory| / T_theory * 100.
 * Returns null if theoreticalPeriodS is invalid/zero or experimentalPeriodS is null.
 */
export function calculatePeriodPercentageDifference(
  experimentalPeriodS: number | null,
  theoreticalPeriodS: number
): number | null {
  if (
    experimentalPeriodS === null ||
    !Number.isFinite(experimentalPeriodS) ||
    !Number.isFinite(theoreticalPeriodS) ||
    theoreticalPeriodS <= 0
  ) {
    return null;
  }
  return (Math.abs(experimentalPeriodS - theoreticalPeriodS) / theoreticalPeriodS) * 100;
}
