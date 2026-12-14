import { ELECTRICAL_BOUNDS } from '@virtuallab/shared';

export interface VoltageControlProps {
  voltageV: number;
  disabled?: boolean;
  onChange: (voltageV: number) => void;
}

export function VoltageControl({ voltageV, disabled = false, onChange }: VoltageControlProps) {
  return (
    <div className="control-group">
      <div className="control-header">
        <label htmlFor="voltage-slider">Battery Voltage (V)</label>
        <span className="control-readout">{voltageV.toFixed(1)} V</span>
      </div>

      <input
        id="voltage-slider"
        type="range"
        min={ELECTRICAL_BOUNDS.voltageMinV}
        max={ELECTRICAL_BOUNDS.voltageMaxV}
        step={0.5}
        value={voltageV}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />

      <div className="control-bounds">
        <span>{ELECTRICAL_BOUNDS.voltageMinV} V</span>
        <span>{ELECTRICAL_BOUNDS.voltageMaxV} V</span>
      </div>
    </div>
  );
}
