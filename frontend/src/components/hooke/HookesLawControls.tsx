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
          <label htmlFor="spring-stiffness-slider">Spring Stiffness k (N/m)</label>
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
        <input
          id="spring-stiffness-slider"
          type="range"
          min={SPRING_BOUNDS.stiffnessMinNm}
          max={SPRING_BOUNDS.stiffnessMaxNm}
          step={5}
          value={stiffnessNm}
          onChange={(e) => onChangeStiffness(Number(e.target.value))}
        />
        <div className="control-bounds">
          <span>{SPRING_BOUNDS.stiffnessMinNm} N/m</span>
          <span>{SPRING_BOUNDS.stiffnessMaxNm} N/m</span>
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
            <label htmlFor="spring-force-slider">Applied Force F (N)</label>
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
          <input
            id="spring-force-slider"
            type="range"
            min={SPRING_BOUNDS.appliedForceMinN}
            max={SPRING_BOUNDS.appliedForceMaxN}
            step={1}
            value={appliedForceN}
            onChange={(e) => onChangeAppliedForce(Number(e.target.value))}
          />
          <div className="control-bounds">
            <span>{SPRING_BOUNDS.appliedForceMinN} N</span>
            <span>{SPRING_BOUNDS.appliedForceMaxN} N</span>
          </div>
        </div>
      ) : (
        <div className="control-group">
          <div className="control-header">
            <label htmlFor="spring-mass-slider">Attached Mass m (kg)</label>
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
          <input
            id="spring-mass-slider"
            type="range"
            min={SPRING_BOUNDS.massMinKg}
            max={SPRING_BOUNDS.massMaxKg}
            step={0.1}
            value={massKg}
            onChange={(e) => onChangeMass(Number(e.target.value))}
          />
          <div className="control-bounds">
            <span>{SPRING_BOUNDS.massMinKg} kg</span>
            <span>{SPRING_BOUNDS.massMaxKg} kg</span>
          </div>
        </div>
      )}
    </div>
  );
}
