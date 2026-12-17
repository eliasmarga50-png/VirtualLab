import { useEffect, useMemo, useState } from 'react';
import { getExperimentMetadata } from '../../experiments/registry';
import type { ExperimentEntryProps } from '../../experiments/types';
import {
  evaluatePendulumAtTime,
  formatAngleDeg,
  formatFrequencyHz,
  formatLengthM,
  formatPeriodS,
  STANDARD_GRAVITY_MS2,
} from '../../physics/pendulum';
import { PendulumCanvas } from '../pendulum/PendulumCanvas';
import { getResponsivePendulumCanvasSize } from '../pendulum/pendulumCoordinates';
import '../pendulum/PendulumSetup.css';

const PRESET_LENGTHS_M = [0.5, 1.0, 1.5, 2.5, 4.0] as const;
const PRESET_ANGLES_DEG = [-30, -15, 10, 15, 30] as const;

export function SimplePendulumExperiment({ reducedMotion }: ExperimentEntryProps) {
  const meta = getExperimentMetadata('simple-pendulum');
  const [lengthM, setLengthM] = useState<number>(1.0);
  const [initialAngleDeg, setInitialAngleDeg] = useState<number>(15);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const dimensions = useMemo(() => getResponsivePendulumCanvasSize(viewportWidth), [viewportWidth]);

  const initialState = useMemo(
    () =>
      evaluatePendulumAtTime({
        lengthM,
        initialAngleDeg,
        gravityMs2: STANDARD_GRAVITY_MS2,
        timeS: 0,
      }),
    [lengthM, initialAngleDeg]
  );

  return (
    <section className="pendulum-workspace" aria-label="Simple Pendulum laboratory workspace">
      <div className="pendulum-setup-grid">
        <div className="pendulum-canvas-card">
          <div className="pendulum-canvas-header">
            <h2>{meta.title} Apparatus</h2>
            <span className="app-subtitle">
              Initial Angle: {formatAngleDeg(initialAngleDeg)} | Reduced Motion:{' '}
              {reducedMotion ? 'ON' : 'OFF'}
            </span>
          </div>

          <PendulumCanvas
            lengthM={lengthM}
            angleRad={initialState.angleRad}
            initialAngleDeg={initialAngleDeg}
            dimensions={dimensions}
          />
        </div>

        <aside className="pendulum-info-card" aria-label="Pendulum setup parameters">
          <h3>Setup Configuration</h3>
          <div className="pendulum-setup-controls">
            <label className="pendulum-setup-field">
              <span>String Length (m)</span>
              <select
                aria-label="String Length (m)"
                value={lengthM}
                onChange={(e) => setLengthM(Number(e.target.value))}
              >
                {PRESET_LENGTHS_M.map((len) => (
                  <option key={len} value={len}>
                    {formatLengthM(len)}
                  </option>
                ))}
              </select>
            </label>

            <label className="pendulum-setup-field">
              <span>Initial Angle (°)</span>
              <select
                aria-label="Initial Angle (°)"
                value={initialAngleDeg}
                onChange={(e) => setInitialAngleDeg(Number(e.target.value))}
              >
                {PRESET_ANGLES_DEG.map((deg) => (
                  <option key={deg} value={deg}>
                    {formatAngleDeg(deg)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <ul className="pendulum-readout-list">
            <li>
              <span>String Length (L)</span>
              <strong>{formatLengthM(lengthM)}</strong>
            </li>
            <li>
              <span>Initial Angle (θ₀)</span>
              <strong>{formatAngleDeg(initialAngleDeg)}</strong>
            </li>
            <li>
              <span>Gravity (g)</span>
              <strong>{STANDARD_GRAVITY_MS2.toFixed(2)} m/s²</strong>
            </li>
            <li>
              <span>Theoretical Period (T)</span>
              <strong>{formatPeriodS(initialState.metrics.periodS)}</strong>
            </li>
            <li>
              <span>Frequency (f)</span>
              <strong>{formatFrequencyHz(initialState.metrics.frequencyHz)}</strong>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
