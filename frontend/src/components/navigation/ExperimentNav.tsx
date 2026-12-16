import { EXPERIMENT_REGISTRY } from '../../experiments/registry';
import type { ExperimentId } from '../../experiments/types';
import './ExperimentNav.css';

export interface ExperimentNavProps {
  activeExperimentId: ExperimentId;
  onSelectExperiment: (id: ExperimentId) => void;
}

export function ExperimentNav({ activeExperimentId, onSelectExperiment }: ExperimentNavProps) {
  return (
    <nav className="experiment-nav" aria-label="Physics experiments">
      <ul className="experiment-nav-list">
        {EXPERIMENT_REGISTRY.map((experiment) => {
          const isActive = experiment.id === activeExperimentId;
          return (
            <li key={experiment.id}>
              <button
                type="button"
                className={`experiment-nav-btn ${isActive ? 'experiment-nav-btn-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onSelectExperiment(experiment.id)}
              >
                <div className="experiment-nav-header">
                  <span className="experiment-nav-title">{experiment.title}</span>
                  <span className="experiment-nav-equation">{experiment.keyEquation}</span>
                </div>
                <p className="experiment-nav-desc">{experiment.description}</p>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
