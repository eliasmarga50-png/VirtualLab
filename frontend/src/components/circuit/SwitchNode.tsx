import { Circle, Group, Line, Rect, Text } from 'react-konva';

export interface SwitchNodeProps {
  x: number;
  y: number;
  closed: boolean;
  onToggle?: () => void;
  label?: string;
}

export function SwitchNode({ x, y, closed, onToggle, label = 'Switch' }: SwitchNodeProps) {
  return (
    <Group x={x} y={y} onClick={onToggle} onTap={onToggle}>
      <Rect
        x={-48}
        y={-28}
        width={96}
        height={56}
        cornerRadius={8}
        fill="#ffffff"
        stroke={closed ? '#15803d' : '#b45309'}
        strokeWidth={1.5}
      />
      <Line points={[-48, 0, -18, 0]} stroke="#1e293b" strokeWidth={3} />
      <Line points={[18, 0, 48, 0]} stroke="#1e293b" strokeWidth={3} />

      <Circle x={-18} y={0} radius={4} fill="#1e293b" />
      <Circle x={18} y={0} radius={4} fill="#1e293b" />

      {/* Switch blade */}
      <Line
        points={closed ? [-18, 0, 18, 0] : [-18, 0, 14, -18]}
        stroke={closed ? '#15803d' : '#b45309'}
        strokeWidth={3.5}
        lineCap="round"
      />

      <Text
        x={-54}
        y={34}
        width={108}
        align="center"
        text={`${label} (${closed ? 'Closed' : 'Open'})`}
        fontSize={12}
        fill={closed ? '#15803d' : '#b45309'}
      />
    </Group>
  );
}
