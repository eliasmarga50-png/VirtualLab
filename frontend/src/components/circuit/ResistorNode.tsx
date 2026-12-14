import { Group, Line, Rect, Text } from 'react-konva';
import { formatResistance } from '../../physics/formatting';

export interface ResistorNodeProps {
  x: number;
  y: number;
  resistanceOhm: number;
  currentA?: number;
  label?: string;
}

export function ResistorNode({
  x,
  y,
  resistanceOhm,
  currentA = 0,
  label = 'Resistor',
}: ResistorNodeProps) {
  const isZero = resistanceOhm === 0;
  const strokeColor = isZero ? '#b91c1c' : currentA > 0 ? '#0f766e' : '#334155';

  return (
    <Group x={x} y={y}>
      <Rect
        x={-48}
        y={-28}
        width={96}
        height={56}
        cornerRadius={8}
        fill={isZero ? '#fee2e2' : '#ffffff'}
        stroke={isZero ? '#b91c1c' : '#cbd5e1'}
        strokeWidth={1.5}
      />
      {/* Zigzag resistor symbol with leads */}
      <Line
        points={[-48, 0, -28, 0, -22, -12, -12, 12, -2, -12, 8, 12, 18, -12, 24, 0, 48, 0]}
        stroke={strokeColor}
        strokeWidth={3}
        lineCap="round"
        lineJoin="round"
      />
      <Text
        x={-48}
        y={-24}
        width={96}
        align="center"
        text={`R = ${formatResistance(resistanceOhm)}`}
        fontSize={11}
        fontStyle="bold"
        fill={isZero ? '#b91c1c' : '#0f172a'}
      />
      <Text x={-54} y={34} width={108} align="center" text={label} fontSize={12} fill="#0f172a" />
    </Group>
  );
}
