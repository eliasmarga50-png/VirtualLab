import { Arrow, Circle, Layer, Line, Rect, Stage, Text } from 'react-konva';
import { formatExtensionM, formatForceN, type HookesLawResult } from '../../physics/hooke';
import { computeSpringCanvasGeometry, type SpringCanvasDimensions } from './springCoordinates';

export interface SpringCanvasProps {
  result: HookesLawResult;
  dimensions: SpringCanvasDimensions;
  isLoaded?: boolean;
}

export function SpringCanvas({ result, dimensions, isLoaded = true }: SpringCanvasProps) {
  const geom = computeSpringCanvasGeometry(result, dimensions);
  const { anchorX, anchorY, naturalBottomY, loadedBottomY, massTopY, massWidth, massHeight } = geom;
  const loadedActive = isLoaded && result.appliedForceN > 0;

  return (
    <div
      className="hooke-canvas-stage"
      role="img"
      aria-label={`Vertical spring extended by ${formatExtensionM(result.extensionM)}`}
    >
      <Stage width={dimensions.width} height={dimensions.height}>
        <Layer>
          <Rect x={0} y={0} width={dimensions.width} height={dimensions.height} fill="#f8fafc" />

          {/* Fixed overhead mounting support */}
          <Rect
            x={anchorX - 90}
            y={anchorY - 22}
            width={180}
            height={14}
            cornerRadius={4}
            fill="#334155"
          />
          <Circle
            x={anchorX}
            y={anchorY}
            radius={5}
            fill="#1d4ed8"
            stroke="#0f172a"
            strokeWidth={1.5}
          />
          <Text
            x={anchorX - 90}
            y={anchorY - 40}
            width={180}
            align="center"
            text="Fixed Spring Support"
            fontSize={12}
            fill="#475569"
          />

          {/* Unloaded natural spring position marker */}
          <Line
            points={[anchorX - 110, naturalBottomY, anchorX + 110, naturalBottomY]}
            stroke="#64748b"
            strokeWidth={1.5}
            dash={[5, 5]}
          />
          <Text
            x={anchorX - 150}
            y={naturalBottomY - 16}
            width={120}
            align="left"
            text={`Natural L₀ = ${formatExtensionM(result.naturalLengthM)}`}
            fontSize={11}
            fill="#475569"
          />

          {/* Loaded equilibrium position marker */}
          <Line
            points={[anchorX - 110, loadedBottomY, anchorX + 110, loadedBottomY]}
            stroke="#0f766e"
            strokeWidth={1.5}
            dash={[4, 4]}
          />
          <Text
            x={anchorX - 150}
            y={loadedBottomY + 4}
            width={120}
            align="left"
            text={`Loaded L = ${formatExtensionM(result.equilibriumPositionM)}`}
            fontSize={11}
            fill="#0f766e"
          />
          <Text
            x={anchorX + 52}
            y={(naturalBottomY + loadedBottomY) / 2 - 7}
            text={`x = ${formatExtensionM(result.extensionM)}`}
            fontSize={11}
            fontStyle="bold"
            fill="#0f172a"
          />

          {/* Vertical spring coil */}
          <Line
            points={geom.coilPoints}
            stroke="#0f766e"
            strokeWidth={2.5}
            lineCap="round"
            lineJoin="round"
          />

          {/* Hook connecting spring end to attached mass */}
          <Line
            points={[anchorX, loadedBottomY, anchorX, massTopY]}
            stroke="#1e293b"
            strokeWidth={2.5}
          />
          <Circle x={anchorX} y={loadedBottomY} radius={4} fill="#1e293b" />

          {/* Attached mass block */}
          <Rect
            x={anchorX - massWidth / 2}
            y={massTopY}
            width={massWidth}
            height={massHeight}
            cornerRadius={6}
            fill={loadedActive ? '#1d4ed8' : '#94a3b8'}
            stroke="#0f172a"
            strokeWidth={2}
          />
          <Text
            x={anchorX - massWidth / 2}
            y={massTopY + massHeight / 2 - 7}
            width={massWidth}
            align="center"
            text={loadedActive ? 'Loaded' : 'Unloaded'}
            fontSize={11}
            fontStyle="bold"
            fill="#ffffff"
          />

          {/* Downward applied force vector */}
          {result.appliedForceN > 0 && (
            <>
              <Arrow
                points={[
                  anchorX + massWidth / 2 + 18,
                  massTopY + 4,
                  anchorX + massWidth / 2 + 18,
                  massTopY + 44,
                ]}
                stroke="#dc2626"
                fill="#dc2626"
                strokeWidth={2.5}
                pointerLength={8}
                pointerWidth={8}
              />
              <Text
                x={anchorX + massWidth / 2 + 28}
                y={massTopY + 14}
                text={`F = ${formatForceN(result.appliedForceN)}`}
                fontSize={11}
                fontStyle="bold"
                fill="#dc2626"
              />

              {/* Upward spring restoring force vector */}
              <Arrow
                points={[
                  anchorX - massWidth / 2 - 18,
                  massTopY + 40,
                  anchorX - massWidth / 2 - 18,
                  massTopY,
                ]}
                stroke="#15803d"
                fill="#15803d"
                strokeWidth={2.5}
                pointerLength={8}
                pointerWidth={8}
              />
              <Text
                x={anchorX - massWidth / 2 - 115}
                y={massTopY + 14}
                width={90}
                align="right"
                text={`F_r = ${formatForceN(result.restoringForceN)}`}
                fontSize={11}
                fontStyle="bold"
                fill="#15803d"
              />
            </>
          )}
        </Layer>
      </Stage>
    </div>
  );
}
