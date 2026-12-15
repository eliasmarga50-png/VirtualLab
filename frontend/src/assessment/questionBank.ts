import { CONCEPTUAL_QUESTIONS } from './conceptualQuestions';
import { GRAPH_QUESTIONS } from './graphQuestions';
import { NUMERICAL_QUESTIONS } from './numericalQuestions';
import { PREDICTION_QUESTIONS } from './predictionQuestions';
import type { AssessmentQuestion } from './types';

export const OHMS_LAW_QUESTION_BANK: readonly AssessmentQuestion[] = [
  ...CONCEPTUAL_QUESTIONS,
  ...NUMERICAL_QUESTIONS,
  ...GRAPH_QUESTIONS,
  ...PREDICTION_QUESTIONS,
];
