import {
  calculateHorizontalPositionM,
  calculateVerticalPositionM,
  degreesToRadians,
  PENDULUM_BOUNDS,
} from '../../physics/pendulum';

export interface CanvasDimensions {
  width: number;
  height: number;
}

export interface CanvasPoint {
  x: number;
  y: number;
}

export interface PendulumCanvasGeometry {
  pivot: CanvasPoint;
  bob: CanvasPoint;
  equilibriumEnd: CanvasPoint;
  positiveLimit: CanvasPoint;
  negativeLimit: CanvasPoint;
  pixelsPerMeter: number;
  visualLengthPx: number;
}

const PADDING_TOP_PX = 52;
const PADDING_BOTTOM_PX = 48;
const PADDING_SIDE_PX = 48;
const BOB_RADIUS_PX = 18;

/**
 * Computes a responsive canvas size based on available viewport width.
 */
export function getResponsivePendulumCanvasSize(viewportWidth: number): CanvasDimensions {
  if (viewportWidth <= 480) {
    return { width: 320, height: 300 };
  }
  if (viewportWidth <= 900) {
    return { width: 520, height: 360 };
  }
  return { width: 680, height: 420 };
}

/**
 * Maps physical pendulum coordinates (pivot at (0,0), +x right, +y downward)
 * into bounded React Konva canvas pixel coordinates.
 */
export function computePendulumCanvasGeometry(
  lengthM: number,
  angleRad: number,
  initialAngleDeg: number,
  dimensions: CanvasDimensions
): PendulumCanvasGeometry {
  const pivot: CanvasPoint = {
    x: dimensions.width / 2,
    y: PADDING_TOP_PX,
  };

  const maxVerticalSpace = dimensions.height - PADDING_TOP_PX - PADDING_BOTTOM_PX - BOB_RADIUS_PX;
  const maxHorizontalHalfSpace = dimensions.width / 2 - PADDING_SIDE_PX - BOB_RADIUS_PX;

  // Ensure even the longest pendulum at maximum angle stays within canvas bounds
  const maxAngleRad = degreesToRadians(PENDULUM_BOUNDS.angleMaxDeg);
  const maxLengthByHeight = maxVerticalSpace / PENDULUM_BOUNDS.lengthMaxM;
  const maxLengthByWidth =
    maxHorizontalHalfSpace / (PENDULUM_BOUNDS.lengthMaxM * Math.sin(maxAngleRad));

  const basePixelsPerMeter = Math.min(maxLengthByHeight, maxLengthByWidth);
  // Scale gently so short pendulums (0.1 m - 1 m) remain clearly visible while 5 m still fits
  const effectiveLengthRatio = Math.max(0.25, lengthM / PENDULUM_BOUNDS.lengthMaxM);
  const maxAllowedLengthPx = Math.min(
    maxVerticalSpace,
    maxHorizontalHalfSpace / Math.sin(maxAngleRad)
  );
  const visualLengthPx = Math.min(
    maxAllowedLengthPx,
    Math.max(56, effectiveLengthRatio * maxAllowedLengthPx)
  );
  const pixelsPerMeter = lengthM > 0 ? visualLengthPx / lengthM : basePixelsPerMeter;

  const toCanvas = (xM: number, yM: number): CanvasPoint => ({
    x: pivot.x + xM * pixelsPerMeter,
    y: pivot.y + yM * pixelsPerMeter,
  });

  const bob = toCanvas(
    calculateHorizontalPositionM(lengthM, angleRad),
    calculateVerticalPositionM(lengthM, angleRad)
  );

  const equilibriumEnd: CanvasPoint = {
    x: pivot.x,
    y: pivot.y + visualLengthPx,
  };

  const initRad = degreesToRadians(Math.abs(initialAngleDeg));
  const positiveLimit = toCanvas(
    calculateHorizontalPositionM(lengthM, initRad),
    calculateVerticalPositionM(lengthM, initRad)
  );
  const negativeLimit = toCanvas(
    calculateHorizontalPositionM(lengthM, -initRad),
    calculateVerticalPositionM(lengthM, -initRad)
  );

  return {
    pivot,
    bob,
    equilibriumEnd,
    positiveLimit,
    negativeLimit,
    pixelsPerMeter,
    visualLengthPx,
  };
}
