import type { CircuitStatus } from '@virtuallab/shared';
import { Group, Line } from 'react-konva';
import type { CircuitComponentNode, CircuitWire, Point2D } from '../../types/circuit';
import { TerminalNode } from './TerminalNode';

export interface WireLayerProps {
  components: readonly CircuitComponentNode[];
  wires: readonly CircuitWire[];
  selectedTerminalId?: string | null;
  energized?: boolean;
  circuitStatus?: CircuitStatus;
  onSelectTerminal?: (terminalId: string) => void;
}

function getTerminalPositions(components: readonly CircuitComponentNode[]): Map<string, Point2D> {
  const map = new Map<string, Point2D>();
  for (const component of components) {
    for (const terminal of component.terminals) {
      map.set(terminal.id, {
        x: component.position.x + terminal.offset.x,
        y: component.position.y + terminal.offset.y,
      });
    }
  }
  return map;
}

function buildOrthogonalPoints(from: Point2D, to: Point2D): number[] {
  if (Math.abs(from.y - to.y) < 1 || Math.abs(from.x - to.x) < 1) {
    return [from.x, from.y, to.x, to.y];
  }
  const midX = (from.x + to.x) / 2;
  return [from.x, from.y, midX, from.y, midX, to.y, to.x, to.y];
}

function getWireStroke(energized: boolean, status?: CircuitStatus): string {
  if (status === 'short-circuit-warning') return '#dc2626';
  if (energized) return '#d97706';
  if (status === 'open-circuit') return '#64748b';
  return '#334155';
}

export function WireLayer({
  components,
  wires,
  selectedTerminalId = null,
  energized = false,
  circuitStatus,
  onSelectTerminal,
}: WireLayerProps) {
  const positions = getTerminalPositions(components);
  const connectedIds = new Set<string>();
  for (const wire of wires) {
    connectedIds.add(wire.fromTerminalId);
    connectedIds.add(wire.toTerminalId);
  }

  const stroke = getWireStroke(energized, circuitStatus);
  const dash = circuitStatus === 'open-circuit' ? [8, 6] : undefined;

  return (
    <Group>
      {wires.map((wire) => {
        const from = positions.get(wire.fromTerminalId);
        const to = positions.get(wire.toTerminalId);
        if (!from || !to) {
          return null;
        }
        return (
          <Line
            key={wire.id}
            points={buildOrthogonalPoints(from, to)}
            stroke={stroke}
            strokeWidth={energized ? 3.5 : 3}
            dash={dash}
            lineCap="round"
            lineJoin="round"
            listening={false}
          />
        );
      })}

      {components.flatMap((component) =>
        component.terminals.map((terminal) => {
          const pos = positions.get(terminal.id);
          if (!pos) {
            return null;
          }
          return (
            <TerminalNode
              key={terminal.id}
              x={pos.x}
              y={pos.y}
              selected={selectedTerminalId === terminal.id}
              connected={connectedIds.has(terminal.id)}
              onSelect={() => onSelectTerminal?.(terminal.id)}
            />
          );
        })
      )}
    </Group>
  );
}
