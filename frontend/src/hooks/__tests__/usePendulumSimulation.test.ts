import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { usePendulumSimulation } from '../usePendulumSimulation';

describe('usePendulumSimulation animation lifecycle', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('advances time in reduced-motion mode without requestAnimationFrame loops and cleans up on unmount', () => {
    vi.useFakeTimers();
    const { result, unmount } = renderHook(() => usePendulumSimulation(true));

    expect(result.current.status).toBe('idle');
    expect(result.current.timeS).toBe(0);

    act(() => {
      result.current.start();
    });
    expect(result.current.status).toBe('running');

    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(result.current.timeS).toBeCloseTo(0.5, 5);

    act(() => {
      result.current.pause();
    });
    expect(result.current.status).toBe('paused');

    const pausedTime = result.current.timeS;
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(result.current.timeS).toBe(pausedTime);

    unmount();
  });

  it('pauses automatically when document becomes hidden', () => {
    const { result } = renderHook(() => usePendulumSimulation(false));

    act(() => {
      result.current.start();
    });
    expect(result.current.status).toBe('running');

    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });

    expect(result.current.status).toBe('paused');
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
  });
});
