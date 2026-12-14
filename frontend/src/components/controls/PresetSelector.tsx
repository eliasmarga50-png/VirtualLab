import type { ElectricalParameters } from '@virtuallab/shared';
import { EXPERIMENT_PRESETS } from '../../physics/presets';

export interface PresetSelectorProps {
  onSelectPreset: (parameters: ElectricalParameters) => void;
}

export function PresetSelector({ onSelectPreset }: PresetSelectorProps) {
  return (
    <div className="control-group">
      <label htmlFor="preset-selector">Predefined Lab Configurations</label>
      <select
        id="preset-selector"
        className="preset-select"
        defaultValue=""
        onChange={(e) => {
          const preset = EXPERIMENT_PRESETS.find((p) => p.id === e.target.value);
          if (preset) {
            onSelectPreset(preset.parameters);
          }
        }}
      >
        <option value="" disabled>
          Choose a preset configuration...
        </option>
        {EXPERIMENT_PRESETS.map((preset) => (
          <option key={preset.id} value={preset.id}>
            {preset.label}
          </option>
        ))}
      </select>
    </div>
  );
}
