import {
  formatAngularFrequency,
  formatFrequencyHz,
  formatPeriodS,
  type PendulumMetrics,
} from '../../physics/pendulum';

export interface PendulumMeasurementPanelProps {
  metrics: PendulumMetrics;
}

export function PendulumMeasurementPanel({ metrics }: PendulumMeasurementPanelProps) {
  return (
    <section className="controls-panel" aria-label="Pendulum measurements and results">
      <h2>Pendulum Measurements</h2>
      <div className="instruments-panel">
        <div className="instrument-card">
          <span className="instrument-label">Theoretical Period (T)</span>
          <strong className="instrument-value">{formatPeriodS(metrics.periodS)}</strong>
          <span className="instrument-subvalue">T = 2π√(L/g)</span>
        </div>

        <div className="instrument-card">
          <span className="instrument-label">Oscillation Frequency (f)</span>
          <strong className="instrument-value">{formatFrequencyHz(metrics.frequencyHz)}</strong>
          <span className="instrument-subvalue">f = 1 / T</span>
        </div>

        <div className="instrument-card">
          <span className="instrument-label">Angular Frequency (ω)</span>
          <strong className="instrument-value">
            {formatAngularFrequency(metrics.angularFrequencyRadS)}
          </strong>
          <span className="instrument-subvalue">ω = √(g / L)</span>
        </div>
      </div>
    </section>
  );
}
