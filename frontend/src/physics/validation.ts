import { ELECTRICAL_BOUNDS, type ElectricalParameters } from '@virtuallab/shared';

export interface ElectricalValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateElectricalInputs(
  params: ElectricalParameters
): ElectricalValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!Number.isFinite(params.voltageV)) {
    errors.push('Voltage must be a finite number.');
  } else if (
    params.voltageV < ELECTRICAL_BOUNDS.voltageMinV ||
    params.voltageV > ELECTRICAL_BOUNDS.voltageMaxV
  ) {
    errors.push(
      `Voltage must be between ${ELECTRICAL_BOUNDS.voltageMinV} V and ${ELECTRICAL_BOUNDS.voltageMaxV} V.`
    );
  }

  if (!Number.isFinite(params.resistanceOhm)) {
    errors.push('Resistance must be a finite number.');
  } else if (
    params.resistanceOhm < ELECTRICAL_BOUNDS.resistanceMinOhm ||
    params.resistanceOhm > ELECTRICAL_BOUNDS.resistanceMaxOhm
  ) {
    errors.push(
      `Resistance must be between ${ELECTRICAL_BOUNDS.resistanceMinOhm} Ω and ${ELECTRICAL_BOUNDS.resistanceMaxOhm} Ω.`
    );
  } else if (params.resistanceOhm === 0) {
    warnings.push(
      'Zero resistance causes a short-circuit condition when the switch is closed.'
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
