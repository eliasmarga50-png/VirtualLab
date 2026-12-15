import type { MultipleChoiceQuestion } from './types';

export const GRAPH_QUESTIONS: readonly MultipleChoiceQuestion[] = [
  {
    id: 'graph-slope-meaning',
    kind: 'mcq',
    category: 'graph',
    prompt:
      'On a graph with Voltage (V) on the vertical axis and Current (I) on the horizontal axis, what does the slope represent?',
    options: ['Electrical power (P)', 'Electrical resistance (R)', 'Battery capacity'],
    correctIndex: 1,
    explanation:
      'Since V = I × R, the slope ΔV / ΔI of a V–I graph equals the resistance R in ohms (Ω).',
  },
  {
    id: 'graph-steeper-line',
    kind: 'mcq',
    category: 'graph',
    prompt:
      'Resistor A has a steeper V–I line than Resistor B. Which resistor has the larger resistance?',
    options: ['Resistor A', 'Resistor B', 'Both have equal resistance'],
    correctIndex: 0,
    explanation: 'A steeper slope ΔV / ΔI means a greater resistance R.',
  },
];
