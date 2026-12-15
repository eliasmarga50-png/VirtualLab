import type { NumericQuestion } from './types';

export const NUMERICAL_QUESTIONS: readonly NumericQuestion[] = [
  {
    id: 'num-find-current',
    kind: 'numeric',
    category: 'numerical',
    prompt:
      'A 12 V solar battery is connected across a 24 Ω lamp. Calculate the current I in amperes (A).',
    unit: 'A',
    expectedValue: 0.5,
    tolerance: 0.01,
    explanation: 'Using I = V / R = 12 V / 24 Ω = 0.50 A.',
  },
  {
    id: 'num-find-voltage',
    kind: 'numeric',
    category: 'numerical',
    prompt:
      'A current of 0.25 A flows through a 40 Ω resistor. What is the voltage V across it in volts (V)?',
    unit: 'V',
    expectedValue: 10,
    tolerance: 0.1,
    explanation: 'Using V = I × R = 0.25 A × 40 Ω = 10.0 V.',
  },
];
