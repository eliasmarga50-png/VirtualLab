import { Group, Line, Rect, Text } from 'react-konva';

export interface ResistorNodeProps {
  x: number;
  y: number;
  resistanceOhm: number;
  label?: string;
}

export function ResistorNode({ x, y, resistanceOhm, label = 'Resistor' }: ResistorNodeProps) {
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
      {/* Zigzag resistor symbol with leads */}
      <Line
        points={[-48, 0, -28, 0, -22, -12, -12, 12, -2, -12, 8, 12, 18, -12, 24, 0, 48, 0]}
        stroke="#0f766e"
        strokeWidth={3}
        lineCap="round"
        lineJoin="round"
      />
      <Text
        x={-54}
        y={34}
        width={108}
        align="center"
        text={`${label} (${resistanceOhm.toFixed(0)} Ω)`}
        fontSize={12}
        fill="#0f172a"
      />
    </Group>
  );
}
