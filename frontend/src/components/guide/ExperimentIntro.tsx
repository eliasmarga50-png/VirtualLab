import { EXPERIMENT_INTRODUCTION } from '../../learning/ohmsLawGuideData';

export function ExperimentIntro() {
  return (
    <div className="guide-section">
      <h3>{EXPERIMENT_INTRODUCTION.title}</h3>
      <p>{EXPERIMENT_INTRODUCTION.overview}</p>
      <p className="guide-context">{EXPERIMENT_INTRODUCTION.realWorldContext}</p>
    </div>
  );
}
