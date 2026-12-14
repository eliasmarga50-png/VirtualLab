export interface SwitchControlProps {
  switchClosed: boolean;
  onToggleSwitch: () => void;
}

export function SwitchControl({ switchClosed, onToggleSwitch }: SwitchControlProps) {
  return (
    <button
      type="button"
      className={`control-btn ${switchClosed ? 'control-btn-success' : 'control-btn-warning'}`}
      aria-pressed={switchClosed}
      onClick={onToggleSwitch}
    >
      Circuit Switch: {switchClosed ? 'CLOSED' : 'OPEN'}
    </button>
  );
}
