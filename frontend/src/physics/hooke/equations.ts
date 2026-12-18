/**
 * Calculates applied force magnitude F = k * x in newtons (N).
 */
export function calculateAppliedForce(stiffnessNm: number, extensionM: number): number {
  if (!Number.isFinite(stiffnessNm) || !Number.isFinite(extensionM)) {
    throw new RangeError('Spring stiffness and extension must be finite numbers.');
  }
  if (stiffnessNm <= 0 || extensionM < 0) {
    throw new RangeError('Spring stiffness must be positive and extension non-negative.');
  }
  return stiffnessNm * extensionM;
}

/**
 * Calculates spring extension x = F / k in metres (m).
 */
export function calculateSpringExtension(appliedForceN: number, stiffnessNm: number): number {
  if (!Number.isFinite(appliedForceN) || !Number.isFinite(stiffnessNm)) {
    throw new RangeError('Applied force and spring stiffness must be finite numbers.');
  }
  if (appliedForceN < 0 || stiffnessNm <= 0) {
    throw new RangeError('Applied force must be non-negative and stiffness strictly positive.');
  }
  return appliedForceN / stiffnessNm;
}
