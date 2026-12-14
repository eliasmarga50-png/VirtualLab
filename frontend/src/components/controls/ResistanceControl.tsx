import { ELECTRICAL_BOUNDS } from '@virtuallab/shared';

export interface ResistanceControlProps {
  resistanceOhm: number;
  disabled?: boolean;
  onChange: (resistanceOhm: number) => void;
}

export function ResistanceControl({
  resistanceOhm,
  disabled = false,
  onChange,
}: ResistanceControlProps) {
  return (
    <div className="control-group">
      <div className="control-header">
        <label htmlFor="resistance-slider">Resistor Resistance (Ω)</label>
        <span className="control-readout">{resistanceOhm.toFixed(0)} Ω</span>
      </div>

      <input
        id="resistance-slider"
        type="range"
        min={ELECTRICAL_BOUNDS.resistanceMinOhm}
        max={ELECTRICAL_BOUNDS.resistanceMaxOhm}
        step={5}
        value={resistanceOhm}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />

      <div className="control-bounds">
        <span>{ELECTRICAL_BOUNDS.resistanceMinOhm} Ω</span>
        <span>{ELECTRICAL_BOUNDS.resistanceMaxOhm} Ω</span>
      </div>
    </div>
  );
}
