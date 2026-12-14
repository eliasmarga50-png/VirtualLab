import type { MeasurementRecord } from '@virtuallab/shared';
import {
  CartesianGrid,
  Label,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface VoltageCurrentChartProps {
  records: readonly MeasurementRecord[];
}

export function VoltageCurrentChart({ records }: VoltageCurrentChartProps) {
  if (records.length === 0) {
    return (
      <p className="data-empty">
        Record at least 2 measurements to plot the Voltage (V) vs. Current (I) graph.
      </p>
    );
  }

  const chartData = [...records]
    .sort((a, b) => a.currentA - b.currentA)
    .map((r) => ({
      currentA: Number(r.currentA.toFixed(4)),
      voltageV: Number(r.voltageV.toFixed(2)),
    }));

  return (
    <div className="chart-container" aria-label="Voltage versus current graph">
      <ResponsiveContainer width="100%" height={280}>
        <ScatterChart margin={{ top: 16, right: 24, bottom: 32, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
          <XAxis type="number" dataKey="currentA" name="Current" unit=" A">
            <Label value="Current I (A)" offset={-18} position="insideBottom" />
          </XAxis>
          <YAxis type="number" dataKey="voltageV" name="Voltage" unit=" V">
            <Label value="Voltage V (V)" angle={-90} position="insideLeft" />
          </YAxis>
          <Tooltip
            cursor={{ strokeDasharray: '3 3' }}
            formatter={(value: number, name: string) =>
              name === 'Current' ? [`${value.toFixed(3)} A`, 'Current (I)'] : [`${value.toFixed(2)} V`, 'Voltage (V)']
            }
          />
          <Scatter name="Measurements" data={chartData} fill="#1d4ed8" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
