import type { CircuitStatus, ElectricalParameters, SimulationReading } from '@virtuallab/shared';
import { evaluateCircuitState } from '../circuit/circuitState';
import type { CircuitSchematic } from '../types/circuit';
import { calculateCurrent } from './ohmsLaw';
import { validateElectricalInputs } from './validation';

export interface SimulationSnapshot {
  reading: SimulationReading;
  sourceEmfV: number;
  status: CircuitStatus;
  isCurrentFlowing: boolean;
  statusMessage: string;
  educationalNote: string;
  errors: string[];
  warnings: string[];
}

function buildEducationalNote(status: CircuitStatus, params: ElectricalParameters): string {
  switch (status) {
    case 'open-circuit':
      return `The battery provides ${params.voltageV.toFixed(1)} V EMF, but because the switch is open, no closed path exists: current is 0 A and voltage across the resistor is 0 V.`;
    case 'short-circuit-warning':
      return 'With 0 Ω resistance in an ideal circuit, I = V / R would be unbounded. Increase resistance above 0 Ω to observe safe Ohm’s Law behavior.';
    case 'incomplete-circuit':
      return 'Connect all components in a valid series loop with the voltmeter in parallel across the resistor.';
    case 'closed-valid':
      return params.voltageV === 0
        ? 'With 0 V applied across the resistor, there is no potential difference to drive electric current (I = 0 A).'
        : 'Current is directly proportional to voltage and inversely proportional to resistance (I = V / R).';
  }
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
      sourceEmfV: 0,
      status: 'incomplete-circuit',
      isCurrentFlowing: false,
      statusMessage: validation.errors[0] ?? 'Invalid electrical parameters.',
      educationalNote: 'Adjust voltage and resistance within valid laboratory limits.',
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
      sourceEmfV: params.voltageV,
      status: circuitState.status,
      isCurrentFlowing: false,
      statusMessage: circuitState.statusMessage,
      educationalNote: buildEducationalNote(circuitState.status, params),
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
    sourceEmfV: params.voltageV,
    status: 'closed-valid',
    isCurrentFlowing: currentA > 0,
    statusMessage: circuitState.statusMessage,
    educationalNote: buildEducationalNote('closed-valid', params),
    errors: [],
    warnings: validation.warnings,
  };
}
