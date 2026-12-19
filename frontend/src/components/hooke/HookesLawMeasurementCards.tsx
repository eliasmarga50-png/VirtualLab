import { formatForceN, type HookesLawResult } from '../../physics/hooke';

export interface HookesLawMeasurementCardsProps {
  result: HookesLawResult;
}

export function HookesLawMeasurementCards({ result }: HookesLawMeasurementCardsProps) {
  return (
    <div className="instruments-panel" aria-label="Live spring measurements">
      <div className="instrument-card">
        <span className="instrument-label">Applied Force (F)</span>
        <strong className="instrument-value">{formatForceN(result.appliedForceN)}</strong>
        <span className="instrument-subvalue">
          Restoring force F_r = {formatForceN(result.restoringForceN)}
        </span>
      </div>
    </div>
  );
}
