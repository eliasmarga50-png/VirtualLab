import { describe, expect, it } from 'vitest';
import type { CircuitSchematic } from '../../types/circuit';
import { evaluateCircuitState } from '../circuitState';

function makeCompleteSchematic(): CircuitSchematic {
  return {
    components: [
      {
        id: 'bat',
        type: 'battery',
        label: 'Battery',
        position: { x: 120, y: 120 },
        terminals: [
          { id: 'bat-neg', componentId: 'bat', label: '-', offset: { x: -48, y: 0 } },
          { id: 'bat-pos', componentId: 'bat', label: '+', offset: { x: 48, y: 0 } },
        ],
      },
      {
        id: 'sw',
        type: 'switch',
        label: 'Switch',
        position: { x: 320, y: 120 },
        terminals: [
          { id: 'sw-a', componentId: 'sw', label: 'A', offset: { x: -48, y: 0 } },
          { id: 'sw-b', componentId: 'sw', label: 'B', offset: { x: 48, y: 0 } },
        ],
      },
      {
        id: 'amm',
        type: 'ammeter',
        label: 'Ammeter',
        position: { x: 520, y: 120 },
        terminals: [
          { id: 'amm-a', componentId: 'amm', label: 'A', offset: { x: -48, y: 0 } },
          { id: 'amm-b', componentId: 'amm', label: 'B', offset: { x: 48, y: 0 } },
        ],
      },
      {
        id: 'res',
        type: 'resistor',
        label: 'Resistor',
        position: { x: 320, y: 260 },
        terminals: [
          { id: 'res-a', componentId: 'res', label: 'A', offset: { x: -48, y: 0 } },
          { id: 'res-b', componentId: 'res', label: 'B', offset: { x: 48, y: 0 } },
        ],
      },
      {
        id: 'volt',
        type: 'voltmeter',
        label: 'Voltmeter',
        position: { x: 320, y: 360 },
        terminals: [
          { id: 'volt-a', componentId: 'volt', label: 'A', offset: { x: -48, y: 0 } },
          { id: 'volt-b', componentId: 'volt', label: 'B', offset: { x: 48, y: 0 } },
        ],
      },
    ],
    wires: [
      { id: 'w1', fromTerminalId: 'bat-pos', toTerminalId: 'sw-a' },
      { id: 'w2', fromTerminalId: 'sw-b', toTerminalId: 'amm-a' },
      { id: 'w3', fromTerminalId: 'amm-b', toTerminalId: 'res-b' },
      { id: 'w4', fromTerminalId: 'res-a', toTerminalId: 'bat-neg' },
      { id: 'w5', fromTerminalId: 'volt-a', toTerminalId: 'res-a' },
      { id: 'w6', fromTerminalId: 'volt-b', toTerminalId: 'res-b' },
    ],
  };
}

describe('evaluateCircuitState', () => {
  it('returns open-circuit when switch is open', () => {
    const state = evaluateCircuitState(makeCompleteSchematic(), {
      voltageV: 6,
      resistanceOhm: 100,
      switchClosed: false,
    });
    expect(state.status).toBe('open-circuit');
    expect(state.isCurrentFlowing).toBe(false);
  });

  it('returns closed-valid and flowing current when switch is closed with positive V and R', () => {
    const state = evaluateCircuitState(makeCompleteSchematic(), {
      voltageV: 6,
      resistanceOhm: 100,
      switchClosed: true,
    });
    expect(state.status).toBe('closed-valid');
    expect(state.isCurrentFlowing).toBe(true);
  });

  it('returns short-circuit-warning when resistance is 0 Ω on a closed circuit', () => {
    const state = evaluateCircuitState(makeCompleteSchematic(), {
      voltageV: 6,
      resistanceOhm: 0,
      switchClosed: true,
    });
    expect(state.status).toBe('short-circuit-warning');
    expect(state.isCurrentFlowing).toBe(false);
  });
});
