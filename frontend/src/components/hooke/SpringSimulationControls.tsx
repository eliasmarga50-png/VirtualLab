export type SpringLoadingStatus = 'unloaded' | 'loading' | 'paused' | 'loaded';

export interface SpringSimulationControlsProps {
  status: SpringLoadingStatus;
  canApply?: boolean;
  onApplyLoad: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onRepeat: () => void;
}

export function SpringSimulationControls({
  status,
  canApply = true,
  onApplyLoad,
  onPause,
  onResume,
  onReset,
  onRepeat,
}: SpringSimulationControlsProps) {
  return (
    <div className="controls-actions">
      {status === 'unloaded' && (
        <button
          type="button"
          className="control-btn control-btn-active"
          disabled={!canApply}
          onClick={onApplyLoad}
        >
          Apply Load
        </button>
      )}
      {status === 'loading' && (
        <button type="button" className="control-btn control-btn-warning" onClick={onPause}>
          Pause
        </button>
      )}
      {status === 'paused' && (
        <button
          type="button"
          className="control-btn control-btn-success"
          disabled={!canApply}
          onClick={onResume}
        >
          Resume
        </button>
      )}
      <button type="button" className="control-btn" disabled={!canApply} onClick={onRepeat}>
        Repeat
      </button>
      <button type="button" className="control-btn control-btn-secondary" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
