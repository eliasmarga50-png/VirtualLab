import { useEffect, useMemo, useState } from 'react';
import { getExperimentMetadata } from '../../experiments/registry';
import type { ExperimentEntryProps } from '../../experiments/types';
import { usePendulumSimulation } from '../../hooks/usePendulumSimulation';
import {
  calculateExperimentalPeriod,
  countCompletedOscillations,
  evaluatePendulumAtTime,
  formatAngleDeg,
  formatFrequencyHz,
  formatLengthM,
  formatPeriodS,
  STANDARD_GRAVITY_MS2,
  validatePendulumParameters,
} from '../../physics/pendulum';
import { PendulumCanvas } from '../pendulum/PendulumCanvas';
import { PendulumControls } from '../pendulum/PendulumControls';
import { getResponsivePendulumCanvasSize } from '../pendulum/pendulumCoordinates';
import { PendulumEducationalNotes } from '../pendulum/PendulumEducationalNotes';
import { PendulumMeasurementPanel } from '../pendulum/PendulumMeasurementPanel';
import '../pendulum/PendulumSetup.css';
import { PendulumSimulationControls } from '../pendulum/PendulumSimulationControls';

const DEFAULT_LENGTH_M = 1.0;
const DEFAULT_ANGLE_DEG = 15;

export function SimplePendulumExperiment({ reducedMotion }: ExperimentEntryProps) {
  const meta = getExperimentMetadata('simple-pendulum');
  const [lengthM, setLengthM] = useState<number>(DEFAULT_LENGTH_M);
  const [initialAngleDeg, setInitialAngleDeg] = useState<number>(DEFAULT_ANGLE_DEG);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  const simulation = usePendulumSimulation(reducedMotion);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const dimensions = useMemo(() => getResponsivePendulumCanvasSize(viewportWidth), [viewportWidth]);

  const validation = useMemo(
    () =>
      validatePendulumParameters({
        lengthM,
        initialAngleDeg,
        gravityMs2: STANDARD_GRAVITY_MS2,
        timeS: simulation.timeS,
      }),
    [lengthM, initialAngleDeg, simulation.timeS]
  );

  const canRun = validation.valid && !validationError;

  const simulationState = useMemo(() => {
    if (!validation.valid) {
      return evaluatePendulumAtTime({
        lengthM: DEFAULT_LENGTH_M,
        initialAngleDeg: DEFAULT_ANGLE_DEG,
        gravityMs2: STANDARD_GRAVITY_MS2,
        timeS: 0,
      });
    }
    return evaluatePendulumAtTime({
      lengthM,
      initialAngleDeg,
      gravityMs2: STANDARD_GRAVITY_MS2,
      timeS: simulation.timeS,
    });
  }, [lengthM, initialAngleDeg, simulation.timeS, validation.valid]);

  function handleReset() {
    simulation.reset();
    setLengthM(DEFAULT_LENGTH_M);
    setInitialAngleDeg(DEFAULT_ANGLE_DEG);
    setValidationError(null);
  }

  const completedOscillations = countCompletedOscillations(
    simulation.timeS,
    simulationState.metrics.periodS
  );
  const completedCycleDurationS = completedOscillations * simulationState.metrics.periodS;
  const experimentalPeriodS = calculateExperimentalPeriod(
    completedCycleDurationS,
    completedOscillations
  );

  return (
    <section className="pendulum-workspace" aria-label="Simple Pendulum laboratory workspace">
      <section className="controls-panel" aria-label="Pendulum simulation controls">
        <h2>{meta.title} Controls</h2>
        <PendulumControls
          lengthM={lengthM}
          initialAngleDeg={initialAngleDeg}
          disabled={simulation.status === 'running'}
          validationError={validationError}
          validation={validation}
          onChangeLength={(next) => {
            setLengthM(next);
            if (simulation.status !== 'idle') simulation.reset();
          }}
          onChangeAngle={(next) => {
            setInitialAngleDeg(next);
            if (simulation.status !== 'idle') simulation.reset();
          }}
          onValidationError={setValidationError}
        />

        <PendulumSimulationControls
          status={simulation.status}
          canStart={canRun}
          onStart={simulation.start}
          onPause={simulation.pause}
          onResume={simulation.resume}
          onReset={handleReset}
          onRepeat={simulation.repeat}
        />
      </section>

      <div className="pendulum-setup-grid">
        <div className="pendulum-canvas-card">
          <div className="pendulum-canvas-header">
            <h2>{meta.title} Apparatus</h2>
            <span className="app-subtitle" role="status" aria-live="polite">
              State: {simulation.status.toUpperCase()} | Angle:{' '}
              {formatAngleDeg(simulationState.angleDeg)} | Reduced Motion:{' '}
              {reducedMotion ? 'ON' : 'OFF'}
            </span>
          </div>

          <PendulumCanvas
            lengthM={lengthM}
            angleRad={simulationState.angleRad}
            initialAngleDeg={initialAngleDeg}
            dimensions={dimensions}
          />
        </div>

        <aside className="pendulum-info-card" aria-label="Pendulum setup parameters">
          <h3>Simulation Readout</h3>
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
              <span>Current Angle θ(t)</span>
              <strong>{formatAngleDeg(simulationState.angleDeg)}</strong>
            </li>
            <li>
              <span>Elapsed Time (t)</span>
              <strong>{simulation.timeS.toFixed(2)} s</strong>
            </li>
            <li>
              <span>Theoretical Period (T)</span>
              <strong>{formatPeriodS(simulationState.metrics.periodS)}</strong>
            </li>
            <li>
              <span>Frequency (f)</span>
              <strong>{formatFrequencyHz(simulationState.metrics.frequencyHz)}</strong>
            </li>
          </ul>
        </aside>
      </div>

      <PendulumMeasurementPanel
        lengthM={lengthM}
        initialAngleDeg={initialAngleDeg}
        elapsedTimeS={simulation.timeS}
        completedOscillations={completedOscillations}
        metrics={simulationState.metrics}
        experimentalPeriodS={experimentalPeriodS}
      />

      <PendulumEducationalNotes />
    </section>
  );
}
