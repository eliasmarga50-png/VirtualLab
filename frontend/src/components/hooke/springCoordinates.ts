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

export function getResponsiveSpringCanvasSize(viewportWidth: number): SpringCanvasDimensions {
  if (viewportWidth <= 480) {
    return { width: 320, height: 340 };
  }
  if (viewportWidth <= 900) {
    return { width: 520, height: 390 };
  }
  return { width: 680, height: 430 };
}
