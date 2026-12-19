import { describe, expect, it } from 'vitest';
import { evaluateSpringEquilibrium, SPRING_STANDARD_GRAVITY_MS2 } from '../../../physics/hooke';
import { computeSpringCanvasGeometry, getResponsiveSpringCanvasSize } from '../springCoordinates';

describe('springCoordinates', () => {
  it('increases loaded spring length when extension increases and constrains mass inside canvas bounds', () => {
    const dims = { width: 680, height: 430 };
    const unloaded = evaluateSpringEquilibrium({
      stiffnessNm: 50,
      appliedForceN: 0,
      massKg: 0,
      gravityMs2: SPRING_STANDARD_GRAVITY_MS2,
      loadingMode: 'force',
    });
    const loaded = evaluateSpringEquilibrium({
      stiffnessNm: 50,
      appliedForceN: 10,
      massKg: 0,
      gravityMs2: SPRING_STANDARD_GRAVITY_MS2,
      loadingMode: 'force',
    });
    const extreme = evaluateSpringEquilibrium({
      stiffnessNm: 5,
      appliedForceN: 50,
      massKg: 0,
      gravityMs2: SPRING_STANDARD_GRAVITY_MS2,
      loadingMode: 'force',
    });

    const g0 = computeSpringCanvasGeometry(unloaded, dims);
    const g1 = computeSpringCanvasGeometry(loaded, dims);
    const gExtreme = computeSpringCanvasGeometry(extreme, dims);

    expect(g0.loadedBottomY).toBeCloseTo(g0.naturalBottomY, 6);
    expect(g1.loadedBottomY).toBeGreaterThan(g0.loadedBottomY);
    expect(g1.massTopY).toBeGreaterThan(g1.loadedBottomY);
    expect(gExtreme.massTopY + gExtreme.massHeight).toBeLessThan(dims.height);
  });

  it('returns responsive dimensions for mobile, tablet, and desktop widths', () => {
    expect(getResponsiveSpringCanvasSize(375).width).toBe(320);
    expect(getResponsiveSpringCanvasSize(768).width).toBe(520);
    expect(getResponsiveSpringCanvasSize(1280).width).toBe(680);
  });
});
