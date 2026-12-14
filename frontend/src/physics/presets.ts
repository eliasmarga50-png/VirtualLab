import type { ElectricalParameters } from '@virtuallab/shared';

export interface ExperimentPreset {
  id: string;
  label: string;
  description: string;
  parameters: ElectricalParameters;
}

export const EXPERIMENT_PRESETS: readonly ExperimentPreset[] = [
  {
    id: 'standard',
    label: 'Standard Lab (6 V, 100 Ω)',
    description: 'Balanced textbook setup yielding 60 mA.',
    parameters: { voltageV: 6, resistanceOhm: 100, switchClosed: true },
  },
  {
    id: 'low-voltage',
    label: 'Single Dry Cell (1.5 V, 50 Ω)',
    description: 'Models a single 1.5 V dry cell battery.',
    parameters: { voltageV: 1.5, resistanceOhm: 50, switchClosed: true },
  },
  {
    id: 'high-current',
    label: 'High Current (12 V, 20 Ω)',
    description: 'Demonstrates 0.600 A current at lower resistance.',
    parameters: { voltageV: 12, resistanceOhm: 20, switchClosed: true },
  },
  {
    id: 'open-circuit',
    label: 'Open Switch (9 V, 150 Ω)',
    description: 'Observe 0 A current while battery EMF remains 9 V.',
    parameters: { voltageV: 9, resistanceOhm: 150, switchClosed: false },
  },
];
