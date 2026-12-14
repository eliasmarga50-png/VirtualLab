import { memo } from 'react';
import { Circle, Group, Line, Text } from 'react-konva';
import { formatCurrent } from '../../physics/formatting';

export interface AmmeterNodeProps {
  x: number;
  y: number;
  currentA: number;
  maxScaleA?: number;
  label?: string;
}

export const AmmeterNode = memo(function AmmeterNode({
  x,
  y,
  currentA,
  maxScaleA = 1.0,
  label = 'Ammeter',
}: AmmeterNodeProps) {
  const ratio = Math.min(1, Math.max(0, currentA / maxScaleA));
  // Sweep needle from -135 deg (0 A) to -45 deg (maxScaleA)
  const angleRad = ((-135 + ratio * 90) * Math.PI) / 180;
  const needleX = Math.cos(angleRad) * 18;
  const needleY = Math.sin(angleRad) * 18;

  return (
    <Group x={x} y={y}>
      <Line points={[-48, 0, -24, 0]} stroke="#1e293b" strokeWidth={3} />
      <Line points={[24, 0, 48, 0]} stroke="#1e293b" strokeWidth={3} />

      <Circle x={0} y={0} radius={24} fill="#ffffff" stroke="#1d4ed8" strokeWidth={2.5} />
      {/* Analog meter needle */}
      <Line points={[0, 8, needleX, needleY]} stroke="#dc2626" strokeWidth={2} lineCap="round" />
      <Circle x={0} y={8} radius={3} fill="#1e293b" />

      <Text
        x={-12}
        y={-18}
        width={24}
        align="center"
        text="A"
        fontSize={12}
        fontStyle="bold"
        fill="#1d4ed8"
      />

      <Text
        x={-60}
        y={30}
        width={120}
        align="center"
        text={`${label}: ${formatCurrent(currentA)}`}
        fontSize={12}
        fill="#0f172a"
      />
    </Group>
  );
});
