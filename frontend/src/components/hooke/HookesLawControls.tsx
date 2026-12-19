import { SPRING_BOUNDS } from '../../physics/hooke';
import { NumericParameterInput } from '../controls/NumericParameterInput';

export interface HookesLawControlsProps {
  stiffnessNm: number;
  onChangeStiffness: (stiffnessNm: number) => void;
}

export function HookesLawControls({ stiffnessNm, onChangeStiffness }: HookesLawControlsProps) {
  return (
    <div className="controls-grid">
      <div className="control-group">
        <div className="control-header">
          <label htmlFor="spring-stiffness-number">Spring Stiffness k (N/m)</label>
          <NumericParameterInput
            id="spring-stiffness-number"
            label="Spring Stiffness"
            unit="N/m"
            value={stiffnessNm}
            min={SPRING_BOUNDS.stiffnessMinNm}
            max={SPRING_BOUNDS.stiffnessMaxNm}
            step={5}
            onChange={onChangeStiffness}
          />
        </div>
      </div>
    </div>
  );
}
