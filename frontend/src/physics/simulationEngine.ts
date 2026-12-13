import type { CircuitStatus, ElectricalParameters, SimulationReading } from '@virtuallab/shared';
import { evaluateCircuitState } from '../circuit/circuitState';
import type { CircuitSchematic } from '../types/circuit';
import { calculateCurrent } from './ohmsLaw';
import { validateElectricalInputs } from './validation';

export interface SimulationSnapshot {
  reading: SimulationReading;
  status: CircuitStatus;
  isCurrentFlowing: boolean;
  statusMessage: string;
  errors: string[];
  warnings: string[];
}

export function simulateOhmsLawCircuit(
  schematic: CircuitSchematic,
  params: ElectricalParameters
): SimulationSnapshot {
  const validation = validateElectricalInputs(params);
  if (!validation.valid) {
    return {
      reading: {
        voltageV: 0,
        currentA: 0,
        resistanceOhm: 0,
        status: 'incomplete-circuit',
        isIdealCircuit: true,
      },
      status: 'incomplete-circuit',
      isCurrentFlowing: false,
      statusMessage: validation.errors[0] ?? 'Invalid electrical parameters.',
      errors: validation.errors,
      warnings: validation.warnings,
    };
  }

  const circuitState = evaluateCircuitState(schematic, params);
  if (circuitState.status !== 'closed-valid') {
    return {
      reading: {
        voltageV: 0,
        currentA: 0,
        resistanceOhm: params.resistanceOhm,
        status: circuitState.status,
        isIdealCircuit: true,
      },
      status: circuitState.status,
      isCurrentFlowing: false,
      statusMessage: circuitState.statusMessage,
      errors: [],
      warnings: validation.warnings,
    };
  }

  const currentA = calculateCurrent(params.voltageV, params.resistanceOhm) ?? 0;

  return {
    reading: {
      voltageV: params.voltageV,
      currentA,
      resistanceOhm: params.resistanceOhm,
      status: 'closed-valid',
      isIdealCircuit: true,
    },
    status: 'closed-valid',
    isCurrentFlowing: currentA > 0,
    statusMessage: circuitState.statusMessage,
    errors: [],
    warnings: validation.warnings,
  };
}
