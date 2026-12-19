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

export function getResponsiveSpringCanvasSize(viewportWidth: number): SpringCanvasDimensions {
  if (viewportWidth <= 480) {
    return { width: 320, height: 340 };
  }
  if (viewportWidth <= 900) {
    return { width: 520, height: 390 };
  }
  return { width: 680, height: 430 };
}
