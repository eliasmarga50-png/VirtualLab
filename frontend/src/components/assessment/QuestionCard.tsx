import type { EvaluatedQuestionResult, StudentAnswer } from '../../assessment/evaluator';
import type { AssessmentQuestion } from '../../assessment/types';

export interface QuestionCardProps {
  index: number;
  question: AssessmentQuestion;
  answer: StudentAnswer;
  evaluation?: EvaluatedQuestionResult;
  onChangeAnswer: (value: StudentAnswer) => void;
}

export function QuestionCard({
  index,
  question,
  answer,
  evaluation,
  onChangeAnswer,
}: QuestionCardProps) {
  return (
    <article className="prediction-card">
      <p className="prediction-question">
        {index + 1}. {question.prompt}
      </p>

      {question.kind === 'mcq' ? (
        <div className="prediction-options" role="radiogroup" aria-label={question.prompt}>
          {question.options.map((option, optIndex) => (
            <button
              key={option}
              type="button"
              className={`control-btn ${answer === optIndex ? 'control-btn-active' : ''}`}
              aria-pressed={answer === optIndex}
              onClick={() => onChangeAnswer(optIndex)}
            >
              {option}
            </button>
          ))}
        </div>
      ) : (
        <div className="numeric-input-row">
          <label htmlFor={`q-${question.id}`} className="sr-only">
            Answer in {question.unit}
          </label>
          <input
            id={`q-${question.id}`}
            type="number"
            step="any"
            className="numeric-input"
            value={answer ?? ''}
            onChange={(e) => onChangeAnswer(e.target.value)}
          />
          <span className="numeric-unit">{question.unit}</span>
        </div>
      )}

      {evaluation && evaluation.answered && (
        <p className={evaluation.isCorrect ? 'prediction-correct' : 'prediction-incorrect'}>
          {evaluation.isCorrect ? 'Correct! ' : 'Incorrect. '}
          {evaluation.explanation}
        </p>
      )}
    </article>
  );
}
