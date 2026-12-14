import { ELECTRICAL_BOUNDS } from '@virtuallab/shared';
import { NumericParameterInput } from './NumericParameterInput';

export interface VoltageControlProps {
  voltageV: number;
  disabled?: boolean;
  onChange: (voltageV: number) => void;
  onValidationError?: (message: string | null) => void;
}

export function VoltageControl({
  voltageV,
  disabled = false,
  onChange,
  onValidationError,
}: VoltageControlProps) {
  return (
    <div className="control-group">
      <div className="control-header">
        <label htmlFor="voltage-slider">Battery Voltage (V)</label>
        <NumericParameterInput
          id="voltage-number"
          label="Battery Voltage"
          unit="V"
          value={voltageV}
          min={ELECTRICAL_BOUNDS.voltageMinV}
          max={ELECTRICAL_BOUNDS.voltageMaxV}
          step={0.5}
          disabled={disabled}
          onChange={onChange}
          onValidationError={onValidationError}
        />
      </div>

      <input
        id="voltage-slider"
        type="range"
        min={ELECTRICAL_BOUNDS.voltageMinV}
        max={ELECTRICAL_BOUNDS.voltageMaxV}
        step={0.5}
        value={voltageV}
        disabled={disabled}
        onChange={(e) => {
          onValidationError?.(null);
          onChange(Number(e.target.value));
        }}
      />

      <div className="control-bounds">
        <span>{ELECTRICAL_BOUNDS.voltageMinV} V</span>
        <span>{ELECTRICAL_BOUNDS.voltageMaxV} V</span>
      </div>
    </div>
  );
}
