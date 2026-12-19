import type { HookesLawResult } from '../../physics/hooke';

export interface SpringCanvasDimensions {
  width: number;
  height: number;
}

export interface SpringCanvasGeometry {
  anchorX: number;
  anchorY: number;
  naturalBottomY: number;
  loadedBottomY: number;
  massTopY: number;
  massWidth: number;
  massHeight: number;
  coilPoints: number[];
}

export function buildSpringCoilPoints(
  anchorX: number,
  topY: number,
  bottomY: number,
  coils = 10,
  amplitudePx = 16
): number[] {
  const leadPx = 12;
  const bodyStart = topY + leadPx;
  const bodyEnd = Math.max(bodyStart + 16, bottomY - leadPx);
  const points: number[] = [anchorX, topY, anchorX, bodyStart];
  const stepY = (bodyEnd - bodyStart) / coils;

  for (let i = 0; i < coils; i++) {
    const midY = bodyStart + (i + 0.5) * stepY;
    const nextY = bodyStart + (i + 1) * stepY;
    const dir = i % 2 === 0 ? 1 : -1;
    points.push(anchorX + dir * amplitudePx, midY);
    if (i === coils - 1) {
      points.push(anchorX, bodyEnd);
    } else {
      points.push(anchorX - dir * amplitudePx * 0.35, nextY);
    }
  }

  points.push(anchorX, bottomY);
  return points;
}

const ANCHOR_TOP_PX = 48;
const MASS_WIDTH_PX = 56;
const MASS_HEIGHT_PX = 42;
const HOOK_GAP_PX = 12;
const BOTTOM_PADDING_PX = 24;

export function computeSpringCanvasGeometry(
  result: HookesLawResult,
  dimensions: SpringCanvasDimensions
): SpringCanvasGeometry {
  const anchorX = dimensions.width / 2;
  const anchorY = ANCHOR_TOP_PX;

  const maxLoadedBottomY = Math.max(
    anchorY + 60,
    dimensions.height - BOTTOM_PADDING_PX - MASS_HEIGHT_PX - HOOK_GAP_PX
  );
  const availableSpanPx = maxLoadedBottomY - anchorY;

  // Scale natural length + extension smoothly while clamping inside canvas boundaries
  const naturalHeightPx = Math.min(96, availableSpanPx * 0.35);
  const naturalBottomY = anchorY + naturalHeightPx;
  const maxExtensionPx = Math.max(0, maxLoadedBottomY - naturalBottomY);
  const rawExtensionPx = result.extensionM * 260;
  const clampedExtensionPx = Math.min(maxExtensionPx, Math.max(0, rawExtensionPx));

  const loadedBottomY = naturalBottomY + clampedExtensionPx;
  const massTopY = loadedBottomY + HOOK_GAP_PX;

  return {
    anchorX,
    anchorY,
    naturalBottomY,
    loadedBottomY,
    massTopY,
    massWidth: MASS_WIDTH_PX,
    massHeight: MASS_HEIGHT_PX,
    coilPoints: buildSpringCoilPoints(anchorX, anchorY, loadedBottomY),
  };
}

export function getResponsiveSpringCanvasSize(viewportWidth: number): SpringCanvasDimensions {
  if (viewportWidth <= 480) {
    return { width: 320, height: 340 };
  }
  if (viewportWidth <= 900) {
    return { width: 520, height: 390 };
  }
  return { width: 680, height: 430 };
}
