import { IDEAL_CIRCUIT_ASSUMPTIONS } from '../../physics/assumptions';
import type { SimulationSnapshot } from '../../physics/simulationEngine';

export interface EducationalFeedbackBannerProps {
  snapshot: SimulationSnapshot;
}

export function EducationalFeedbackBanner({ snapshot }: EducationalFeedbackBannerProps) {
  return (
    <aside className="controls-panel" aria-label="Physics explanation and ideal assumptions">
      <div
        className="control-feedback"
        style={{ backgroundColor: '#eef2f6', border: '1px solid #cbd5e1' }}
      >
        <strong>Physics Insight:</strong> {snapshot.educationalNote}
      </div>

      <details>
        <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem' }}>
          Ideal Circuit Assumptions ({IDEAL_CIRCUIT_ASSUMPTIONS.length})
        </summary>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
          {IDEAL_CIRCUIT_ASSUMPTIONS.map((item) => (
            <li key={item.id}>
              <strong>{item.title}:</strong> {item.description}
            </li>
          ))}
        </ul>
      </details>
    </aside>
  );
}
