import { useMemo, useState } from 'react';
import type { ElectricalParameters } from '@virtuallab/shared';
import {
  createDefaultOhmsLawSchematic,
  DEFAULT_ELECTRICAL_PARAMETERS,
} from '../../circuit/defaultCircuit';
import { simulateOhmsLawCircuit } from '../../physics/simulationEngine';
import { AmmeterNode } from './AmmeterNode';
import { BatteryNode } from './BatteryNode';
import { LabWorkspace } from './LabWorkspace';
import { ResistorNode } from './ResistorNode';
import { SwitchNode } from './SwitchNode';
import { VoltmeterNode } from './VoltmeterNode';
import { WireLayer } from './WireLayer';

export function OhmsLawCircuitBench() {
  const [schematic] = useState(createDefaultOhmsLawSchematic);
  const [params, setParams] = useState<ElectricalParameters>(DEFAULT_ELECTRICAL_PARAMETERS);
  const [selectedTerminalId, setSelectedTerminalId] = useState<string | null>(null);

  const snapshot = useMemo(() => simulateOhmsLawCircuit(schematic, params), [schematic, params]);

  return (
    <LabWorkspace
      statusLabel={snapshot.statusMessage}
      onSelectComponentType={(type) => {
        if (type === 'switch') {
          setParams((prev) => ({ ...prev, switchClosed: !prev.switchClosed }));
        }
      }}
    >
      <WireLayer
        components={schematic.components}
        wires={schematic.wires}
        selectedTerminalId={selectedTerminalId}
        energized={snapshot.isCurrentFlowing}
        onSelectTerminal={(id) => setSelectedTerminalId((prev) => (prev === id ? null : id))}
      />

      {schematic.components.map((component) => {
        const { x, y } = component.position;
        switch (component.type) {
          case 'battery':
            return (
              <BatteryNode
                key={component.id}
                x={x}
                y={y}
                voltageV={snapshot.sourceEmfV}
                label={component.label}
              />
            );
          case 'resistor':
            return (
              <ResistorNode
                key={component.id}
                x={x}
                y={y}
                resistanceOhm={snapshot.reading.resistanceOhm}
                label={component.label}
              />
            );
          case 'switch':
            return (
              <SwitchNode
                key={component.id}
                x={x}
                y={y}
                closed={params.switchClosed}
                label={component.label}
                onToggle={() =>
                  setParams((prev) => ({ ...prev, switchClosed: !prev.switchClosed }))
                }
              />
            );
          case 'ammeter':
            return (
              <AmmeterNode
                key={component.id}
                x={x}
                y={y}
                currentA={snapshot.reading.currentA}
                label={component.label}
              />
            );
          case 'voltmeter':
            return (
              <VoltmeterNode
                key={component.id}
                x={x}
                y={y}
                voltageV={snapshot.reading.voltageV}
                label={component.label}
              />
            );
        }
      })}
    </LabWorkspace>
  );
}
