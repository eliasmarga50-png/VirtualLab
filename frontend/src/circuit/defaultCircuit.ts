import type { ElectricalParameters } from '@virtuallab/shared';
import type { CircuitSchematic } from '../types/circuit';

export const DEFAULT_ELECTRICAL_PARAMETERS: ElectricalParameters = {
  voltageV: 6,
  resistanceOhm: 100,
  switchClosed: true,
};

export function createDefaultOhmsLawSchematic(): CircuitSchematic {
  return {
    components: [
      {
        id: 'battery-1',
        type: 'battery',
        label: 'DC Battery',
        position: { x: 140, y: 110 },
        terminals: [
          { id: 'bat-neg', componentId: 'battery-1', label: '-', offset: { x: -48, y: 0 } },
          { id: 'bat-pos', componentId: 'battery-1', label: '+', offset: { x: 48, y: 0 } },
        ],
      },
      {
        id: 'switch-1',
        type: 'switch',
        label: 'Switch',
        position: { x: 350, y: 110 },
        terminals: [
          { id: 'sw-a', componentId: 'switch-1', label: 'A', offset: { x: -48, y: 0 } },
          { id: 'sw-b', componentId: 'switch-1', label: 'B', offset: { x: 48, y: 0 } },
        ],
      },
      {
        id: 'ammeter-1',
        type: 'ammeter',
        label: 'Ammeter',
        position: { x: 560, y: 110 },
        terminals: [
          { id: 'amm-a', componentId: 'ammeter-1', label: 'A', offset: { x: -48, y: 0 } },
          { id: 'amm-b', componentId: 'ammeter-1', label: 'B', offset: { x: 48, y: 0 } },
        ],
      },
      {
        id: 'resistor-1',
        type: 'resistor',
        label: 'Resistor',
        position: { x: 350, y: 245 },
        terminals: [
          { id: 'res-a', componentId: 'resistor-1', label: 'A', offset: { x: -48, y: 0 } },
          { id: 'res-b', componentId: 'resistor-1', label: 'B', offset: { x: 48, y: 0 } },
        ],
      },
      {
        id: 'voltmeter-1',
        type: 'voltmeter',
        label: 'Voltmeter',
        position: { x: 350, y: 355 },
        terminals: [
          { id: 'volt-a', componentId: 'voltmeter-1', label: 'A', offset: { x: -48, y: 0 } },
          { id: 'volt-b', componentId: 'voltmeter-1', label: 'B', offset: { x: 48, y: 0 } },
        ],
      },
    ],
    wires: [
      { id: 'wire-1', fromTerminalId: 'bat-pos', toTerminalId: 'sw-a' },
      { id: 'wire-2', fromTerminalId: 'sw-b', toTerminalId: 'amm-a' },
      { id: 'wire-3', fromTerminalId: 'amm-b', toTerminalId: 'res-b' },
      { id: 'wire-4', fromTerminalId: 'res-a', toTerminalId: 'bat-neg' },
      { id: 'wire-5', fromTerminalId: 'volt-a', toTerminalId: 'res-a' },
      { id: 'wire-6', fromTerminalId: 'volt-b', toTerminalId: 'res-b' },
    ],
  };
}
