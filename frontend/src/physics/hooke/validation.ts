import { SPRING_BOUNDS } from './index';
import type { HookesLawParameters } from './types';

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
