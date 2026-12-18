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
