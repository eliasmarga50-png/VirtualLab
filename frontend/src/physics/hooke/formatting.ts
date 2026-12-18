export function formatForceN(forceN: number): string {
  return `${forceN.toFixed(2)} N`;
}

export function formatStiffnessNm(stiffnessNm: number): string {
  return `${stiffnessNm.toFixed(1)} N/m`;
}

export function formatExtensionM(extensionM: number): string {
  return `${extensionM.toFixed(3)} m`;
}

export function formatExtensionCm(extensionM: number): string {
  return `${(extensionM * 100).toFixed(1)} cm`;
}

export function formatMassKg(massKg: number): string {
  return `${massKg.toFixed(2)} kg`;
}
