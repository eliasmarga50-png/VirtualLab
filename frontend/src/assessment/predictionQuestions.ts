import type { MultipleChoiceQuestion } from './types';

export const PREDICTION_QUESTIONS: readonly MultipleChoiceQuestion[] = [
  {
    id: 'predict-open-switch',
    kind: 'mcq',
    category: 'prediction',
    prompt:
      'If you open the circuit switch while the battery is set to 9 V, what will the ammeter read?',
    options: ['0.000 A', '0.090 A', '9.000 A'],
    correctIndex: 0,
    explanation: 'An open switch breaks the conducting loop, so current drops to 0 A immediately.',
  },
  {
    id: 'predict-triple-resistance',
    kind: 'mcq',
    category: 'prediction',
    prompt:
      'With voltage held constant at 12 V, if you triple the resistance from 50 Ω to 150 Ω, the current will:',
    options: ['Triple', 'Decrease to one-third', 'Stay unchanged'],
    correctIndex: 1,
    explanation:
      'Because I = V / R, tripling R reduces current I to one-third of its original value.',
  },
];
