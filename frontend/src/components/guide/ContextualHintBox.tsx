import type { SimulationSnapshot } from '../../physics/simulationEngine';

export interface ContextualHintBoxProps {
  stepId: string;
  snapshot: SimulationSnapshot;
}

function getContextualHint(stepId: string, snapshot: SimulationSnapshot): string {
  if (snapshot.status === 'open-circuit') {
    return 'Hint: Your circuit switch is currently OPEN. Close the switch to observe live current on the ammeter.';
  }
  if (snapshot.status === 'short-circuit-warning') {
    return 'Hint: Resistance is set to 0 Ω. Increase resistance above 0 Ω to avoid a short-circuit condition.';
  }
  switch (stepId) {
    case 'constant-r':
      return 'Hint: Hold R at 100 Ω and compare I at 3 V, 6 V, 9 V, and 12 V. Notice that V / I stays equal to 100 Ω.';
    case 'constant-v':
      return 'Hint: Hold V at 12 V and double R from 50 Ω to 100 Ω to 200 Ω. Notice that current drops by half each time.';
    case 'predict':
      return 'Hint: Use the circuit bench above to test your predictions directly after answering!';
    default:
      return 'Hint: Adjust voltage or resistance sliders above and watch how the ammeter and voltmeter respond immediately.';
  }
}

export function ContextualHintBox({ stepId, snapshot }: ContextualHintBoxProps) {
  return (
    <div className="guide-hint" role="note">
      <strong>Learning Hint:</strong> {getContextualHint(stepId, snapshot)}
    </div>
  );
}
