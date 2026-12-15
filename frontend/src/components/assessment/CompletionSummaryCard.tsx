import type { AssessmentResult, MeasurementRecord } from '@virtuallab/shared';
import { formatResistance } from '../../physics/formatting';
import { calculateLinearRegression } from '../../physics/graphAnalysis';

export interface CompletionSummaryCardProps {
  completedStepsCount: number;
  totalStepsCount: number;
  measurements: readonly MeasurementRecord[];
  assessmentResult?: AssessmentResult;
}

export function CompletionSummaryCard({
  completedStepsCount,
  totalStepsCount,
  measurements,
  assessmentResult,
}: CompletionSummaryCardProps) {
  const regression = calculateLinearRegression(measurements);
  const allStepsDone = completedStepsCount >= totalStepsCount;
  const hasEnoughData = measurements.length >= 2;
  const hasAssessment = Boolean(assessmentResult);
  const isLabComplete = allStepsDone && hasEnoughData && hasAssessment;

  return (
    <section className="slope-summary" aria-label="Experiment completion summary">
      <strong>
        Experiment Completion Summary: {isLabComplete ? 'Completed ✓' : 'In Progress'}
      </strong>
      <div className="slope-metrics" style={{ marginTop: '0.5rem' }}>
        <span>
          Guided Steps: {completedStepsCount}/{totalStepsCount}
        </span>
        <span>Measurements Recorded: {measurements.length}</span>
        <span>
          Fitted Slope R: {regression ? formatResistance(regression.slopeOhm) : 'Pending (≥2 pts)'}
        </span>
        <span>
          Final Assessment:{' '}
          {assessmentResult
            ? `${assessmentResult.score}/${assessmentResult.totalQuestions}`
            : 'Not submitted'}
        </span>
      </div>
    </section>
  );
}
