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
