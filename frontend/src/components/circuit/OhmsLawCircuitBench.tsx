import { useEffect, useMemo, useState } from 'react';
import type { AssessmentResult, ElectricalParameters, MeasurementRecord } from '@virtuallab/shared';
import {
  createDefaultOhmsLawSchematic,
  DEFAULT_ELECTRICAL_PARAMETERS,
} from '../../circuit/defaultCircuit';
import { validateCircuitTopology } from '../../circuit/topology';
import {
  createMeasurementRecord,
  deleteMeasurementById,
  updateMeasurementNote,
} from '../../data/measurements';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { GUIDED_STEPS } from '../../learning/ohmsLawGuideData';
import { simulateOhmsLawCircuit } from '../../physics/simulationEngine';
import { loadLocalProgress, saveLocalProgress } from '../../storage/localProgress';
import { AssessmentPanel } from '../assessment/AssessmentPanel';
import { StudentSessionBar } from '../auth/StudentSessionBar';
import { ExperimentControlsPanel } from '../controls/ExperimentControlsPanel';
import { ConceptGlossary } from '../accessibility/ConceptGlossary';
import { DataAnalysisPanel } from '../data/DataAnalysisPanel';
import { GuidedExperimentPanel } from '../guide/GuidedExperimentPanel';
import { EducationalFeedbackBanner } from '../instruments/EducationalFeedbackBanner';
import { LiveInstrumentsPanel } from '../instruments/LiveInstrumentsPanel';
import { AmmeterNode } from './AmmeterNode';
import { BatteryNode } from './BatteryNode';
import { CurrentFlowLayer } from './CurrentFlowLayer';
import { LabWorkspace } from './LabWorkspace';
import { ResistorNode } from './ResistorNode';
import { SwitchNode } from './SwitchNode';
import { VoltmeterNode } from './VoltmeterNode';
import { WireLayer } from './WireLayer';

export interface OhmsLawCircuitBenchProps {
  reducedMotionOverride?: boolean;
}

export function OhmsLawCircuitBench({ reducedMotionOverride }: OhmsLawCircuitBenchProps) {
  const [schematic] = useState(createDefaultOhmsLawSchematic);
  const [params, setParams] = useState<ElectricalParameters>(DEFAULT_ELECTRICAL_PARAMETERS);
  const [poweredOn, setPoweredOn] = useState(true);
  const [storedVoltageV, setStoredVoltageV] = useState(DEFAULT_ELECTRICAL_PARAMETERS.voltageV);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [initialProgress] = useState(() => loadLocalProgress());
  const [selectedTerminalId, setSelectedTerminalId] = useState<string | null>(null);
  const [measurements, setMeasurements] = useState<MeasurementRecord[]>(
    initialProgress.measurements
  );
  const [completedStepIds, setCompletedStepIds] = useState<string[]>(
    initialProgress.completedStepIds
  );
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | undefined>(
    initialProgress.assessmentResult
  );
  const [recordError, setRecordError] = useState<string | null>(null);
  const osReducedMotion = usePrefersReducedMotion();
  const reducedMotion = reducedMotionOverride ?? osReducedMotion;

  useEffect(() => {
    saveLocalProgress({
      measurements,
      completedStepIds,
      assessmentResult,
    });
  }, [measurements, completedStepIds, assessmentResult]);

  const effectiveParams = useMemo<ElectricalParameters>(
    () => ({
      ...params,
      voltageV: poweredOn ? params.voltageV : 0,
    }),
    [params, poweredOn]
  );

  const snapshot = useMemo(
    () => simulateOhmsLawCircuit(schematic, effectiveParams),
    [schematic, effectiveParams]
  );

  const topology = useMemo(() => validateCircuitTopology(schematic), [schematic]);

  function handleTogglePower() {
    if (poweredOn) {
      setStoredVoltageV(params.voltageV);
      setPoweredOn(false);
    } else {
      setParams((prev) => ({ ...prev, voltageV: storedVoltageV }));
      setPoweredOn(true);
    }
  }

  function handleReset() {
    setParams(DEFAULT_ELECTRICAL_PARAMETERS);
    setStoredVoltageV(DEFAULT_ELECTRICAL_PARAMETERS.voltageV);
    setPoweredOn(true);
    setValidationError(null);
    setSelectedTerminalId(null);
    setRecordError(null);
  }

  function handleRecordMeasurement() {
    const attempt = createMeasurementRecord(snapshot);
    if (attempt.error || !attempt.record) {
      setRecordError(attempt.error);
      return;
    }
    setRecordError(null);
    setMeasurements((prev) => [...prev, attempt.record!]);
  }

  return (
    <div className="ohms-law-bench">
      <StudentSessionBar
        measurements={measurements}
        completedStepsCount={completedStepIds.length}
        assessmentResult={assessmentResult}
      />

      <LiveInstrumentsPanel snapshot={snapshot} />

      <EducationalFeedbackBanner snapshot={snapshot} />

      <ExperimentControlsPanel
        params={effectiveParams}
        poweredOn={poweredOn}
        validationError={validationError}
        warnings={snapshot.warnings}
        onChangeVoltage={(voltageV) => {
          setStoredVoltageV(voltageV);
          setParams((prev) => ({ ...prev, voltageV }));
        }}
        onChangeResistance={(resistanceOhm) => setParams((prev) => ({ ...prev, resistanceOhm }))}
        onTogglePower={handleTogglePower}
        onToggleSwitch={() => setParams((prev) => ({ ...prev, switchClosed: !prev.switchClosed }))}
        onReset={handleReset}
        onSelectPreset={(preset) => {
          setPoweredOn(true);
          setStoredVoltageV(preset.voltageV);
          setValidationError(null);
          setParams(preset);
        }}
        onValidationError={setValidationError}
      />

      <LabWorkspace
        statusLabel={snapshot.statusMessage}
        onSelectComponentType={(type) => {
          if (type === 'switch') {
            setParams((prev) => ({ ...prev, switchClosed: !prev.switchClosed }));
          }
        }}
      >
        <WireLayer
          components={schematic.components}
          wires={schematic.wires}
          selectedTerminalId={selectedTerminalId}
          energized={snapshot.isCurrentFlowing}
          circuitStatus={snapshot.status}
          onSelectTerminal={(id) => setSelectedTerminalId((prev) => (prev === id ? null : id))}
        />

        <CurrentFlowLayer
          currentA={snapshot.reading.currentA}
          energized={snapshot.isCurrentFlowing}
          reducedMotion={reducedMotion}
        />

        {schematic.components.map((component) => {
          const { x, y } = component.position;
          switch (component.type) {
            case 'battery':
              return (
                <BatteryNode
                  key={component.id}
                  x={x}
                  y={y}
                  voltageV={snapshot.sourceEmfV}
                  label={component.label}
                />
              );
            case 'resistor':
              return (
                <ResistorNode
                  key={component.id}
                  x={x}
                  y={y}
                  resistanceOhm={snapshot.reading.resistanceOhm}
                  currentA={snapshot.reading.currentA}
                  label={component.label}
                />
              );
            case 'switch':
              return (
                <SwitchNode
                  key={component.id}
                  x={x}
                  y={y}
                  closed={effectiveParams.switchClosed}
                  label={component.label}
                  onToggle={() =>
                    setParams((prev) => ({ ...prev, switchClosed: !prev.switchClosed }))
                  }
                />
              );
            case 'ammeter':
              return (
                <AmmeterNode
                  key={component.id}
                  x={x}
                  y={y}
                  currentA={snapshot.reading.currentA}
                  label={component.label}
                />
              );
            case 'voltmeter':
              return (
                <VoltmeterNode
                  key={component.id}
                  x={x}
                  y={y}
                  voltageV={snapshot.reading.voltageV}
                  label={component.label}
                />
              );
          }
        })}
      </LabWorkspace>

      <GuidedExperimentPanel
        topology={topology}
        switchClosed={effectiveParams.switchClosed}
        snapshot={snapshot}
        completedStepIds={completedStepIds}
        onCompletedStepsChange={setCompletedStepIds}
        onApplyParameters={(next) => {
          setPoweredOn(true);
          setStoredVoltageV(next.voltageV);
          setValidationError(null);
          setParams(next);
        }}
      />

      <DataAnalysisPanel
        records={measurements}
        recordError={recordError}
        onRecord={handleRecordMeasurement}
        onUpdateNote={(id, note) =>
          setMeasurements((prev) => updateMeasurementNote(prev, id, note))
        }
        onDeleteRecord={(id) => setMeasurements((prev) => deleteMeasurementById(prev, id))}
        onClearAll={() => {
          setMeasurements([]);
          setRecordError(null);
        }}
      />

      <AssessmentPanel
        completedStepsCount={completedStepIds.length}
        totalStepsCount={GUIDED_STEPS.length}
        measurements={measurements}
        savedResult={assessmentResult}
        onSaveResult={setAssessmentResult}
      />

      <ConceptGlossary />
    </div>
  );
}
