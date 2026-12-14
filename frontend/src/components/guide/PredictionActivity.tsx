import { useState } from 'react';

interface PredictionPrompt {
  id: string;
  question: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
}

const PREDICTION_PROMPTS: readonly PredictionPrompt[] = [
  {
    id: 'double-voltage',
    question:
      'If resistance stays constant at 100 Ω and you double battery voltage from 6 V to 12 V, what happens to the current?',
    options: [
      'Current is halved (0.030 A)',
      'Current doubles (0.120 A)',
      'Current stays the same (0.060 A)',
    ],
    correctIndex: 1,
    explanation: 'By Ohm’s Law (I = V / R), current is directly proportional to voltage when R is constant.',
  },
  {
    id: 'double-resistance',
    question:
      'If voltage stays constant at 12 V and you double resistance from 100 Ω to 200 Ω, what happens to the current?',
    options: [
      'Current is halved (0.060 A)',
      'Current doubles (0.240 A)',
      'Current drops to 0 A',
    ],
    correctIndex: 0,
    explanation: 'Current is inversely proportional to resistance (I = V / R): doubling R halves I.',
  },
];

export function PredictionActivity() {
  const [selected, setSelected] = useState<Record<string, number>>({});

  return (
    <div className="guide-section">
      <h3>Prediction Activities</h3>
      {PREDICTION_PROMPTS.map((prompt) => {
        const chosen = selected[prompt.id];
        const isAnswered = chosen !== undefined;
        const isCorrect = chosen === prompt.correctIndex;

        return (
          <div key={prompt.id} className="prediction-card">
            <p className="prediction-question">{prompt.question}</p>
            <div className="prediction-options">
              {prompt.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  className={`control-btn ${chosen === idx ? 'control-btn-active' : ''}`}
                  onClick={() => setSelected((prev) => ({ ...prev, [prompt.id]: idx }))}
                >
                  {opt}
                </button>
              ))}
            </div>
            {isAnswered && (
              <p className={isCorrect ? 'prediction-correct' : 'prediction-incorrect'}>
                {isCorrect ? 'Correct! ' : 'Not quite. '}
                {prompt.explanation}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
