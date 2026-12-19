import { useEffect, useMemo, useState } from 'react';
import {
  createSpringMeasurementRecord,
  deleteSpringMeasurementById,
  type SpringMeasurementRecord,
} from '../../data/hookeMeasurements';
import { getExperimentMetadata } from '../../experiments/registry';
import type { ExperimentEntryProps } from '../../experiments/types';
import { useSpringLoadingTransition } from '../../hooks/useSpringLoadingTransition';
import {
  evaluateSpringEquilibrium,
  formatExtensionCm,
  formatExtensionM,
  formatForceN,
  formatStiffnessNm,
  SPRING_STANDARD_GRAVITY_MS2,
  validateHookesLawParameters,
  type HookesLawResult,
  type SpringLoadingMode,
} from '../../physics/hooke';
import { HookesLawControls } from '../hooke/HookesLawControls';
import { HookesLawMeasurementCards } from '../hooke/HookesLawMeasurementCards';
import '../hooke/HookesLawSetup.css';
import { SpringCanvas } from '../hooke/SpringCanvas';
import { getResponsiveSpringCanvasSize } from '../hooke/springCoordinates';
import { SpringMeasurementTable } from '../hooke/SpringMeasurementTable';
import { SpringSimulationControls } from '../hooke/SpringSimulationControls';

const DEFAULT_STIFFNESS_NM = 50;
const DEFAULT_FORCE_N = 10;
const DEFAULT_MASS_KG = 1.0;

export function HookesLawExperiment({ reducedMotion }: ExperimentEntryProps) {
  const meta = getExperimentMetadata('hookes-law');
  const [stiffnessNm, setStiffnessNm] = useState<number>(DEFAULT_STIFFNESS_NM);
  const [appliedForceN, setAppliedForceN] = useState<number>(DEFAULT_FORCE_N);
  const [massKg, setMassKg] = useState<number>(DEFAULT_MASS_KG);
  const [loadingMode, setLoadingMode] = useState<SpringLoadingMode>('force');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [measurements, setMeasurements] = useState<SpringMeasurementRecord[]>([]);
  const [recordError, setRecordError] = useState<string | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  const transition = useSpringLoadingTransition(reducedMotion);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const dimensions = useMemo(() => getResponsiveSpringCanvasSize(viewportWidth), [viewportWidth]);

  const params = useMemo(
    () => ({
      stiffnessNm,
      appliedForceN,
      massKg,
      gravityMs2: SPRING_STANDARD_GRAVITY_MS2,
      loadingMode,
    }),
    [stiffnessNm, appliedForceN, massKg, loadingMode]
  );

  const validation = useMemo(() => validateHookesLawParameters(params), [params]);
  const canApply = validation.valid && !validationError;

  const targetResult = useMemo<HookesLawResult>(() => {
    if (!validation.valid) {
      return evaluateSpringEquilibrium({
        stiffnessNm: DEFAULT_STIFFNESS_NM,
        appliedForceN: 0,
        massKg: 0,
        gravityMs2: SPRING_STANDARD_GRAVITY_MS2,
        loadingMode: 'force',
      });
    }
    return evaluateSpringEquilibrium(params);
  }, [params, validation.valid]);

  const liveResult = useMemo<HookesLawResult>(() => {
    const scale = transition.status === 'unloaded' ? 0 : transition.loadProgress;
    const extensionM = targetResult.extensionM * scale;
    const applied = targetResult.appliedForceN * scale;
    const restoring = targetResult.restoringForceN * scale;
    return {
      ...targetResult,
      appliedForceN: applied,
      restoringForceN: restoring,
      extensionM,
      equilibriumPositionM: targetResult.naturalLengthM + extensionM,
    };
  }, [targetResult, transition.status, transition.loadProgress]);

  function handleReset() {
    transition.reset();
    setStiffnessNm(DEFAULT_STIFFNESS_NM);
    setAppliedForceN(DEFAULT_FORCE_N);
    setMassKg(DEFAULT_MASS_KG);
    setLoadingMode('force');
    setValidationError(null);
    setRecordError(null);
  }

  function handleRecordMeasurement() {
    const attempt = createSpringMeasurementRecord(
      liveResult,
      loadingMode,
      transition.status === 'loaded'
    );
    if (attempt.error || !attempt.record) {
      setRecordError(attempt.error);
      return;
    }
    setRecordError(null);
    setMeasurements((prev) => [...prev, attempt.record!]);
  }

  return (
    <section className="hooke-workspace" aria-label="Hooke's Law laboratory workspace">
      <section className="controls-panel" aria-label="Hooke's Law controls">
        <h2>{meta.title} Controls</h2>
        <HookesLawControls
          stiffnessNm={stiffnessNm}
          appliedForceN={appliedForceN}
          massKg={massKg}
          loadingMode={loadingMode}
          disabled={transition.status === 'loading'}
          validationError={validationError}
          validation={validation}
          onChangeStiffness={setStiffnessNm}
          onChangeAppliedForce={setAppliedForceN}
          onChangeMass={setMassKg}
          onChangeLoadingMode={setLoadingMode}
          onValidationError={setValidationError}
        />

        <SpringSimulationControls
          status={transition.status}
          canApply={canApply}
          onApplyLoad={transition.applyLoad}
          onPause={transition.pause}
          onResume={transition.resume}
          onReset={handleReset}
          onRepeat={transition.repeat}
        />
      </section>

      <div className="hooke-setup-grid">
        <div className="hooke-canvas-card">
          <div className="hooke-canvas-header">
            <h2>{meta.title} Apparatus</h2>
            <span className="app-subtitle" role="status" aria-live="polite">
              State: {transition.status.toUpperCase()} | x ={' '}
              {formatExtensionM(liveResult.extensionM)} | Reduced Motion:{' '}
              {reducedMotion ? 'ON' : 'OFF'}
            </span>
          </div>

          <SpringCanvas
            result={liveResult}
            dimensions={dimensions}
            isLoaded={transition.status !== 'unloaded'}
          />
        </div>

        <aside className="hooke-info-card" aria-label="Spring setup parameters">
          <h3>Live Spring Readout</h3>
          <ul className="hooke-readout-list">
            <li>
              <span>Spring Stiffness (k)</span>
              <strong>{formatStiffnessNm(liveResult.stiffnessNm)}</strong>
            </li>
            <li>
              <span>Applied Force (F)</span>
              <strong>{formatForceN(liveResult.appliedForceN)}</strong>
            </li>
            <li>
              <span>Restoring Force (F_r)</span>
              <strong>{formatForceN(liveResult.restoringForceN)}</strong>
            </li>
            <li>
              <span>Extension (x)</span>
              <strong>
                {formatExtensionM(liveResult.extensionM)} (
                {formatExtensionCm(liveResult.extensionM)})
              </strong>
            </li>
          </ul>
        </aside>
      </div>

      <section className="data-panel" aria-label="Hooke's Law measurements">
        <div className="data-header">
          <h2>Force–Extension Measurements ({measurements.length})</h2>
          <div className="data-actions">
            <button
              type="button"
              className="control-btn control-btn-active"
              onClick={handleRecordMeasurement}
            >
              Record Measurement
            </button>
            <button
              type="button"
              className="control-btn control-btn-secondary"
              disabled={measurements.length === 0}
              onClick={() => {
                setMeasurements([]);
                setRecordError(null);
              }}
            >
              Clear Data
            </button>
          </div>
        </div>

        <HookesLawMeasurementCards result={liveResult} />

        {recordError && (
          <div className="control-feedback control-feedback-warning" role="alert">
            {recordError}
          </div>
        )}

        <SpringMeasurementTable
          records={measurements}
          onDelete={(id) => setMeasurements((prev) => deleteSpringMeasurementById(prev, id))}
        />
      </section>
    </section>
  );
}
