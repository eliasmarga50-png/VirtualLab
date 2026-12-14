export interface ResetControlProps {
  onReset: () => void;
}

export function ResetControl({ onReset }: ResetControlProps) {
  return (
    <button type="button" className="control-btn control-btn-secondary" onClick={onReset}>
      Reset Experiment
    </button>
  );
}
