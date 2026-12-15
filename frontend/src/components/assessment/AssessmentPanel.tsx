import { useState } from 'react';
import type { AssessmentResult, MeasurementRecord } from '@virtuallab/shared';
import {
  evaluateAssessment,
  type AssessmentEvaluation,
  type StudentAnswer,
} from '../../assessment/evaluator';
import { OHMS_LAW_QUESTION_BANK } from '../../assessment/questionBank';
import { AssessmentScoreSummary } from './AssessmentScoreSummary';
import { CompletionSummaryCard } from './CompletionSummaryCard';
import { QuestionCard } from './QuestionCard';

export interface AssessmentPanelProps {
  completedStepsCount: number;
  totalStepsCount: number;
  measurements: readonly MeasurementRecord[];
  savedResult?: AssessmentResult;
  onSaveResult: (result: AssessmentResult) => void;
}

export function AssessmentPanel({
  completedStepsCount,
  totalStepsCount,
  measurements,
  savedResult,
  onSaveResult,
}: AssessmentPanelProps) {
  const [answers, setAnswers] = useState<Record<string, StudentAnswer>>({});
  const [evaluation, setEvaluation] = useState<AssessmentEvaluation | null>(null);

  function handleSubmit() {
    const evaluated = evaluateAssessment(OHMS_LAW_QUESTION_BANK, answers);
    setEvaluation(evaluated);
    onSaveResult({
      score: evaluated.score,
      totalQuestions: evaluated.totalQuestions,
      completedAt: new Date().toISOString(),
    });
  }

  function handleRetake() {
    setAnswers({});
    setEvaluation(null);
  }

  return (
    <section className="controls-panel" aria-label="Final assessment and student progress">
      <div className="data-header">
        <h2>Final Assessment ({OHMS_LAW_QUESTION_BANK.length} Questions)</h2>
        <div className="data-actions">
          <button type="button" className="control-btn control-btn-active" onClick={handleSubmit}>
            Submit Assessment
          </button>
          <button
            type="button"
            className="control-btn control-btn-secondary"
            onClick={handleRetake}
          >
            Retake
          </button>
        </div>
      </div>

      {OHMS_LAW_QUESTION_BANK.map((question, index) => (
        <QuestionCard
          key={question.id}
          index={index}
          question={question}
          answer={answers[question.id]}
          evaluation={evaluation?.results[question.id]}
          onChangeAnswer={(value) => setAnswers((prev) => ({ ...prev, [question.id]: value }))}
        />
      ))}

      {evaluation && <AssessmentScoreSummary evaluation={evaluation} />}

      <CompletionSummaryCard
        completedStepsCount={completedStepsCount}
        totalStepsCount={totalStepsCount}
        measurements={measurements}
        assessmentResult={savedResult}
      />
    </section>
  );
}
