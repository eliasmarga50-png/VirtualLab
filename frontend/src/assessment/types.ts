export type AssessmentCategory = 'conceptual' | 'numerical' | 'graph' | 'prediction';

export interface MultipleChoiceQuestion {
  id: string;
  kind: 'mcq';
  category: AssessmentCategory;
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
}

export interface NumericQuestion {
  id: string;
  kind: 'numeric';
  category: AssessmentCategory;
  prompt: string;
  unit: string;
  expectedValue: number;
  tolerance: number;
  explanation: string;
}

export type AssessmentQuestion = MultipleChoiceQuestion | NumericQuestion;
