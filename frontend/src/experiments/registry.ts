import type { ExperimentId, ExperimentMetadata } from './types';

export const DEFAULT_EXPERIMENT_ID: ExperimentId = 'ohms-law';

export const EXPERIMENT_REGISTRY: readonly ExperimentMetadata[] = [
  {
    id: 'ohms-law',
    title: "Ohm's Law",
    category: 'Electricity',
    keyEquation: 'V = I × R',
    description:
      'Construct a DC circuit, vary voltage and resistance, record live readings, and analyze V–I graphs.',
  },
  {
    id: 'simple-pendulum',
    title: 'Simple Pendulum',
    category: 'Mechanics',
    keyEquation: 'T = 2π√(L/g)',
    description:
      'Investigate periodic oscillation, measure period and frequency, and test how length and gravity affect motion.',
  },
  {
    id: 'hookes-law',
    title: "Hooke's Law",
    category: 'Mechanics',
    keyEquation: 'F = k × x',
    description:
      'Apply forces to a vertical spring, observe elastic extension, and determine spring stiffness from F–x data.',
  },
];

export function getExperimentMetadata(id: ExperimentId): ExperimentMetadata {
  return EXPERIMENT_REGISTRY.find((exp) => exp.id === id) ?? EXPERIMENT_REGISTRY[0]!;
}
