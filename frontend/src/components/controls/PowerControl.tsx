export interface PowerControlProps {
  poweredOn: boolean;
  onTogglePower: () => void;
}

export function PowerControl({ poweredOn, onTogglePower }: PowerControlProps) {
  return (
    <button
      type="button"
      className={`control-btn ${poweredOn ? 'control-btn-active' : ''}`}
      aria-pressed={poweredOn}
      onClick={onTogglePower}
    >
      Power Supply: {poweredOn ? 'ON' : 'OFF (0 V)'}
    </button>
  );
}
