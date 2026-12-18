import { SPRING_BOUNDS } from './index';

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
