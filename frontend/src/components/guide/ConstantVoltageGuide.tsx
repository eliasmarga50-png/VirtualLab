import type { ElectricalParameters } from '@virtuallab/shared';

export interface ConstantVoltageGuideProps {
  onApplyParameters: (params: ElectricalParameters) => void;
}

const TRIAL_RESISTANCES = [50, 100, 200, 400] as const;

export function ConstantVoltageGuide({ onApplyParameters }: ConstantVoltageGuideProps) {
  return (
    <div className="guide-section">
      <h3>Investigation B: Constant Voltage (V = 12 V)</h3>
      <p>
        Keep battery voltage fixed at <strong>12 V</strong> and double the resistance step by step.
        Observe how current decreases inversely with resistance (I ∝ 1 / R).
      </p>
      <div className="trial-buttons">
        {TRIAL_RESISTANCES.map((resistanceOhm) => (
          <button
            key={resistanceOhm}
            type="button"
            className="control-btn"
            onClick={() =>
              onApplyParameters({ voltageV: 12, resistanceOhm, switchClosed: true })
            }
          >
            Set 12 V, {resistanceOhm} Ω
          </button>
        ))}
      </div>
    </div>
  );
}
