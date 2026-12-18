import {
  calculateGravitationalForce,
  calculateRestoringForce,
  calculateSpringExtension,
} from './equations';
import { SPRING_BOUNDS } from './index';
import type { HookesLawParameters, HookesLawResult } from './types';

/**
 * Sign convention for the vertical spring laboratory:
 * - Downward extension x is positive (x >= 0 m).
 * - Downward applied/gravitational load F is positive (F >= 0 N).
 * - Upward spring restoring force F_restoring = -k * x is negative (<= 0 N).
 */
export function resolveAppliedForceN(params: HookesLawParameters): number {
  return params.loadingMode === 'mass'
    ? calculateGravitationalForce(params.massKg, params.gravityMs2)
    : params.appliedForceN;
}

export function evaluateSpringEquilibrium(params: HookesLawParameters): HookesLawResult {
  const appliedForceN = resolveAppliedForceN(params);
  const extensionM = calculateSpringExtension(appliedForceN, params.stiffnessNm);
  const restoringForceN = calculateRestoringForce(params.stiffnessNm, extensionM);
  const naturalLengthM = SPRING_BOUNDS.naturalLengthM;

  return {
    stiffnessNm: params.stiffnessNm,
    appliedForceN,
    restoringForceN,
    extensionM,
    naturalLengthM,
    equilibriumPositionM: naturalLengthM + extensionM,
    withinElasticLimit: extensionM <= SPRING_BOUNDS.elasticLimitExtensionM,
  };
}
