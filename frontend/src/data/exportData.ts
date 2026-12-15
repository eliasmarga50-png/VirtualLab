import type { MeasurementRecord } from '@virtuallab/shared';
import { calculateExperimentalResistance } from '../physics/graphAnalysis';

function escapeCsvField(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function measurementsToCsv(records: readonly MeasurementRecord[]): string {
  const header =
    'Index,Voltage_V,Current_A,SetResistance_Ohm,CalculatedResistance_Ohm,RecordedAt,Note';
  const rows = records.map((record, index) => {
    const calcR = calculateExperimentalResistance(record);
    return [
      String(index + 1),
      record.voltageV.toFixed(2),
      record.currentA.toFixed(4),
      record.resistanceOhm.toFixed(1),
      calcR !== null ? calcR.toFixed(2) : '',
      record.recordedAt,
      escapeCsvField(record.note ?? ''),
    ].join(',');
  });

  return [header, ...rows].join('\n');
}

export function measurementsToJson(records: readonly MeasurementRecord[]): string {
  return JSON.stringify(records, null, 2);
}

export function downloadExportFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
