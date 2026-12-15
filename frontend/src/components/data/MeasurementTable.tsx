import type { MeasurementRecord } from '@virtuallab/shared';
import { formatCurrent, formatResistance, formatVoltage } from '../../physics/formatting';
import { calculateExperimentalResistance } from '../../physics/graphAnalysis';

export interface MeasurementTableProps {
  records: readonly MeasurementRecord[];
  onUpdateNote?: (id: string, note: string) => void;
  onDelete?: (id: string) => void;
}

export function MeasurementTable({ records, onUpdateNote, onDelete }: MeasurementTableProps) {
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
            <th scope="col">Calc R = V/I</th>
            <th scope="col">Note</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => {
            const calcR = calculateExperimentalResistance(record);
            return (
              <tr key={record.id}>
                <td>{index + 1}</td>
                <td>{formatVoltage(record.voltageV)}</td>
                <td>{formatCurrent(record.currentA)}</td>
                <td>{formatResistance(record.resistanceOhm)}</td>
                <td>{calcR !== null ? formatResistance(calcR) : '—'}</td>
                <td>
                  <input
                    type="text"
                    className="table-note-input"
                    aria-label={`Note for measurement ${index + 1}`}
                    value={record.note ?? ''}
                    placeholder="Add note..."
                    onChange={(e) => onUpdateNote?.(record.id, e.target.value)}
                  />
                </td>
                <td>
                  <button
                    type="button"
                    className="table-delete-btn"
                    aria-label={`Delete measurement ${index + 1}`}
                    onClick={() => onDelete?.(record.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
