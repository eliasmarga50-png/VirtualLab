import type { ExperimentEntryProps } from '../../experiments/types';
import { OhmsLawCircuitBench } from '../circuit/OhmsLawCircuitBench';

export function OhmsLawExperiment({ reducedMotion }: ExperimentEntryProps) {
  return <OhmsLawCircuitBench reducedMotionOverride={reducedMotion} />;
}
