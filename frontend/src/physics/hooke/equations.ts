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

/**
 * Calculates spring stiffness k = F / x in N/m.
 * Returns null safely when extension is 0 m to avoid division by zero.
 */
export function calculateSpringStiffness(appliedForceN: number, extensionM: number): number | null {
  if (!Number.isFinite(appliedForceN) || !Number.isFinite(extensionM)) {
    throw new RangeError('Applied force and extension must be finite numbers.');
  }
  if (appliedForceN < 0 || extensionM < 0) {
    throw new RangeError('Applied force and extension must be non-negative.');
  }
  if (extensionM === 0) {
    return null;
  }
  return appliedForceN / extensionM;
}

/**
 * Calculates downward gravitational force F_g = m * g in newtons (N).
 */
export function calculateGravitationalForce(massKg: number, gravityMs2: number): number {
  if (!Number.isFinite(massKg) || !Number.isFinite(gravityMs2)) {
    throw new RangeError('Mass and gravity must be finite numbers.');
  }
  if (massKg < 0 || gravityMs2 <= 0) {
    throw new RangeError('Mass must be non-negative and gravity strictly positive.');
  }
  return massKg * gravityMs2;
}

/**
 * Calculates mass m = F_g / g in kilograms (kg).
 */
export function calculateMassFromForce(forceN: number, gravityMs2: number): number {
  if (!Number.isFinite(forceN) || !Number.isFinite(gravityMs2)) {
    throw new RangeError('Force and gravity must be finite numbers.');
  }
  if (forceN < 0 || gravityMs2 <= 0) {
    throw new RangeError('Force must be non-negative and gravity strictly positive.');
  }
  return forceN / gravityMs2;
}

/**
 * Calculates the spring's restoring force F_restoring = -k * x in newtons (N).
 * Negative sign indicates direction opposite to downward extension (+x).
 */
export function calculateRestoringForce(stiffnessNm: number, extensionM: number): number {
  const magnitude = calculateAppliedForce(stiffnessNm, extensionM);
  return magnitude === 0 ? 0 : -magnitude;
}
