export type PendulumSimulationStatus = 'idle' | 'running' | 'paused';

export interface PendulumSimulationControlsProps {
  status: PendulumSimulationStatus;
  canStart?: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onRepeat: () => void;
}

export function PendulumSimulationControls({
  status,
  canStart = true,
  onStart,
  onPause,
  onResume,
  onReset,
  onRepeat,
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
      {status === 'paused' && (
        <button
          type="button"
          className="control-btn control-btn-success"
          disabled={!canStart}
          onClick={onResume}
        >
          Resume
        </button>
      )}
      <button
        type="button"
        className="control-btn"
        disabled={!canStart}
        onClick={onRepeat}
      >
        Repeat
      </button>
      <button type="button" className="control-btn control-btn-secondary" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
