import {
  formatExtensionCm,
  formatExtensionM,
  formatForceN,
  formatStiffnessNm,
  type HookesLawResult,
} from '../../physics/hooke';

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

      <div className="instrument-card">
        <span className="instrument-label">Spring Extension (x)</span>
        <strong className="instrument-value">{formatExtensionM(result.extensionM)}</strong>
        <span className="instrument-subvalue">
          {formatExtensionCm(result.extensionM)} (L ={' '}
          {formatExtensionM(result.equilibriumPositionM)})
        </span>
      </div>

      <div className="instrument-card">
        <span className="instrument-label">Spring Stiffness (k)</span>
        <strong className="instrument-value">{formatStiffnessNm(result.stiffnessNm)}</strong>
        <span className="instrument-subvalue">
          {result.withinElasticLimit ? 'Within elastic limit' : 'Exceeds elastic limit'}
        </span>
      </div>
    </div>
  );
}
