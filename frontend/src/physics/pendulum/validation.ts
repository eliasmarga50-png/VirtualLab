import { PENDULUM_BOUNDS } from './index';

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
