export type PendulumSimulationStatus = 'idle' | 'running' | 'paused';

export interface PendulumSimulationControlsProps {
  status: PendulumSimulationStatus;
  canStart?: boolean;
  onStart: () => void;
  onPause: () => void;
}

export function PendulumSimulationControls({
  status,
  canStart = true,
  onStart,
  onPause,
}: PendulumSimulationControlsProps) {
  return (
    <div className="controls-actions">
      {status === 'idle' && (
        <button
          type="button"
          className="control-btn control-btn-active"
          disabled={!canStart}
          onClick={onStart}
        >
          Start
        </button>
      )}
      {status === 'running' && (
        <button type="button" className="control-btn control-btn-warning" onClick={onPause}>
          Pause
        </button>
      )}
    </div>
  );
}
