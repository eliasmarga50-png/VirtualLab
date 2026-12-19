export type SpringLoadingStatus = 'unloaded' | 'loading' | 'paused' | 'loaded';

export interface SpringSimulationControlsProps {
  status: SpringLoadingStatus;
  canApply?: boolean;
  onApplyLoad: () => void;
}

export function SpringSimulationControls({
  status,
  canApply = true,
  onApplyLoad,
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
    </div>
  );
}
