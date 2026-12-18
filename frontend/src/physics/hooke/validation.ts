import { calculateGravitationalForce, calculateSpringExtension } from './equations';
import { SPRING_BOUNDS } from './index';
import type { HookesLawParameters, HookesLawValidationResult } from './types';

export function validateSpringStiffness(stiffnessNm: number): string | null {
  if (!Number.isFinite(stiffnessNm) || stiffnessNm <= 0) {
    return 'Spring stiffness k must be a finite, strictly positive number.';
  }
  if (
    stiffnessNm < SPRING_BOUNDS.stiffnessMinNm ||
    stiffnessNm > SPRING_BOUNDS.stiffnessMaxNm
  ) {
    return `Spring stiffness must be between ${SPRING_BOUNDS.stiffnessMinNm} N/m and ${SPRING_BOUNDS.stiffnessMaxNm} N/m.`;
  }
  return null;
}

export function validateSpringLoad(params: HookesLawParameters): string | null {
  if (!Number.isFinite(params.gravityMs2) || params.gravityMs2 <= 0) {
    return 'Gravitational acceleration must be a finite, strictly positive number.';
  }
  if (
    params.gravityMs2 < SPRING_BOUNDS.gravityMinMs2 ||
    params.gravityMs2 > SPRING_BOUNDS.gravityMaxMs2
  ) {
    return `Gravitational acceleration must be between ${SPRING_BOUNDS.gravityMinMs2} m/s² and ${SPRING_BOUNDS.gravityMaxMs2} m/s².`;
  }

  if (params.loadingMode === 'mass') {
    if (!Number.isFinite(params.massKg) || params.massKg < SPRING_BOUNDS.massMinKg) {
      return `Attached mass must be at least ${SPRING_BOUNDS.massMinKg} kg.`;
    }
    if (params.massKg > SPRING_BOUNDS.massMaxKg) {
      return `Attached mass must be between ${SPRING_BOUNDS.massMinKg} kg and ${SPRING_BOUNDS.massMaxKg} kg.`;
    }
    return null;
  }

  if (!Number.isFinite(params.appliedForceN) || params.appliedForceN < SPRING_BOUNDS.appliedForceMinN) {
    return `Applied force must be at least ${SPRING_BOUNDS.appliedForceMinN} N.`;
  }
  if (params.appliedForceN > SPRING_BOUNDS.appliedForceMaxN) {
    return `Applied force must be between ${SPRING_BOUNDS.appliedForceMinN} N and ${SPRING_BOUNDS.appliedForceMaxN} N.`;
  }
  return null;
}

export function validateHookesLawParameters(
  params: HookesLawParameters
): HookesLawValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const stiffnessErr = validateSpringStiffness(params.stiffnessNm);
  if (stiffnessErr) errors.push(stiffnessErr);

  const loadErr = validateSpringLoad(params);
  if (loadErr) errors.push(loadErr);

  if (errors.length === 0) {
    const forceN =
      params.loadingMode === 'mass'
        ? calculateGravitationalForce(params.massKg, params.gravityMs2)
        : params.appliedForceN;
    const extensionM = calculateSpringExtension(forceN, params.stiffnessNm);

    if (extensionM === 0) {
      warnings.push('Zero applied load produces 0.000 m extension (unloaded natural length).');
    } else if (extensionM > SPRING_BOUNDS.elasticLimitExtensionM) {
      warnings.push(
        `Extension (${extensionM.toFixed(3)} m) exceeds the simulated linear elastic limit (${SPRING_BOUNDS.elasticLimitExtensionM} m); real springs may deform permanently.`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
