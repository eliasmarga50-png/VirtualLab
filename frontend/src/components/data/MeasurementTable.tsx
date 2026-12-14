import type { MeasurementRecord } from '@virtuallab/shared';
import { formatCurrent, formatResistance, formatVoltage } from '../../physics/formatting';

export interface MeasurementTableProps {
  records: readonly MeasurementRecord[];
}

export function MeasurementTable({ records }: MeasurementTableProps) {
  if (records.length === 0) {
    return (
      <p className="data-empty">
        No measurements recorded yet. Close the circuit and click &ldquo;Record Measurement&rdquo;
        to collect experimental data.
      </p>
    );
  }

  return (
    <div className="table-scroll">
      <table className="measurement-table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Voltage (V)</th>
            <th scope="col">Current (A)</th>
            <th scope="col">Set R (Ω)</th>
            <th scope="col">Note</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <tr key={record.id}>
              <td>{index + 1}</td>
              <td>{formatVoltage(record.voltageV)}</td>
              <td>{formatCurrent(record.currentA)}</td>
              <td>{formatResistance(record.resistanceOhm)}</td>
              <td>{record.note ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
