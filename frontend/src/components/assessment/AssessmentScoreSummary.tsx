import type { AssessmentEvaluation } from '../../assessment/evaluator';

export interface AssessmentScoreSummaryProps {
  evaluation: AssessmentEvaluation;
}

export function AssessmentScoreSummary({ evaluation }: AssessmentScoreSummaryProps) {
  const { score, totalQuestions, percentage } = evaluation;
  const passed = percentage >= 70;

  return (
    <div
      className={`control-feedback ${passed ? 'control-btn-success' : 'control-feedback-warning'}`}
      role="status"
      aria-label="Assessment score summary"
    >
      <strong>
        Score: {score} / {totalQuestions} ({percentage}%)
      </strong>{' '}
      —{' '}
      {passed
        ? 'Great work! You have demonstrated a solid understanding of Ohm’s Law.'
        : 'Review the explanations above and try adjusting the circuit to verify each concept.'}
    </div>
  );
}
