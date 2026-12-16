import { getExperimentMetadata } from '../../experiments/registry';
import type { ExperimentEntryProps } from '../../experiments/types';

export function SimplePendulumExperiment({ reducedMotion }: ExperimentEntryProps) {
  const meta = getExperimentMetadata('simple-pendulum');

  return (
    <section className="lab-placeholder" aria-label="Simple Pendulum laboratory workspace">
      <h2>{meta.title} Laboratory</h2>
      <p>{meta.description}</p>
      <p className="app-subtitle">
        Equation: <strong>{meta.keyEquation}</strong> | Reduced Motion:{' '}
        <strong>{reducedMotion ? 'ON' : 'OFF'}</strong>
      </p>
      <p className="app-subtitle">
        Physics engine, interactive pendulum setup, and oscillation measurements will be integrated
        here in upcoming steps.
      </p>
    </section>
  );
}
