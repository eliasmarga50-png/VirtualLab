import { memo } from 'react';
import { ELECTRICAL_BOUNDS } from '@virtuallab/shared';
import { Circle, Group, Line, Text } from 'react-konva';
import { formatVoltage } from '../../physics/formatting';

export interface VoltmeterNodeProps {
  x: number;
  y: number;
  voltageV: number;
  maxScaleV?: number;
  label?: string;
}

export const VoltmeterNode = memo(function VoltmeterNode({
  x,
  y,
  voltageV,
  maxScaleV = ELECTRICAL_BOUNDS.voltageMaxV,
  label = 'Voltmeter',
}: VoltmeterNodeProps) {
  const ratio = Math.min(1, Math.max(0, voltageV / maxScaleV));
  const angleRad = ((-135 + ratio * 90) * Math.PI) / 180;
  const needleX = Math.cos(angleRad) * 18;
  const needleY = Math.sin(angleRad) * 18;

  return (
    <Group x={x} y={y}>
      <Line points={[-48, 0, -24, 0]} stroke="#1e293b" strokeWidth={3} />
      <Line points={[24, 0, 48, 0]} stroke="#1e293b" strokeWidth={3} />

      <Circle x={0} y={0} radius={24} fill="#ffffff" stroke="#b45309" strokeWidth={2.5} />
      <Line points={[0, 8, needleX, needleY]} stroke="#dc2626" strokeWidth={2} lineCap="round" />
      <Circle x={0} y={8} radius={3} fill="#1e293b" />

      <Text
        x={-12}
        y={-18}
        width={24}
        align="center"
        text="V"
        fontSize={12}
        fontStyle="bold"
        fill="#b45309"
      />
      <Text x={-42} y={-16} text="-" fontSize={12} fontStyle="bold" fill="#1d4ed8" />
      <Text x={32} y={-16} text="+" fontSize={12} fontStyle="bold" fill="#dc2626" />

      <Text
        x={-60}
        y={30}
        width={120}
        align="center"
        text={`${label}: ${formatVoltage(voltageV)}`}
        fontSize={12}
        fill="#0f172a"
      />
    </Group>
  );
});
