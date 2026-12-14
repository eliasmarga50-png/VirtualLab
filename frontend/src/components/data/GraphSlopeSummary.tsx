import type { MeasurementRecord } from '@virtuallab/shared';
import { formatResistance } from '../../physics/formatting';
import {
  calculateLinearRegression,
  computeMeanMeasuredResistance,
} from '../../physics/graphAnalysis';

export interface GraphSlopeSummaryProps {
  records: readonly MeasurementRecord[];
}

export function GraphSlopeSummary({ records }: GraphSlopeSummaryProps) {
  const regression = calculateLinearRegression(records);
  const meanR = computeMeanMeasuredResistance(records);

  if (!regression) {
    return (
      <div className="slope-summary" role="note">
        Record at least 2 readings with different current values to determine resistance from the
        slope of the V–I graph (R = ΔV / ΔI).
      </div>
    );
  }

  return (
    <div className="slope-summary" aria-label="Graph slope interpretation">
      <div className="slope-metrics">
        <span>
          <strong>Graph Slope (R = ΔV / ΔI):</strong> {formatResistance(regression.slopeOhm)}
        </span>
        {meanR !== null && (
          <span>
            <strong>Mean V/I:</strong> {formatResistance(meanR)}
          </span>
        )}
        <span>
          <strong>Linearity (R²):</strong> {regression.rSquared.toFixed(4)}
        </span>
      </div>
      <p>
        Because V = I × R, the slope of the Voltage vs. Current best-fit line equals the
        resistor&apos;s resistance ({formatResistance(regression.slopeOhm)}). A straight line
        through the origin confirms ohmic behavior.
      </p>
    </div>
  );
}
