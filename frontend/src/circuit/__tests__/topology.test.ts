import { describe, expect, it } from 'vitest';
import type { CircuitSchematic } from '../../types/circuit';
import { validateCircuitTopology } from '../topology';

function makeValidSchematic(): CircuitSchematic {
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

describe('validateCircuitTopology', () => {
  it('accepts a valid series loop with parallel voltmeter across resistor', () => {
    const result = validateCircuitTopology(makeValidSchematic());
    expect(result.isValid).toBe(true);
    expect(result.hasSeriesLoop).toBe(true);
    expect(result.hasParallelVoltmeter).toBe(true);
    expect(result.issues).toHaveLength(0);
  });

  it('detects broken series loop when a series wire is removed', () => {
    const schematic = makeValidSchematic();
    schematic.wires = schematic.wires.filter((w) => w.id !== 'w2');

    const result = validateCircuitTopology(schematic);
    expect(result.isValid).toBe(false);
    expect(result.hasSeriesLoop).toBe(false);
  });

  it('detects missing parallel voltmeter connection', () => {
    const schematic = makeValidSchematic();
    schematic.wires = schematic.wires.filter((w) => w.id !== 'w6');

    const result = validateCircuitTopology(schematic);
    expect(result.isValid).toBe(false);
    expect(result.hasParallelVoltmeter).toBe(false);
  });
});
