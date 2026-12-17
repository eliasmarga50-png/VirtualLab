import { PENDULUM_BOUNDS } from '../../physics/pendulum';
import { NumericParameterInput } from '../controls/NumericParameterInput';

export interface PendulumControlsProps {
  lengthM: number;
  onChangeLength: (lengthM: number) => void;
}

export function PendulumControls({ lengthM, onChangeLength }: PendulumControlsProps) {
  return (
    <div className="control-group">
      <div className="control-header">
        <label htmlFor="pendulum-length-number">Pendulum Length (m)</label>
        <NumericParameterInput
          id="pendulum-length-number"
          label="Pendulum Length"
          unit="m"
          value={lengthM}
          min={PENDULUM_BOUNDS.lengthMinM}
          max={PENDULUM_BOUNDS.lengthMaxM}
          step={0.1}
          onChange={onChangeLength}
        />
      </div>
    </div>
  );
}
