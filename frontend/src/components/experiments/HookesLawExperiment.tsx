import { getExperimentMetadata } from '../../experiments/registry';
import type { ExperimentEntryProps } from '../../experiments/types';

export function HookesLawExperiment({ reducedMotion }: ExperimentEntryProps) {
  const meta = getExperimentMetadata('hookes-law');

  return (
    <section className="lab-placeholder" aria-label="Hooke's Law laboratory workspace">
      <h2>{meta.title} Laboratory</h2>
      <p>{meta.description}</p>
      <p className="app-subtitle">
        Equation: <strong>{meta.keyEquation}</strong> | Reduced Motion:{' '}
        <strong>{reducedMotion ? 'ON' : 'OFF'}</strong>
      </p>
      <p className="app-subtitle">
        Spring physics engine, vertical spring visualization, and force–extension analysis will be
        integrated here in upcoming steps.
      </p>
    </section>
  );
}
