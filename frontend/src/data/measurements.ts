import { measurementRecordSchema, type MeasurementRecord } from '@virtuallab/shared';
import type { SimulationSnapshot } from '../physics/simulationEngine';

export interface RecordAttemptResult {
  record: MeasurementRecord | null;
  error: string | null;
}

export function createMeasurementRecord(
  snapshot: SimulationSnapshot,
  note?: string
): RecordAttemptResult {
  if (snapshot.status !== 'closed-valid') {
    return {
      record: null,
      error: 'Close the circuit with valid resistance (> 0 Ω) before recording a measurement.',
    };
  }

  const candidate: MeasurementRecord = {
    id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    voltageV: snapshot.reading.voltageV,
    currentA: snapshot.reading.currentA,
    resistanceOhm: snapshot.reading.resistanceOhm,
    recordedAt: new Date().toISOString(),
    note: note?.trim() ? note.trim() : undefined,
  };

  const parsed = measurementRecordSchema.safeParse(candidate);
  if (!parsed.success) {
    return {
      record: null,
      error: 'Measurement values are outside valid laboratory bounds.',
    };
  }

  return { record: parsed.data, error: null };
}

export function updateMeasurementNote(
  records: readonly MeasurementRecord[],
  id: string,
  note: string
): MeasurementRecord[] {
  const trimmed = note.trim();
  return records.map((record) =>
    record.id === id ? { ...record, note: trimmed ? trimmed : undefined } : record
  );
}

export function deleteMeasurementById(
  records: readonly MeasurementRecord[],
  id: string
): MeasurementRecord[] {
  return records.filter((record) => record.id !== id);
}
