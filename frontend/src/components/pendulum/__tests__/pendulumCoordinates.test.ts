import { describe, expect, it } from 'vitest';
import { degreesToRadians, PENDULUM_BOUNDS } from '../../../physics/pendulum';
import {
  computePendulumCanvasGeometry,
  getResponsivePendulumCanvasSize,
} from '../pendulumCoordinates';

describe('pendulumCoordinates', () => {
  it('keeps bob coordinates inside canvas bounds even at maximum length and angle', () => {
    const dims = { width: 680, height: 420 };
    const geom = computePendulumCanvasGeometry(
      PENDULUM_BOUNDS.lengthMaxM,
      degreesToRadians(PENDULUM_BOUNDS.angleMaxDeg),
      PENDULUM_BOUNDS.angleMaxDeg,
      dims
    );

    expect(geom.bob.x).toBeGreaterThan(0);
    expect(geom.bob.x).toBeLessThan(dims.width);
    expect(geom.bob.y).toBeGreaterThan(geom.pivot.y);
    expect(geom.bob.y).toBeLessThan(dims.height);
  });

  it('places equilibrium directly below pivot and symmetric displacement limits', () => {
    const dims = { width: 680, height: 420 };
    const geom = computePendulumCanvasGeometry(1.0, 0, 15, dims);

    expect(geom.bob.x).toBeCloseTo(geom.pivot.x, 6);
    expect(geom.equilibriumEnd.x).toBeCloseTo(geom.pivot.x, 6);
    expect(geom.positiveLimit.x - geom.pivot.x).toBeCloseTo(geom.pivot.x - geom.negativeLimit.x, 6);
  });

  it('returns responsive dimensions for mobile, tablet, and desktop widths', () => {
    expect(getResponsivePendulumCanvasSize(375).width).toBe(320);
    expect(getResponsivePendulumCanvasSize(768).width).toBe(520);
    expect(getResponsivePendulumCanvasSize(1280).width).toBe(680);
  });
});
