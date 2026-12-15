import type { ElectricalParameters } from '@virtuallab/shared';
import { useI18n } from '../../i18n/I18nContext';
import './ExperimentControls.css';
import { PowerControl } from './PowerControl';
import { PresetSelector } from './PresetSelector';
import { ResetControl } from './ResetControl';
import { ResistanceControl } from './ResistanceControl';
import { SwitchControl } from './SwitchControl';
import { VoltageControl } from './VoltageControl';

export interface ExperimentControlsPanelProps {
  params: ElectricalParameters;
  poweredOn: boolean;
  validationError?: string | null;
  warnings?: readonly string[];
  onChangeVoltage: (voltageV: number) => void;
  onChangeResistance: (resistanceOhm: number) => void;
  onTogglePower: () => void;
  onToggleSwitch: () => void;
  onReset: () => void;
  onSelectPreset: (parameters: ElectricalParameters) => void;
  onValidationError?: (message: string | null) => void;
}

export function ExperimentControlsPanel({
  params,
  poweredOn,
  validationError = null,
  warnings = [],
  onChangeVoltage,
  onChangeResistance,
  onTogglePower,
  onToggleSwitch,
  onReset,
  onSelectPreset,
  onValidationError,
}: ExperimentControlsPanelProps) {
  const { t } = useI18n();

  return (
    <section className="controls-panel" aria-label={t.controlsTitle}>
      <h2>{t.controlsTitle}</h2>

      <div className="controls-grid">
        <VoltageControl
          voltageV={params.voltageV}
          disabled={!poweredOn}
          onChange={onChangeVoltage}
          onValidationError={onValidationError}
        />

        <ResistanceControl
          resistanceOhm={params.resistanceOhm}
          onChange={onChangeResistance}
          onValidationError={onValidationError}
        />

        <PresetSelector onSelectPreset={onSelectPreset} />
      </div>

      <div className="controls-actions">
        <PowerControl poweredOn={poweredOn} onTogglePower={onTogglePower} />
        <SwitchControl switchClosed={params.switchClosed} onToggleSwitch={onToggleSwitch} />
        <ResetControl onReset={onReset} />
      </div>

      {validationError && (
        <div className="control-feedback control-feedback-error" role="alert">
          {validationError}
        </div>
      )}

      {warnings.map((warning) => (
        <div key={warning} className="control-feedback control-feedback-warning" role="alert">
          {warning}
        </div>
      ))}
    </section>
  );
}
