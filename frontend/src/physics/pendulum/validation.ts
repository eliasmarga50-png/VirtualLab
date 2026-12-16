import { PENDULUM_BOUNDS } from './index';
import type { PendulumParameters, PendulumValidationResult } from './types';

export function validatePendulumLength(lengthM: number): string | null {
  if (!Number.isFinite(lengthM) || lengthM <= 0) {
    return 'Pendulum length must be a finite, strictly positive number.';
  }
  if (lengthM < PENDULUM_BOUNDS.lengthMinM || lengthM > PENDULUM_BOUNDS.lengthMaxM) {
    return `Pendulum length must be between ${PENDULUM_BOUNDS.lengthMinM} m and ${PENDULUM_BOUNDS.lengthMaxM} m.`;
  }
  return null;
}

export function validateGravity(gravityMs2: number): string | null {
  if (!Number.isFinite(gravityMs2) || gravityMs2 <= 0) {
    return 'Gravitational acceleration must be a finite, strictly positive number.';
  }
  if (gravityMs2 < PENDULUM_BOUNDS.gravityMinMs2 || gravityMs2 > PENDULUM_BOUNDS.gravityMaxMs2) {
    return `Gravitational acceleration must be between ${PENDULUM_BOUNDS.gravityMinMs2} m/s² and ${PENDULUM_BOUNDS.gravityMaxMs2} m/s².`;
  }
  return null;
}

export function validateInitialAngle(initialAngleDeg: number): {
  error: string | null;
  warning: string | null;
} {
  if (!Number.isFinite(initialAngleDeg)) {
    return { error: 'Initial angular displacement must be a finite number.', warning: null };
  }
  if (
    initialAngleDeg < PENDULUM_BOUNDS.angleMinDeg ||
    initialAngleDeg > PENDULUM_BOUNDS.angleMaxDeg
  ) {
    return {
      error: `Initial angle must be between ${PENDULUM_BOUNDS.angleMinDeg}° and ${PENDULUM_BOUNDS.angleMaxDeg}°.`,
      warning: null,
    };
  }
  if (Math.abs(initialAngleDeg) > PENDULUM_BOUNDS.smallAngleLimitDeg) {
    return {
      error: null,
      warning: `Angles above ${PENDULUM_BOUNDS.smallAngleLimitDeg}° exceed the small-angle approximation (sin θ ≈ θ), making T = 2π√(L/g) less accurate.`,
    };
  }
  return { error: null, warning: null };
}

export function validatePendulumParameters(
  params: PendulumParameters
): PendulumValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const lengthErr = validatePendulumLength(params.lengthM);
  if (lengthErr) errors.push(lengthErr);

  const gravityErr = validateGravity(params.gravityMs2);
  if (gravityErr) errors.push(gravityErr);

  const angleCheck = validateInitialAngle(params.initialAngleDeg);
  if (angleCheck.error) errors.push(angleCheck.error);
  if (angleCheck.warning) warnings.push(angleCheck.warning);

  if (!Number.isFinite(params.timeS) || params.timeS < 0) {
    errors.push('Simulation time must be a finite, non-negative number.');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
