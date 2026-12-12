import type { CircuitComponentType } from '@virtuallab/shared';

export interface Point2D {
  x: number;
  y: number;
}

export interface CircuitTerminal {
  id: string;
  componentId: string;
  label: string;
  offset: Point2D;
}

export interface CircuitComponentNode {
  id: string;
  type: CircuitComponentType;
  label: string;
  position: Point2D;
  terminals: [CircuitTerminal, CircuitTerminal];
}

export interface CircuitWire {
  id: string;
  fromTerminalId: string;
  toTerminalId: string;
}

export interface CircuitSchematic {
  components: CircuitComponentNode[];
  wires: CircuitWire[];
}
