import { ELECTRICAL_BOUNDS } from '@virtuallab/shared';
import { NumericParameterInput } from './NumericParameterInput';

export interface ResistanceControlProps {
  resistanceOhm: number;
  disabled?: boolean;
  onChange: (resistanceOhm: number) => void;
  onValidationError?: (message: string | null) => void;
}

export function ResistanceControl({
  resistanceOhm,
  disabled = false,
  onChange,
  onValidationError,
}: ResistanceControlProps) {
  return (
    <div className="control-group">
      <div className="control-header">
        <label htmlFor="resistance-slider">Resistor Resistance (Ω)</label>
        <NumericParameterInput
          id="resistance-number"
          label="Resistor Resistance"
          unit="Ω"
          value={resistanceOhm}
          min={ELECTRICAL_BOUNDS.resistanceMinOhm}
          max={ELECTRICAL_BOUNDS.resistanceMaxOhm}
          step={5}
          disabled={disabled}
          onChange={onChange}
          onValidationError={onValidationError}
        />
      </div>

      <input
        id="resistance-slider"
        type="range"
        min={ELECTRICAL_BOUNDS.resistanceMinOhm}
        max={ELECTRICAL_BOUNDS.resistanceMaxOhm}
        step={5}
        value={resistanceOhm}
        disabled={disabled}
        onChange={(e) => {
          onValidationError?.(null);
          onChange(Number(e.target.value));
        }}
      />

      <div className="control-bounds">
        <span>{ELECTRICAL_BOUNDS.resistanceMinOhm} Ω</span>
        <span>{ELECTRICAL_BOUNDS.resistanceMaxOhm} Ω</span>
      </div>
    </div>
  );
}
