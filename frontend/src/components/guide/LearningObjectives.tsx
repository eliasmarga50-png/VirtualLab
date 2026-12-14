import { LEARNING_OBJECTIVES } from '../../learning/ohmsLawGuideData';

export function LearningObjectives() {
  return (
    <div className="guide-section">
      <h3>Learning Objectives</h3>
      <ul className="guide-list">
        {LEARNING_OBJECTIVES.map((objective) => (
          <li key={objective}>{objective}</li>
        ))}
      </ul>
    </div>
  );
}
