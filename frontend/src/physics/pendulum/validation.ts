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
