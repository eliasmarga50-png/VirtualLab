import type { CircuitStatus, ElectricalParameters } from '@virtuallab/shared';
import type { CircuitSchematic } from '../types/circuit';
import { validateCircuitTopology, type TopologyValidationResult } from './topology';

export interface CircuitEvaluationState {
  status: CircuitStatus;
  isCurrentFlowing: boolean;
  topology: TopologyValidationResult;
  statusMessage: string;
}

export function evaluateCircuitState(
  schematic: CircuitSchematic,
  params: ElectricalParameters
): CircuitEvaluationState {
  const topology = validateCircuitTopology(schematic);

  if (!topology.isValid) {
    return {
      status: 'incomplete-circuit',
      isCurrentFlowing: false,
      topology,
      statusMessage: topology.issues[0] ?? 'Circuit connections are incomplete.',
    };
  }

  if (!params.switchClosed) {
    return {
      status: 'open-circuit',
      isCurrentFlowing: false,
      topology,
      statusMessage: 'Switch is open — no current flows through the circuit.',
    };
  }

  if (params.resistanceOhm === 0) {
    return {
      status: 'short-circuit-warning',
      isCurrentFlowing: false,
      topology,
      statusMessage:
        'Zero resistance detected — increase resistance above 0 Ω to avoid a short circuit.',
    };
  }

  return {
    status: 'closed-valid',
    isCurrentFlowing: params.voltageV > 0,
    topology,
    statusMessage:
      params.voltageV > 0
        ? 'Circuit closed — current is flowing.'
        : 'Circuit closed at 0 V — increase battery voltage to drive current.',
  };
}
