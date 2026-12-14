import type { TopologyValidationResult } from '../../circuit/topology';

export interface GuidedAssemblyChecklistProps {
  topology: TopologyValidationResult;
  switchClosed: boolean;
}

export function GuidedAssemblyChecklist({ topology, switchClosed }: GuidedAssemblyChecklistProps) {
  const checks = [
    {
      id: 'components',
      label: 'All 5 components placed (Battery, Switch, Ammeter, Resistor, Voltmeter)',
      done: topology.missingComponents.length === 0,
    },
    {
      id: 'series',
      label: 'Battery, Switch, Ammeter, and Resistor connected in a closed series loop',
      done: topology.hasSeriesLoop,
    },
    {
      id: 'parallel',
      label: 'Voltmeter connected in parallel across the Resistor',
      done: topology.hasParallelVoltmeter,
    },
    {
      id: 'switch',
      label: 'Circuit switch closed to allow current to flow',
      done: switchClosed,
    },
  ];

  return (
    <div className="guide-section">
      <h3>Circuit Assembly Checklist</h3>
      <ul className="checklist">
        {checks.map((check) => (
          <li key={check.id} className={check.done ? 'checklist-done' : 'checklist-pending'}>
            <span>{check.done ? '✓' : '○'}</span> {check.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
