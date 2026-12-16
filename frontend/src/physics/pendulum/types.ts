export interface PendulumParameters {
  /** String length in metres (L > 0). */
  lengthM: number;
  /** Initial angular displacement from vertical equilibrium in degrees. */
  initialAngleDeg: number;
  /** Gravitational acceleration in m/s^2 (default 9.81 m/s^2). */
  gravityMs2: number;
  /** Elapsed simulation time in seconds (t >= 0). */
  timeS: number;
}

export interface PendulumPosition {
  /** Horizontal offset from pivot in metres (positive = right). */
  xM: number;
  /** Vertical distance below pivot in metres (positive = downward). */
  yM: number;
}

export interface PendulumMetrics {
  periodS: number;
  frequencyHz: number;
  angularFrequencyRadS: number;
}

export interface PendulumSimulationState {
  timeS: number;
  angleRad: number;
  angleDeg: number;
  bobPosition: PendulumPosition;
  metrics: PendulumMetrics;
}

export interface PendulumValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface IdealPendulumAssumption {
  id: string;
  title: string;
  description: string;
}
