import { Circle, Layer, Line, Rect, Stage, Text } from 'react-konva';
import { formatExtensionM, type HookesLawResult } from '../../physics/hooke';
import { buildSpringCoilPoints, type SpringCanvasDimensions } from './springCoordinates';

export interface SpringCanvasProps {
  result: HookesLawResult;
  dimensions: SpringCanvasDimensions;
}

export function SpringCanvas({ result, dimensions }: SpringCanvasProps) {
  const anchorX = dimensions.width / 2;
  const anchorY = 48;
  const naturalBottomY = anchorY + 90;
  const loadedBottomY = anchorY + 140;

  return (
    <div className="hooke-canvas-stage" role="img" aria-label="Hooke's Law vertical spring setup">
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
          <Circle x={anchorX} y={anchorY} radius={5} fill="#1d4ed8" stroke="#0f172a" strokeWidth={1.5} />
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
            width={110}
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
            points={buildSpringCoilPoints(anchorX, anchorY, loadedBottomY)}
            stroke="#0f766e"
            strokeWidth={2.5}
            lineCap="round"
            lineJoin="round"
          />

          {/* Hook connecting spring end to attached mass */}
          <Line points={[anchorX, anchorY + 140, anchorX, anchorY + 152]} stroke="#1e293b" strokeWidth={2.5} />
          <Circle x={anchorX} y={anchorY + 140} radius={4} fill="#1e293b" />

          {/* Attached mass block */}
          <Rect
            x={anchorX - 28}
            y={anchorY + 152}
            width={56}
            height={42}
            cornerRadius={6}
            fill="#1d4ed8"
            stroke="#0f172a"
            strokeWidth={2}
          />
          <Text
            x={anchorX - 28}
            y={anchorY + 166}
            width={56}
            align="center"
            text="Load"
            fontSize={12}
            fontStyle="bold"
            fill="#ffffff"
          />
        </Layer>
      </Stage>
    </div>
  );
}
