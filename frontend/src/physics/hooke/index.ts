export const SPRING_STANDARD_GRAVITY_MS2 = 9.81;

export const SPRING_BOUNDS = {
  stiffnessMinNm: 5,
  stiffnessMaxNm: 200,
  appliedForceMinN: 0,
  appliedForceMaxN: 50,
  massMinKg: 0,
  massMaxKg: 5,
  gravityMinMs2: 1.0,
  gravityMaxMs2: 25.0,
  naturalLengthM: 0.3,
  elasticLimitExtensionM: 0.4,
} as const;

export * from './assumptions';
export * from './equations';
export * from './formatting';
export * from './simulation';
export * from './types';
export * from './validation';
