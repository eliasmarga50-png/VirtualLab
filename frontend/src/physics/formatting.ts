export function roundToPrecision(value: number, decimals = 4): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function formatVoltage(voltageV: number): string {
  return `${roundToPrecision(voltageV, 2).toFixed(2)} V`;
}

export function formatCurrent(currentA: number, autoUnit = false): string {
  const safe = Math.max(0, roundToPrecision(currentA, 4));
  if (autoUnit && safe > 0 && safe < 0.1) {
    return `${(safe * 1000).toFixed(1)} mA`;
  }
  return `${safe.toFixed(3)} A`;
}

export function formatResistance(resistanceOhm: number): string {
  return `${roundToPrecision(resistanceOhm, 1).toFixed(1)} Ω`;
}
