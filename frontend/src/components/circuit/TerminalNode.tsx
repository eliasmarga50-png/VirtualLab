import { Circle } from 'react-konva';

export interface TerminalNodeProps {
  x: number;
  y: number;
  selected?: boolean;
  connected?: boolean;
  onSelect?: () => void;
}

export function TerminalNode({
  x,
  y,
  selected = false,
  connected = false,
  onSelect,
}: TerminalNodeProps) {
  const fill = selected ? '#1d4ed8' : connected ? '#15803d' : '#ffffff';
  const stroke = selected ? '#1e40af' : '#334155';

  return (
    <Circle
      x={x}
      y={y}
      radius={6}
      fill={fill}
      stroke={stroke}
      strokeWidth={2}
      onClick={onSelect}
      onTap={onSelect}
    />
  );
}
