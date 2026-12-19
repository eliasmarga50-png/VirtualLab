import type { SpringMeasurementRecord } from '../../data/hookeMeasurements';
import {
  calculateSpringStiffness,
  formatExtensionCm,
  formatExtensionM,
  formatForceN,
  formatStiffnessNm,
} from '../../physics/hooke';

export interface SpringMeasurementTableProps {
  records: readonly SpringMeasurementRecord[];
  onDelete?: (id: string) => void;
}

export function SpringMeasurementTable({ records, onDelete }: SpringMeasurementTableProps) {
  if (records.length === 0) {
    return (
      <p className="data-empty">
        No spring measurements recorded yet. Apply a load and click &ldquo;Record Measurement&rdquo;
        to collect force–extension pairs.
      </p>
    );
  }

  return (
    <div className="table-scroll">
      <table className="measurement-table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Applied Force (N)</th>
            <th scope="col">Extension (m)</th>
            <th scope="col">Extension (cm)</th>
            <th scope="col">Set k (N/m)</th>
            <th scope="col">Calc k = F/x</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => {
            const calcK = calculateSpringStiffness(record.appliedForceN, record.extensionM);
            return (
              <tr key={record.id}>
                <td>{index + 1}</td>
                <td>{formatForceN(record.appliedForceN)}</td>
                <td>{formatExtensionM(record.extensionM)}</td>
                <td>{formatExtensionCm(record.extensionM)}</td>
                <td>{formatStiffnessNm(record.stiffnessNm)}</td>
                <td>{calcK !== null ? formatStiffnessNm(calcK) : '—'}</td>
                <td>
                  <button
                    type="button"
                    className="table-delete-btn"
                    aria-label={`Delete spring measurement ${index + 1}`}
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
