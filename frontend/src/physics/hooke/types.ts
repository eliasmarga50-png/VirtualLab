export type SpringLoadingMode = 'force' | 'mass';

export interface HookesLawParameters {
  /** Spring stiffness k in N/m (k > 0). */
  stiffnessNm: number;
  /** Direct downward applied force F in N (used when loadingMode === 'force'). */
  appliedForceN: number;
  /** Attached mass m in kg (used when loadingMode === 'mass'). */
  massKg: number;
  /** Gravitational acceleration g in m/s^2. */
  gravityMs2: number;
  /** Loading mode: direct force or gravitational mass. */
  loadingMode: SpringLoadingMode;
}

export interface HookesLawResult {
  stiffnessNm: number;
  appliedForceN: number;
  /** Upward spring restoring force F_restoring = -k * x (negative = upward). */
  restoringForceN: number;
  /** Downward extension x = F / k in metres (positive = downward). */
  extensionM: number;
  naturalLengthM: number;
  equilibriumPositionM: number;
  withinElasticLimit: boolean;
}

export interface HookesLawValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface IdealSpringAssumption {
  id: string;
  title: string;
  description: string;
}
