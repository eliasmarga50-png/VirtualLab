export function formatLengthM(lengthM: number): string {
  return `${lengthM.toFixed(2)} m`;
}

export function formatPeriodS(periodS: number): string {
  return `${periodS.toFixed(3)} s`;
}

export function formatFrequencyHz(frequencyHz: number): string {
  return `${frequencyHz.toFixed(3)} Hz`;
}

export function formatAngularFrequency(omegaRadS: number): string {
  return `${omegaRadS.toFixed(3)} rad/s`;
}

export function formatAngleDeg(angleDeg: number): string {
  return `${angleDeg.toFixed(1)}°`;
}

export function formatAngleRad(angleRad: number): string {
  return `${angleRad.toFixed(3)} rad`;
}
