import { useEffect, useMemo, useState } from 'react';
import { getExperimentMetadata } from '../../experiments/registry';
import type { ExperimentEntryProps } from '../../experiments/types';
import {
  evaluateSpringEquilibrium,
  formatExtensionCm,
  formatExtensionM,
  formatForceN,
  formatStiffnessNm,
  SPRING_STANDARD_GRAVITY_MS2,
} from '../../physics/hooke';
import { SpringCanvas } from '../hooke/SpringCanvas';
import { getResponsiveSpringCanvasSize } from '../hooke/springCoordinates';
import '../hooke/HookesLawSetup.css';

const PRESET_STIFFNESS_NM = [25, 50, 100, 150] as const;
const PRESET_FORCES_N = [0, 5, 10, 20, 30] as const;

export function HookesLawExperiment({ reducedMotion }: ExperimentEntryProps) {
  const meta = getExperimentMetadata('hookes-law');
  const [stiffnessNm, setStiffnessNm] = useState<number>(50);
  const [appliedForceN, setAppliedForceN] = useState<number>(10);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const dimensions = useMemo(
    () => getResponsiveSpringCanvasSize(viewportWidth),
    [viewportWidth]
  );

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
      <div className="hooke-setup-grid">
        <div className="hooke-canvas-card">
          <div className="hooke-canvas-header">
            <h2>{meta.title} Apparatus</h2>
            <span className="app-subtitle">
              x = {formatExtensionM(result.extensionM)} | Reduced Motion:{' '}
              {reducedMotion ? 'ON' : 'OFF'}
            </span>
          </div>

          <SpringCanvas result={result} dimensions={dimensions} />
        </div>

        <aside className="hooke-info-card" aria-label="Spring setup parameters">
          <h3>Setup Configuration</h3>
          <div className="hooke-setup-controls">
            <label className="hooke-setup-field">
              <span>Spring Stiffness (N/m)</span>
              <select
                aria-label="Spring Stiffness (N/m)"
                value={stiffnessNm}
                onChange={(e) => setStiffnessNm(Number(e.target.value))}
              >
                {PRESET_STIFFNESS_NM.map((k) => (
                  <option key={k} value={k}>
                    {formatStiffnessNm(k)}
                  </option>
                ))}
              </select>
            </label>

            <label className="hooke-setup-field">
              <span>Applied Force (N)</span>
              <select
                aria-label="Applied Force (N)"
                value={appliedForceN}
                onChange={(e) => setAppliedForceN(Number(e.target.value))}
              >
                {PRESET_FORCES_N.map((f) => (
                  <option key={f} value={f}>
                    {formatForceN(f)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <ul className="hooke-readout-list">
            <li>
              <span>Spring Stiffness (k)</span>
              <strong>{formatStiffnessNm(result.stiffnessNm)}</strong>
            </li>
            <li>
              <span>Applied Force (F)</span>
              <strong>{formatForceN(result.appliedForceN)}</strong>
            </li>
            <li>
              <span>Restoring Force (F_r)</span>
              <strong>{formatForceN(result.restoringForceN)}</strong>
            </li>
            <li>
              <span>Extension (x)</span>
              <strong>
                {formatExtensionM(result.extensionM)} ({formatExtensionCm(result.extensionM)})
              </strong>
            </li>
            <li>
              <span>Natural Length (L₀)</span>
              <strong>{formatExtensionM(result.naturalLengthM)}</strong>
            </li>
            <li>
              <span>Equilibrium Length (L)</span>
              <strong>{formatExtensionM(result.equilibriumPositionM)}</strong>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
