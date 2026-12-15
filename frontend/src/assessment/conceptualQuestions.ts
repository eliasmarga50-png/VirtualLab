import type { MultipleChoiceQuestion } from './types';

export const CONCEPTUAL_QUESTIONS: readonly MultipleChoiceQuestion[] = [
  {
    id: 'concept-ammeter-series',
    kind: 'mcq',
    category: 'conceptual',
    prompt: 'Why must an ammeter be connected in series with the resistor?',
    options: [
      'So all the current flowing through the resistor also flows through the ammeter',
      'To measure the potential difference across the battery',
      'To increase the total resistance of the circuit',
    ],
    correctIndex: 0,
    explanation:
      'An ideal ammeter has zero resistance and is placed in series so the same current passes through it and the resistor.',
  },
  {
    id: 'concept-voltmeter-parallel',
    kind: 'mcq',
    category: 'conceptual',
    prompt: 'How should a voltmeter be connected to measure the voltage across a resistor?',
    options: [
      'In series between the switch and ammeter',
      'In parallel across the two terminals of the resistor',
      'Disconnected from the circuit',
    ],
    correctIndex: 1,
    explanation:
      'A voltmeter measures potential difference between two points, so it is connected in parallel across the resistor.',
  },
];
