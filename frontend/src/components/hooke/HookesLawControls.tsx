import { SPRING_BOUNDS, type SpringLoadingMode } from '../../physics/hooke';
import { NumericParameterInput } from '../controls/NumericParameterInput';

export interface HookesLawControlsProps {
  stiffnessNm: number;
  appliedForceN: number;
  massKg: number;
  loadingMode: SpringLoadingMode;
  onChangeStiffness: (stiffnessNm: number) => void;
  onChangeAppliedForce: (forceN: number) => void;
  onChangeMass: (massKg: number) => void;
  onChangeLoadingMode: (mode: SpringLoadingMode) => void;
}

export function HookesLawControls({
  stiffnessNm,
  appliedForceN,
  massKg,
  loadingMode,
  onChangeStiffness,
  onChangeAppliedForce,
  onChangeMass,
  onChangeLoadingMode,
}: HookesLawControlsProps) {
  return (
    <div className="controls-grid">
      <div className="control-group">
        <div className="control-header">
          <label htmlFor="spring-stiffness-number">Spring Stiffness k (N/m)</label>
          <NumericParameterInput
            id="spring-stiffness-number"
            label="Spring Stiffness"
            unit="N/m"
            value={stiffnessNm}
            min={SPRING_BOUNDS.stiffnessMinNm}
            max={SPRING_BOUNDS.stiffnessMaxNm}
            step={5}
            onChange={onChangeStiffness}
          />
        </div>
      </div>

      <div className="control-group">
        <label htmlFor="spring-loading-mode">Loading Mode</label>
        <select
          id="spring-loading-mode"
          className="preset-select"
          value={loadingMode}
          onChange={(e) => onChangeLoadingMode(e.target.value as SpringLoadingMode)}
        >
          <option value="force">Direct Applied Force (N)</option>
          <option value="mass">Attached Mass (kg)</option>
        </select>
      </div>

      {loadingMode === 'force' ? (
        <div className="control-group">
          <div className="control-header">
            <label htmlFor="spring-force-number">Applied Force F (N)</label>
            <NumericParameterInput
              id="spring-force-number"
              label="Applied Force"
              unit="N"
              value={appliedForceN}
              min={SPRING_BOUNDS.appliedForceMinN}
              max={SPRING_BOUNDS.appliedForceMaxN}
              step={1}
              onChange={onChangeAppliedForce}
            />
          </div>
        </div>
      ) : (
        <div className="control-group">
          <div className="control-header">
            <label htmlFor="spring-mass-number">Attached Mass m (kg)</label>
            <NumericParameterInput
              id="spring-mass-number"
              label="Attached Mass"
              unit="kg"
              value={massKg}
              min={SPRING_BOUNDS.massMinKg}
              max={SPRING_BOUNDS.massMaxKg}
              step={0.1}
              onChange={onChangeMass}
            />
          </div>
        </div>
      )}
    </div>
  );
}
