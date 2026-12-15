import { Layer, Rect, Stage, Text } from 'react-konva';
import type { CircuitComponentType } from '@virtuallab/shared';
import type { ReactNode } from 'react';
import './LabWorkspace.css';

export interface LabWorkspaceProps {
  width?: number;
  height?: number;
  statusLabel?: string;
  onSelectComponentType?: (type: CircuitComponentType) => void;
  children?: ReactNode;
}

const PALETTE_ITEMS: ReadonlyArray<{ type: CircuitComponentType; label: string; symbol: string }> =
  [
    { type: 'battery', label: 'DC Battery', symbol: '+/-' },
    { type: 'resistor', label: 'Resistor', symbol: 'R' },
    { type: 'switch', label: 'Switch', symbol: 'S' },
    { type: 'ammeter', label: 'Ammeter', symbol: 'A' },
    { type: 'voltmeter', label: 'Voltmeter', symbol: 'V' },
  ];

export function LabWorkspace({
  width = 720,
  height = 420,
  statusLabel = 'Workspace Ready',
  onSelectComponentType,
  children,
}: LabWorkspaceProps) {
  return (
    <section className="lab-workspace" aria-label="Circuit laboratory workspace">
      <aside className="lab-palette" aria-label="Component selection panel">
        <h2>Components</h2>
        <ul className="lab-palette-list">
          {PALETTE_ITEMS.map((item) => (
            <li key={item.type}>
              <button
                type="button"
                className="lab-palette-item"
                onClick={() => onSelectComponentType?.(item.type)}
              >
                <span>{item.label}</span>
                <strong>{item.symbol}</strong>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="lab-canvas-card">
        <div className="lab-canvas-header">
          <h2>Interactive Circuit Bench</h2>
          <span role="status" aria-live="polite">
            {statusLabel}
          </span>
        </div>

        <div
          className="lab-canvas-stage"
          role="img"
          aria-label={`Circuit diagram: ${statusLabel}`}
        >
          <Stage width={width} height={height}>
            <Layer>
              <Rect x={0} y={0} width={width} height={height} fill="#f8fafc" />
              {!children && (
                <Text
                  x={24}
                  y={24}
                  text="Ohm's Law Circuit Bench — Select or assemble circuit components"
                  fontSize={14}
                  fill="#475569"
                />
              )}
              {children}
            </Layer>
          </Stage>
        </div>
      </div>
    </section>
  );
}
