import type { ElectricalParameters } from '@virtuallab/shared';

export interface ConstantResistanceGuideProps {
  onApplyParameters: (params: ElectricalParameters) => void;
}

const TRIAL_VOLTAGES = [3, 6, 9, 12] as const;

export function ConstantResistanceGuide({ onApplyParameters }: ConstantResistanceGuideProps) {
  return (
    <div className="guide-section">
      <h3>Investigation A: Constant Resistance (R = 100 Ω)</h3>
      <p>
        Keep resistance fixed at <strong>100 Ω</strong> and increase the battery voltage step by
        step. Observe how current increases proportionally with voltage (I ∝ V).
      </p>
      <div className="trial-buttons">
        {TRIAL_VOLTAGES.map((voltageV) => (
          <button
            key={voltageV}
            type="button"
            className="control-btn"
            onClick={() =>
              onApplyParameters({ voltageV, resistanceOhm: 100, switchClosed: true })
            }
          >
            Set {voltageV} V, 100 Ω
          </button>
        ))}
      </div>
    </div>
  );
}
