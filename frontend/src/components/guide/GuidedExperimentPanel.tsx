import { useState } from 'react';
import type { ElectricalParameters } from '@virtuallab/shared';
import type { TopologyValidationResult } from '../../circuit/topology';
import { GUIDED_STEPS } from '../../learning/ohmsLawGuideData';
import type { SimulationSnapshot } from '../../physics/simulationEngine';
import { ConstantResistanceGuide } from './ConstantResistanceGuide';
import { ConstantVoltageGuide } from './ConstantVoltageGuide';
import { ContextualHintBox } from './ContextualHintBox';
import { EquipmentGuide } from './EquipmentGuide';
import { ExperimentIntro } from './ExperimentIntro';
import './GuidedExperiment.css';
import { GuidedAssemblyChecklist } from './GuidedAssemblyChecklist';
import { LearningObjectives } from './LearningObjectives';
import { MeasurementInstructions } from './MeasurementInstructions';
import { PredictionActivity } from './PredictionActivity';

export interface GuidedExperimentPanelProps {
  topology: TopologyValidationResult;
  switchClosed: boolean;
  snapshot: SimulationSnapshot;
  completedStepIds?: readonly string[];
  onCompletedStepsChange?: (stepIds: string[]) => void;
  onApplyParameters: (params: ElectricalParameters) => void;
}

export function GuidedExperimentPanel({
  topology,
  switchClosed,
  snapshot,
  completedStepIds,
  onCompletedStepsChange,
  onApplyParameters,
}: GuidedExperimentPanelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [internalCompletedIds, setInternalCompletedIds] = useState<string[]>([]);
  const completedIds = completedStepIds ?? internalCompletedIds;

  const activeStep = GUIDED_STEPS[activeIndex] ?? GUIDED_STEPS[0]!;
  const progressPercent = Math.round((completedIds.length / GUIDED_STEPS.length) * 100);

  function markCompleted(stepId: string) {
    if (completedIds.includes(stepId)) return;
    const next = [...completedIds, stepId];
    setInternalCompletedIds(next);
    onCompletedStepsChange?.(next);
  }

  return (
    <section className="guided-panel" aria-label="Guided Ohm's Law experiment">
      <div className="guided-header">
        <h2>Guided Experiment Procedure</h2>
        <span className="guided-progress">
          Progress: {completedIds.length}/{GUIDED_STEPS.length} steps ({progressPercent}%)
        </span>
      </div>

      <div className="guided-tabs" role="tablist" aria-label="Experiment steps">
        {GUIDED_STEPS.map((step, index) => {
          const isCompleted = completedIds.includes(step.id);
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              className={`guided-tab ${index === activeIndex ? 'guided-tab-active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              {isCompleted ? '✓ ' : ''}
              {step.title}
            </button>
          );
        })}
      </div>

      {activeStep.id === 'intro' && (
        <>
          <ExperimentIntro />
          <LearningObjectives />
        </>
      )}

      {activeStep.id === 'equipment' && (
        <>
          <EquipmentGuide />
          <GuidedAssemblyChecklist topology={topology} switchClosed={switchClosed} />
        </>
      )}

      {activeStep.id === 'constant-r' && (
        <>
          <MeasurementInstructions />
          <ConstantResistanceGuide onApplyParameters={onApplyParameters} />
        </>
      )}

      {activeStep.id === 'constant-v' && (
        <ConstantVoltageGuide onApplyParameters={onApplyParameters} />
      )}

      {activeStep.id === 'predict' && <PredictionActivity />}

      <ContextualHintBox stepId={activeStep.id} snapshot={snapshot} />

      <div className="guided-footer">
        <button
          type="button"
          className="control-btn control-btn-secondary"
          disabled={activeIndex === 0}
          onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
        >
          Previous Step
        </button>

        <button
          type="button"
          className="control-btn control-btn-success"
          onClick={() => markCompleted(activeStep.id)}
        >
          {completedIds.includes(activeStep.id) ? 'Step Completed ✓' : 'Mark Step Complete'}
        </button>

        <button
          type="button"
          className="control-btn control-btn-active"
          disabled={activeIndex === GUIDED_STEPS.length - 1}
          onClick={() => {
            markCompleted(activeStep.id);
            setActiveIndex((prev) => Math.min(GUIDED_STEPS.length - 1, prev + 1));
          }}
        >
          Next Step
        </button>
      </div>
    </section>
  );
}
