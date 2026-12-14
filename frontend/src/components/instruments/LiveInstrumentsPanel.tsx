import { formatCurrent, formatResistance, formatVoltage } from '../../physics/formatting';
import type { SimulationSnapshot } from '../../physics/simulationEngine';
import './LiveInstrumentsPanel.css';

export interface LiveInstrumentsPanelProps {
  snapshot: SimulationSnapshot;
}

export function LiveInstrumentsPanel({ snapshot }: LiveInstrumentsPanelProps) {
  const { reading, sourceEmfV } = snapshot;

  return (
    <section className="instruments-panel" aria-label="Live measurement instruments">
      <div className="instrument-card">
        <span className="instrument-label">Voltmeter (Across R)</span>
        <strong className="instrument-value">{formatVoltage(reading.voltageV)}</strong>
        <span className="instrument-subvalue">Source EMF: {formatVoltage(sourceEmfV)}</span>
      </div>

      <div className="instrument-card">
        <span className="instrument-label">Ammeter (Series I)</span>
        <strong className="instrument-value">{formatCurrent(reading.currentA)}</strong>
        <span className="instrument-subvalue">
          {reading.currentA > 0 ? formatCurrent(reading.currentA, true) : '0.0 mA'}
        </span>
      </div>

      <div className="instrument-card">
        <span className="instrument-label">Resistance (R)</span>
        <strong className="instrument-value">{formatResistance(reading.resistanceOhm)}</strong>
        <span className="instrument-subvalue">Ideal ohmic resistor</span>
      </div>

      <div className="instrument-card">
        <span className="instrument-label">Ohm&apos;s Law Check</span>
        <strong className="instrument-value">V = I × R</strong>
        <span className="instrument-subvalue">
          {formatVoltage(reading.voltageV)} = {formatCurrent(reading.currentA)} ×{' '}
          {formatResistance(reading.resistanceOhm)}
        </span>
      </div>
    </section>
  );
}
