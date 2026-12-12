import { Group, Line, Rect, Text } from 'react-konva';

export interface BatteryNodeProps {
  x: number;
  y: number;
  voltageV: number;
  label?: string;
}

export function BatteryNode({ x, y, voltageV, label = 'DC Battery' }: BatteryNodeProps) {
  return (
    <Group x={x} y={y}>
      <Rect
        x={-48}
        y={-28}
        width={96}
        height={56}
        cornerRadius={8}
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth={1.5}
      />
      {/* Left terminal lead (-) */}
      <Line points={[-48, 0, -14, 0]} stroke="#1e293b" strokeWidth={3} />
      {/* Negative short thick plate */}
      <Line points={[-14, -12, -14, 12]} stroke="#1d4ed8" strokeWidth={4} />
      {/* Positive long thin plate */}
      <Line points={[10, -20, 10, 20]} stroke="#dc2626" strokeWidth={2.5} />
      {/* Right terminal lead (+) */}
      <Line points={[10, 0, 48, 0]} stroke="#1e293b" strokeWidth={3} />

      <Text x={-36} y={-22} text="-" fontSize={14} fontStyle="bold" fill="#1d4ed8" />
      <Text x={24} y={-22} text="+" fontSize={14} fontStyle="bold" fill="#dc2626" />

      <Text
        x={-48}
        y={34}
        width={96}
        align="center"
        text={`${label} (${voltageV.toFixed(1)} V)`}
        fontSize={12}
        fill="#0f172a"
      />
    </Group>
  );
}
