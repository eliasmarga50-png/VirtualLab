export const STANDARD_GRAVITY_MS2 = 9.81;

export const PENDULUM_BOUNDS = {
  lengthMinM: 0.1,
  lengthMaxM: 5.0,
  gravityMinMs2: 1.0,
  gravityMaxMs2: 25.0,
  angleMinDeg: -60,
  angleMaxDeg: 60,
  smallAngleLimitDeg: 15,
} as const;

export * from './assumptions';
export * from './equations';
export * from './formatting';
export * from './measurements';
export * from './simulation';
export * from './types';
export * from './validation';
