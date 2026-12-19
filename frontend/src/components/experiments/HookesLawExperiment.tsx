import { useMemo, useState } from 'react';
import { getExperimentMetadata } from '../../experiments/registry';
import type { ExperimentEntryProps } from '../../experiments/types';
import {
  evaluateSpringEquilibrium,
  formatExtensionM,
  formatForceN,
  formatStiffnessNm,
  SPRING_STANDARD_GRAVITY_MS2,
} from '../../physics/hooke';

export function HookesLawExperiment({ reducedMotion }: ExperimentEntryProps) {
  const meta = getExperimentMetadata('hookes-law');
  const [stiffnessNm] = useState(50);
  const [appliedForceN] = useState(10);

  const result = useMemo(
    () =>
      evaluateSpringEquilibrium({
        stiffnessNm,
        appliedForceN,
        massKg: 0,
        gravityMs2: SPRING_STANDARD_GRAVITY_MS2,
        loadingMode: 'force',
      }),
    [stiffnessNm, appliedForceN]
  );

  return (
    <section className="hooke-workspace" aria-label="Hooke's Law laboratory workspace">
      <div className="hooke-canvas-card">
        <h2>{meta.title} Apparatus</h2>
        <p className="app-subtitle">
          k = {formatStiffnessNm(result.stiffnessNm)} | F = {formatForceN(result.appliedForceN)} | x ={' '}
          {formatExtensionM(result.extensionM)} | Reduced Motion: {reducedMotion ? 'ON' : 'OFF'}
        </p>
      </div>
    </section>
  );
}
