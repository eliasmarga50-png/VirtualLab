import { useEffect, useState } from 'react';
import { Circle, Group } from 'react-konva';
import type { Point2D } from '../../types/circuit';

export interface CurrentFlowLayerProps {
  currentA: number;
  energized: boolean;
  reducedMotion?: boolean;
}

const SERIES_LOOP_WAYPOINTS: readonly Point2D[] = [
  { x: 188, y: 110 }, // Battery +
  { x: 608, y: 110 }, // Through switch & ammeter
  { x: 608, y: 245 }, // Down to resistor level
  { x: 92, y: 245 }, // Across resistor to battery- x
  { x: 92, y: 110 }, // Up to battery -
];

function interpolateLoop(progress: number): Point2D {
  const segments = SERIES_LOOP_WAYPOINTS.length - 1;
  const wrapped = ((progress % 1) + 1) % 1;
  const scaled = wrapped * segments;
  const idx = Math.floor(scaled);
  const t = scaled - idx;
  const start = SERIES_LOOP_WAYPOINTS[idx] ?? SERIES_LOOP_WAYPOINTS[0]!;
  const end = SERIES_LOOP_WAYPOINTS[idx + 1] ?? SERIES_LOOP_WAYPOINTS[0]!;
  return {
    x: start.x + (end.x - start.x) * t,
    y: start.y + (end.y - start.y) * t,
  };
}

const CARRIER_OFFSETS = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875] as const;

export function CurrentFlowLayer({
  currentA,
  energized,
  reducedMotion = false,
}: CurrentFlowLayerProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!energized || currentA <= 0 || reducedMotion) {
      return;
    }

    let frameId = 0;
    let lastTime = performance.now();
    // Speed scales gently with current (capped for visual readability)
    const cyclesPerSecond = Math.min(0.45, 0.08 + currentA * 0.25);

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setPhase((prev) => (prev + dt * cyclesPerSecond) % 1);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [currentA, energized, reducedMotion]);

  if (!energized || currentA <= 0) {
    return null;
  }

  return (
    <Group listening={false}>
      {CARRIER_OFFSETS.map((offset) => {
        const pt = interpolateLoop(phase + offset);
        return <Circle key={offset} x={pt.x} y={pt.y} radius={4} fill="#f59e0b" opacity={0.9} />;
      })}
    </Group>
  );
}
