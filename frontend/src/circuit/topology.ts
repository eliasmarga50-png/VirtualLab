import type { CircuitComponentType } from '@virtuallab/shared';
import type { CircuitComponentNode, CircuitSchematic, CircuitWire } from '../types/circuit';

export interface TopologyValidationResult {
  isValid: boolean;
  hasSeriesLoop: boolean;
  hasParallelVoltmeter: boolean;
  missingComponents: CircuitComponentType[];
  issues: string[];
}

const REQUIRED_TYPES: readonly CircuitComponentType[] = [
  'battery',
  'resistor',
  'switch',
  'ammeter',
  'voltmeter',
];

function buildWireAdjacency(wires: readonly CircuitWire[]): Map<string, Set<string>> {
  const adj = new Map<string, Set<string>>();
  for (const wire of wires) {
    if (!adj.has(wire.fromTerminalId)) adj.set(wire.fromTerminalId, new Set());
    if (!adj.has(wire.toTerminalId)) adj.set(wire.toTerminalId, new Set());
    adj.get(wire.fromTerminalId)?.add(wire.toTerminalId);
    adj.get(wire.toTerminalId)?.add(wire.fromTerminalId);
  }
  return adj;
}

function getWireConnectedGroup(
  startTerminalId: string,
  wireAdj: Map<string, Set<string>>
): Set<string> {
  const visited = new Set<string>();
  const queue = [startTerminalId];
  while (queue.length > 0) {
    const current = queue.shift();
    if (!current || visited.has(current)) continue;
    visited.add(current);
    const neighbors = wireAdj.get(current);
    if (neighbors) {
      for (const next of neighbors) {
        if (!visited.has(next)) queue.push(next);
      }
    }
  }
  return visited;
}

function checkSeriesLoop(
  seriesComponents: readonly CircuitComponentNode[],
  wireAdj: Map<string, Set<string>>
): boolean {
  if (seriesComponents.length < 4) {
    return false;
  }

  // Every terminal in the series loop must be wired to at least one other terminal
  for (const comp of seriesComponents) {
    for (const term of comp.terminals) {
      if ((wireAdj.get(term.id)?.size ?? 0) === 0) {
        return false;
      }
    }
  }

  // Build full graph including internal component bridges and verify all 4 components are reachable
  // even when removing any single wire-group edge (cycle check: every component has both terminals
  // connected in a single cycle).
  const internalMap = new Map<string, string>();
  for (const comp of seriesComponents) {
    internalMap.set(comp.terminals[0].id, comp.terminals[1].id);
    internalMap.set(comp.terminals[1].id, comp.terminals[0].id);
  }

  const start = seriesComponents[0]?.terminals[0].id;
  if (!start) return false;

  const visited = new Set<string>();
  const queue = [start];
  while (queue.length > 0) {
    const current = queue.shift();
    if (!current || visited.has(current)) continue;
    visited.add(current);

    const internalPeer = internalMap.get(current);
    if (internalPeer && !visited.has(internalPeer)) {
      queue.push(internalPeer);
    }

    const wiredPeers = wireAdj.get(current);
    if (wiredPeers) {
      for (const peer of wiredPeers) {
        if (internalMap.has(peer) && !visited.has(peer)) {
          queue.push(peer);
        }
      }
    }
  }

  return seriesComponents.every(
    (comp) => visited.has(comp.terminals[0].id) && visited.has(comp.terminals[1].id)
  );
}

export function validateCircuitTopology(schematic: CircuitSchematic): TopologyValidationResult {
  const byType = new Map<CircuitComponentType, CircuitComponentNode>();
  for (const comp of schematic.components) {
    if (!byType.has(comp.type)) {
      byType.set(comp.type, comp);
    }
  }

  const missingComponents = REQUIRED_TYPES.filter((type) => !byType.has(type));
  const issues: string[] = [];

  if (missingComponents.length > 0) {
    issues.push(`Missing components: ${missingComponents.join(', ')}.`);
  }

  const battery = byType.get('battery');
  const resistor = byType.get('resistor');
  const switchComp = byType.get('switch');
  const ammeter = byType.get('ammeter');
  const voltmeter = byType.get('voltmeter');

  const voltmeterTerminalIds = new Set(
    voltmeter ? [voltmeter.terminals[0].id, voltmeter.terminals[1].id] : []
  );

  // Exclude voltmeter wires when validating the main series loop
  const seriesWires = schematic.wires.filter(
    (w) => !voltmeterTerminalIds.has(w.fromTerminalId) && !voltmeterTerminalIds.has(w.toTerminalId)
  );
  const seriesWireAdj = buildWireAdjacency(seriesWires);

  const seriesComponents = [battery, switchComp, ammeter, resistor].filter(
    (c): c is CircuitComponentNode => Boolean(c)
  );

  const hasSeriesLoop =
    missingComponents.length === 0 && checkSeriesLoop(seriesComponents, seriesWireAdj);

  if (!hasSeriesLoop && missingComponents.length === 0) {
    issues.push('Battery, switch, ammeter, and resistor must form a complete series loop.');
  }

  let hasParallelVoltmeter = false;
  if (voltmeter && resistor) {
    const fullWireAdj = buildWireAdjacency(schematic.wires);
    const vGroupA = getWireConnectedGroup(voltmeter.terminals[0].id, fullWireAdj);
    const vGroupB = getWireConnectedGroup(voltmeter.terminals[1].id, fullWireAdj);

    const rLeft = resistor.terminals[0].id;
    const rRight = resistor.terminals[1].id;

    const connectsAcrossResistor =
      (vGroupA.has(rLeft) && vGroupB.has(rRight)) || (vGroupA.has(rRight) && vGroupB.has(rLeft));

    hasParallelVoltmeter = connectsAcrossResistor && !vGroupA.has(voltmeter.terminals[1].id);
  }

  if (!hasParallelVoltmeter && voltmeter && resistor) {
    issues.push('Voltmeter must be connected in parallel across the resistor.');
  }

  return {
    isValid: missingComponents.length === 0 && hasSeriesLoop && hasParallelVoltmeter,
    hasSeriesLoop,
    hasParallelVoltmeter,
    missingComponents,
    issues,
  };
}
