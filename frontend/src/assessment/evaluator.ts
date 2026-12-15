import type { AssessmentQuestion } from './types';

export type StudentAnswer = number | string | undefined;

export interface EvaluatedQuestionResult {
  questionId: string;
  answered: boolean;
  isCorrect: boolean;
  explanation: string;
}

export interface AssessmentEvaluation {
  score: number;
  totalQuestions: number;
  percentage: number;
  results: Record<string, EvaluatedQuestionResult>;
}

export function evaluateQuestion(
  question: AssessmentQuestion,
  answer: StudentAnswer
): EvaluatedQuestionResult {
  if (answer === undefined || answer === '') {
    return {
      questionId: question.id,
      answered: false,
      isCorrect: false,
      explanation: question.explanation,
    };
  }

  if (question.kind === 'mcq') {
    const selectedIndex = typeof answer === 'number' ? answer : Number(answer);
    return {
      questionId: question.id,
      answered: true,
      isCorrect: selectedIndex === question.correctIndex,
      explanation: question.explanation,
    };
  }

  const numericValue = typeof answer === 'number' ? answer : Number(answer);
  const isFiniteValue = Number.isFinite(numericValue);
  const isCorrect =
    isFiniteValue && Math.abs(numericValue - question.expectedValue) <= question.tolerance;

  return {
    questionId: question.id,
    answered: true,
    isCorrect,
    explanation: question.explanation,
  };
}

export function evaluateAssessment(
  questions: readonly AssessmentQuestion[],
  answers: Record<string, StudentAnswer>
): AssessmentEvaluation {
  const results: Record<string, EvaluatedQuestionResult> = {};
  let score = 0;

  for (const question of questions) {
    const res = evaluateQuestion(question, answers[question.id]);
    results[question.id] = res;
    if (res.isCorrect) {
      score += 1;
    }
  }

  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  return {
    score,
    totalQuestions,
    percentage,
    results,
  };
}
