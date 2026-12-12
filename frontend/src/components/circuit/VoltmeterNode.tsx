import { Circle, Group, Line, Text } from 'react-konva';

export interface VoltmeterNodeProps {
  x: number;
  y: number;
  voltageV: number;
  label?: string;
}

export function VoltmeterNode({ x, y, voltageV, label = 'Voltmeter' }: VoltmeterNodeProps) {
  return (
    <Group x={x} y={y}>
      <Line points={[-48, 0, -24, 0]} stroke="#1e293b" strokeWidth={3} />
      <Line points={[24, 0, 48, 0]} stroke="#1e293b" strokeWidth={3} />

      <Circle x={0} y={0} radius={24} fill="#ffffff" stroke="#b45309" strokeWidth={2.5} />
      <Text
        x={-12}
        y={-10}
        width={24}
        align="center"
        text="V"
        fontSize={18}
        fontStyle="bold"
        fill="#b45309"
      />

      <Text
        x={-54}
        y={30}
        width={108}
        align="center"
        text={`${label}: ${voltageV.toFixed(2)} V`}
        fontSize={12}
        fill="#0f172a"
      />
    </Group>
  );
}
