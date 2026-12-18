import { PENDULUM_BOUNDS, type PendulumValidationResult } from '../../physics/pendulum';
import { NumericParameterInput } from '../controls/NumericParameterInput';

export interface PendulumControlsProps {
  lengthM: number;
  initialAngleDeg: number;
  disabled?: boolean;
  validationError?: string | null;
  validation?: PendulumValidationResult;
  onChangeLength: (lengthM: number) => void;
  onChangeAngle: (angleDeg: number) => void;
  onValidationError?: (message: string | null) => void;
}

export function PendulumControls({
  lengthM,
  initialAngleDeg,
  disabled = false,
  validationError = null,
  validation,
  onChangeLength,
  onChangeAngle,
  onValidationError,
}: PendulumControlsProps) {
  const errorMessages = validationError ? [validationError] : (validation?.errors ?? []);

  return (
    <div className="pendulum-controls-wrapper">
      <div className="controls-grid">
        <div className="control-group">
          <div className="control-header">
            <label htmlFor="pendulum-length-slider">Pendulum Length (m)</label>
            <NumericParameterInput
              id="pendulum-length-number"
              label="Pendulum Length"
              unit="m"
              value={lengthM}
              min={PENDULUM_BOUNDS.lengthMinM}
              max={PENDULUM_BOUNDS.lengthMaxM}
              step={0.1}
              disabled={disabled}
              onChange={onChangeLength}
              onValidationError={onValidationError}
            />
          </div>
          <input
            id="pendulum-length-slider"
            type="range"
            min={PENDULUM_BOUNDS.lengthMinM}
            max={PENDULUM_BOUNDS.lengthMaxM}
            step={0.1}
            value={lengthM}
            disabled={disabled}
            onChange={(e) => {
              onValidationError?.(null);
              onChangeLength(Number(e.target.value));
            }}
          />
          <div className="control-bounds">
            <span>{PENDULUM_BOUNDS.lengthMinM} m</span>
            <span>{PENDULUM_BOUNDS.lengthMaxM} m</span>
          </div>
        </div>

        <div className="control-group">
          <div className="control-header">
            <label htmlFor="pendulum-angle-slider">Initial Angle (°)</label>
            <NumericParameterInput
              id="pendulum-angle-number"
              label="Initial Angle"
              unit="°"
              value={initialAngleDeg}
              min={PENDULUM_BOUNDS.angleMinDeg}
              max={PENDULUM_BOUNDS.angleMaxDeg}
              step={1}
              disabled={disabled}
              onChange={onChangeAngle}
              onValidationError={onValidationError}
            />
          </div>
          <input
            id="pendulum-angle-slider"
            type="range"
            min={PENDULUM_BOUNDS.angleMinDeg}
            max={PENDULUM_BOUNDS.angleMaxDeg}
            step={1}
            value={initialAngleDeg}
            disabled={disabled}
            onChange={(e) => {
              onValidationError?.(null);
              onChangeAngle(Number(e.target.value));
            }}
          />
          <div className="control-bounds">
            <span>{PENDULUM_BOUNDS.angleMinDeg}°</span>
            <span>{PENDULUM_BOUNDS.angleMaxDeg}°</span>
          </div>
        </div>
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
