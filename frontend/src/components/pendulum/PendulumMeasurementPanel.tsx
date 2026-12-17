import {
  calculatePeriodPercentageDifference,
  formatAngleDeg,
  formatAngularFrequency,
  formatFrequencyHz,
  formatLengthM,
  formatPeriodS,
  type PendulumMetrics,
} from '../../physics/pendulum';

export interface PendulumMeasurementPanelProps {
  lengthM: number;
  initialAngleDeg: number;
  elapsedTimeS: number;
  completedOscillations: number;
  metrics: PendulumMetrics;
  experimentalPeriodS?: number | null;
}

export function PendulumMeasurementPanel({
  lengthM,
  initialAngleDeg,
  elapsedTimeS,
  completedOscillations,
  metrics,
  experimentalPeriodS = null,
}: PendulumMeasurementPanelProps) {
  const percentDiff = calculatePeriodPercentageDifference(experimentalPeriodS, metrics.periodS);

  return (
    <section className="controls-panel" aria-label="Pendulum measurements and results">
      <h2>Pendulum Measurements &amp; Results</h2>

      <h3>Theoretical Values</h3>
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

        <div className="instrument-card">
          <span className="instrument-label">Pendulum Configuration</span>
          <strong className="instrument-value">{formatLengthM(lengthM)}</strong>
          <span className="instrument-subvalue">
            Initial angle θ₀ = {formatAngleDeg(initialAngleDeg)}
          </span>
        </div>
      </div>

      <h3>Experimental Measurements</h3>
      <div className="instruments-panel">
        <div className="instrument-card">
          <span className="instrument-label">Elapsed Time (t)</span>
          <strong className="instrument-value">{formatPeriodS(elapsedTimeS)}</strong>
          <span className="instrument-subvalue">Simulation stopwatch</span>
        </div>

        <div className="instrument-card">
          <span className="instrument-label">Completed Oscillations</span>
          <strong className="instrument-value">{completedOscillations}</strong>
          <span className="instrument-subvalue">Full cycles only</span>
        </div>

        <div className="instrument-card">
          <span className="instrument-label">Experimental Period (T_exp)</span>
          <strong className="instrument-value">
            {experimentalPeriodS !== null ? formatPeriodS(experimentalPeriodS) : 'Pending'}
          </strong>
          <span className="instrument-subvalue">Complete ≥ 1 full cycle</span>
        </div>

        <div className="instrument-card">
          <span className="instrument-label">Period Comparison</span>
          <strong className="instrument-value">
            {percentDiff !== null ? `${percentDiff.toFixed(2)}% diff` : 'Awaiting cycle'}
          </strong>
          <span className="instrument-subvalue">
            {experimentalPeriodS !== null
              ? `${formatPeriodS(experimentalPeriodS)} vs ${formatPeriodS(metrics.periodS)}`
              : 'Experimental vs Theoretical'}
          </span>
        </div>
      </div>
    </section>
  );
}
