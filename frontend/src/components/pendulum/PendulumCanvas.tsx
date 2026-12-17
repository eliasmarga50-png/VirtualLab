import { Arc, Circle, Group, Layer, Line, Rect, Stage, Text } from 'react-konva';
import {
  degreesToRadians,
  formatAngleDeg,
  formatLengthM,
  PENDULUM_BOUNDS,
} from '../../physics/pendulum';
import { computePendulumCanvasGeometry, type CanvasDimensions } from './pendulumCoordinates';

export interface PendulumCanvasProps {
  lengthM: number;
  angleRad: number;
  initialAngleDeg: number;
  dimensions: CanvasDimensions;
}

const REFERENCE_ANGLES_DEG = [-30, -15, 0, 15, 30] as const;

export function PendulumCanvas({
  lengthM,
  angleRad,
  initialAngleDeg,
  dimensions,
}: PendulumCanvasProps) {
  const safeLengthM = Math.min(
    PENDULUM_BOUNDS.lengthMaxM,
    Math.max(PENDULUM_BOUNDS.lengthMinM, Number.isFinite(lengthM) ? lengthM : 1.0)
  );
  const safeInitialDeg = Math.min(
    PENDULUM_BOUNDS.angleMaxDeg,
    Math.max(PENDULUM_BOUNDS.angleMinDeg, Number.isFinite(initialAngleDeg) ? initialAngleDeg : 15)
  );
  const safeAngleRad = Number.isFinite(angleRad) ? angleRad : 0;

  const geometry = computePendulumCanvasGeometry(
    safeLengthM,
    safeAngleRad,
    safeInitialDeg,
    dimensions
  );
  const { pivot, bob, equilibriumEnd, positiveLimit, negativeLimit } = geometry;
  const arcRadius = Math.min(72, geometry.visualLengthPx * 0.55);
  const absInitDeg = Math.abs(safeInitialDeg);

  return (
    <div
      className="pendulum-canvas-stage"
      role="img"
      aria-label={`Simple pendulum setup with length ${formatLengthM(lengthM)} and initial angle ${formatAngleDeg(initialAngleDeg)}`}
    >
      <Stage width={dimensions.width} height={dimensions.height}>
        <Layer>
          <Rect x={0} y={0} width={dimensions.width} height={dimensions.height} fill="#f8fafc" />

          {/* Overhead suspension support beam */}
          <Rect
            x={pivot.x - 90}
            y={pivot.y - 22}
            width={180}
            height={14}
            cornerRadius={4}
            fill="#334155"
          />
          <Text
            x={pivot.x - 90}
            y={pivot.y - 40}
            width={180}
            align="center"
            text="Suspension Support"
            fontSize={12}
            fill="#475569"
          />

          {/* Vertical equilibrium reference line */}
          <Line
            points={[pivot.x, pivot.y, equilibriumEnd.x, equilibriumEnd.y + 18]}
            stroke="#94a3b8"
            strokeWidth={1.5}
            dash={[6, 6]}
          />
          <Text
            x={pivot.x - 56}
            y={equilibriumEnd.y + 22}
            width={112}
            align="center"
            text="Equilibrium (0°)"
            fontSize={11}
            fill="#475569"
          />

          {/* Angular reference arc and tick marks around pivot */}
          <Arc
            x={pivot.x}
            y={pivot.y}
            innerRadius={arcRadius}
            outerRadius={arcRadius}
            angle={120}
            rotation={30}
            stroke="#cbd5e1"
            strokeWidth={1.5}
          />
          {REFERENCE_ANGLES_DEG.map((deg) => {
            const rad = degreesToRadians(deg);
            const innerR = arcRadius - 5;
            const outerR = arcRadius + 5;
            return (
              <Line
                key={deg}
                points={[
                  pivot.x + innerR * Math.sin(rad),
                  pivot.y + innerR * Math.cos(rad),
                  pivot.x + outerR * Math.sin(rad),
                  pivot.y + outerR * Math.cos(rad),
                ]}
                stroke="#64748b"
                strokeWidth={deg === 0 ? 2 : 1.2}
              />
            );
          })}

          {/* Initial displacement angle sector */}
          {absInitDeg > 0 && (
            <Arc
              x={pivot.x}
              y={pivot.y}
              innerRadius={0}
              outerRadius={arcRadius * 0.72}
              angle={absInitDeg}
              rotation={initialAngleDeg >= 0 ? 90 - absInitDeg : 90}
              fill="rgba(29, 78, 216, 0.14)"
              stroke="#1d4ed8"
              strokeWidth={1.2}
            />
          )}

          {/* Maximum displacement limit markers */}
          {absInitDeg > 0 && (
            <Group>
              <Line
                points={[pivot.x, pivot.y, positiveLimit.x, positiveLimit.y]}
                stroke="#cbd5e1"
                strokeWidth={1}
                dash={[4, 4]}
              />
              <Line
                points={[pivot.x, pivot.y, negativeLimit.x, negativeLimit.y]}
                stroke="#cbd5e1"
                strokeWidth={1}
                dash={[4, 4]}
              />
              <Circle
                x={positiveLimit.x}
                y={positiveLimit.y}
                radius={5}
                stroke="#0f766e"
                strokeWidth={1.5}
              />
              <Circle
                x={negativeLimit.x}
                y={negativeLimit.y}
                radius={5}
                stroke="#0f766e"
                strokeWidth={1.5}
              />
            </Group>
          )}

          {/* Pendulum string */}
          <Line
            points={[pivot.x, pivot.y, bob.x, bob.y]}
            stroke="#1e293b"
            strokeWidth={2.5}
            lineCap="round"
          />
          <Text
            x={(pivot.x + bob.x) / 2 + 10}
            y={(pivot.y + bob.y) / 2 - 8}
            text={`String L = ${formatLengthM(lengthM)}`}
            fontSize={12}
            fill="#0f172a"
          />

          {/* Fixed suspension pivot */}
          <Circle
            x={pivot.x}
            y={pivot.y}
            radius={6}
            fill="#1d4ed8"
            stroke="#0f172a"
            strokeWidth={1.5}
          />
          <Text x={pivot.x + 12} y={pivot.y - 6} text="Pivot" fontSize={11} fill="#1d4ed8" />

          {/* Pendulum bob */}
          <Circle x={bob.x} y={bob.y} radius={18} fill="#0f766e" stroke="#0f172a" strokeWidth={2} />
          <Text
            x={bob.x - 24}
            y={bob.y + 22}
            width={48}
            align="center"
            text="Bob"
            fontSize={12}
            fontStyle="bold"
            fill="#0f172a"
          />
        </Layer>
      </Stage>
    </div>
  );
}
