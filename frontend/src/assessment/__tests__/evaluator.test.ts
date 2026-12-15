import { describe, expect, it } from 'vitest';
import { evaluateAssessment, evaluateQuestion } from '../evaluator';
import { OHMS_LAW_QUESTION_BANK } from '../questionBank';

describe('assessment evaluator', () => {
  it('evaluates multiple-choice and numeric questions accurately', () => {
    const mcq = OHMS_LAW_QUESTION_BANK.find((q) => q.kind === 'mcq')!;
    expect(evaluateQuestion(mcq, mcq.correctIndex).isCorrect).toBe(true);
    expect(evaluateQuestion(mcq, (mcq.correctIndex + 1) % mcq.options.length).isCorrect).toBe(
      false
    );

    const numeric = OHMS_LAW_QUESTION_BANK.find((q) => q.kind === 'numeric')!;
    expect(evaluateQuestion(numeric, numeric.expectedValue).isCorrect).toBe(true);
    expect(
      evaluateQuestion(numeric, String(numeric.expectedValue + numeric.tolerance * 0.5)).isCorrect
    ).toBe(true);
    expect(evaluateQuestion(numeric, numeric.expectedValue + 5).isCorrect).toBe(false);
  });

  it('computes full assessment score and percentage', () => {
    const answers: Record<string, number> = {};
    for (const q of OHMS_LAW_QUESTION_BANK) {
      answers[q.id] = q.kind === 'mcq' ? q.correctIndex : q.expectedValue;
    }

    const evaluation = evaluateAssessment(OHMS_LAW_QUESTION_BANK, answers);
    expect(evaluation.score).toBe(OHMS_LAW_QUESTION_BANK.length);
    expect(evaluation.percentage).toBe(100);
  });
});
