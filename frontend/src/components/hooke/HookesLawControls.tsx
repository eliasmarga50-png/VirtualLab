import {
  SPRING_BOUNDS,
  type HookesLawValidationResult,
  type SpringLoadingMode,
} from '../../physics/hooke';
import { NumericParameterInput } from '../controls/NumericParameterInput';

export interface HookesLawControlsProps {
  stiffnessNm: number;
  appliedForceN: number;
  massKg: number;
  loadingMode: SpringLoadingMode;
  disabled?: boolean;
  validationError?: string | null;
  validation?: HookesLawValidationResult;
  onChangeStiffness: (stiffnessNm: number) => void;
  onChangeAppliedForce: (forceN: number) => void;
  onChangeMass: (massKg: number) => void;
  onChangeLoadingMode: (mode: SpringLoadingMode) => void;
  onValidationError?: (message: string | null) => void;
}

export function HookesLawControls({
  stiffnessNm,
  appliedForceN,
  massKg,
  loadingMode,
  disabled = false,
  validationError = null,
  validation,
  onChangeStiffness,
  onChangeAppliedForce,
  onChangeMass,
  onChangeLoadingMode,
  onValidationError,
}: HookesLawControlsProps) {
  const errorMessages = validationError ? [validationError] : (validation?.errors ?? []);

  return (
    <div className="pendulum-controls-wrapper">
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
              disabled={disabled}
              onChange={onChangeStiffness}
              onValidationError={onValidationError}
            />
          </div>
          <input
            id="spring-stiffness-slider"
            type="range"
            min={SPRING_BOUNDS.stiffnessMinNm}
            max={SPRING_BOUNDS.stiffnessMaxNm}
            step={5}
            value={stiffnessNm}
            disabled={disabled}
            onChange={(e) => {
              onValidationError?.(null);
              onChangeStiffness(Number(e.target.value));
            }}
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
            disabled={disabled}
            onChange={(e) => {
              onValidationError?.(null);
              onChangeLoadingMode(e.target.value as SpringLoadingMode);
            }}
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
                disabled={disabled}
                onChange={onChangeAppliedForce}
                onValidationError={onValidationError}
              />
            </div>
            <input
              id="spring-force-slider"
              type="range"
              min={SPRING_BOUNDS.appliedForceMinN}
              max={SPRING_BOUNDS.appliedForceMaxN}
              step={1}
              value={appliedForceN}
              disabled={disabled}
              onChange={(e) => {
                onValidationError?.(null);
                onChangeAppliedForce(Number(e.target.value));
              }}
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
                disabled={disabled}
                onChange={onChangeMass}
                onValidationError={onValidationError}
              />
            </div>
            <input
              id="spring-mass-slider"
              type="range"
              min={SPRING_BOUNDS.massMinKg}
              max={SPRING_BOUNDS.massMaxKg}
              step={0.1}
              value={massKg}
              disabled={disabled}
              onChange={(e) => {
                onValidationError?.(null);
                onChangeMass(Number(e.target.value));
              }}
            />
            <div className="control-bounds">
              <span>{SPRING_BOUNDS.massMinKg} kg</span>
              <span>{SPRING_BOUNDS.massMaxKg} kg</span>
            </div>
          </div>
        )}
      </div>

      {errorMessages.map((err) => (
        <div key={err} className="control-feedback control-feedback-error" role="alert">
          {err}
        </div>
      ))}

      {validation?.warnings.map((warning) => (
        <div key={warning} className="control-feedback control-feedback-warning" role="alert">
          {warning}
        </div>
      ))}
    </div>
  );
}
