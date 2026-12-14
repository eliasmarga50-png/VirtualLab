const MEASUREMENT_STEPS: readonly string[] = [
  'Ensure the circuit switch is CLOSED before recording readings.',
  'Read the potential difference (V) from the parallel Voltmeter in volts.',
  'Read the electric current (I) from the series Ammeter in amperes (A).',
  'Change only one independent variable at a time (either V or R) to run a fair controlled experiment.',
  'Record at least 4 data points to observe a clear linear or inverse trend.',
];

export function MeasurementInstructions() {
  return (
    <div className="guide-section">
      <h3>How to Take Accurate Measurements</h3>
      <ol className="guide-list">
        {MEASUREMENT_STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
