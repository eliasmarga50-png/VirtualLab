import { lazy, Suspense } from 'react';
import type { MeasurementRecord } from '@virtuallab/shared';
import {
  downloadExportFile,
  measurementsToCsv,
  measurementsToJson,
} from '../../data/exportData';
import './DataAnalysis.css';
import { GraphSlopeSummary } from './GraphSlopeSummary';
import { MeasurementTable } from './MeasurementTable';

const VoltageCurrentChart = lazy(async () => {
  const mod = await import('./VoltageCurrentChart');
  return { default: mod.VoltageCurrentChart };
});

export interface DataAnalysisPanelProps {
  records: readonly MeasurementRecord[];
  recordError: string | null;
  onRecord: () => void;
  onUpdateNote: (id: string, note: string) => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
}

export function DataAnalysisPanel({
  records,
  recordError,
  onRecord,
  onUpdateNote,
  onDeleteRecord,
  onClearAll,
}: DataAnalysisPanelProps) {
  return (
    <section className="data-panel" aria-label="Experimental data and graphing">
      <div className="data-header">
        <h2>Experimental Data &amp; V–I Graph ({records.length})</h2>
        <div className="data-actions">
          <button type="button" className="control-btn control-btn-active" onClick={onRecord}>
            Record Measurement
          </button>
          <button
            type="button"
            className="control-btn"
            disabled={records.length === 0}
            onClick={() =>
              downloadExportFile(
                measurementsToCsv(records),
                'ohms-law-measurements.csv',
                'text/csv;charset=utf-8'
              )
            }
          >
            Export CSV
          </button>
          <button
            type="button"
            className="control-btn"
            disabled={records.length === 0}
            onClick={() =>
              downloadExportFile(
                measurementsToJson(records),
                'ohms-law-measurements.json',
                'application/json'
              )
            }
          >
            Export JSON
          </button>
          <button
            type="button"
            className="control-btn control-btn-secondary"
            disabled={records.length === 0}
            onClick={onClearAll}
          >
            Clear Data
          </button>
        </div>
      </div>

      {recordError && (
        <div className="control-feedback control-feedback-warning" role="alert">
          {recordError}
        </div>
      )}

      <MeasurementTable records={records} onUpdateNote={onUpdateNote} onDelete={onDeleteRecord} />
      <Suspense fallback={<p className="data-empty">Loading graph...</p>}>
        <VoltageCurrentChart records={records} />
      </Suspense>
      <GraphSlopeSummary records={records} />
    </section>
  );
}
