import {
  calculateAngularDisplacementRad,
  calculateAngularFrequency,
  calculateFrequency,
  calculateHorizontalPositionM,
  calculateTheoreticalPeriod,
  calculateVerticalPositionM,
  radiansToDegrees,
} from './equations';
import type { PendulumMetrics, PendulumParameters, PendulumSimulationState } from './types';

export function calculatePendulumMetrics(lengthM: number, gravityMs2: number): PendulumMetrics {
  const periodS = calculateTheoreticalPeriod(lengthM, gravityMs2);
  const angularFrequencyRadS = calculateAngularFrequency(lengthM, gravityMs2);
  const frequencyHz = calculateFrequency(periodS);

  return {
    periodS,
    frequencyHz,
    angularFrequencyRadS,
  };
}

export function evaluatePendulumAtTime(params: PendulumParameters): PendulumSimulationState {
  const metrics = calculatePendulumMetrics(params.lengthM, params.gravityMs2);
  const angleRad = calculateAngularDisplacementRad(
    params.initialAngleDeg,
    metrics.angularFrequencyRadS,
    params.timeS
  );

  return {
    timeS: params.timeS,
    angleRad,
    angleDeg: radiansToDegrees(angleRad),
    bobPosition: {
      xM: calculateHorizontalPositionM(params.lengthM, angleRad),
      yM: calculateVerticalPositionM(params.lengthM, angleRad),
    },
    metrics,
  };
}
