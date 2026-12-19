import { useCallback, useEffect, useRef, useState } from 'react';
import type { SpringLoadingStatus } from '../components/hooke/SpringSimulationControls';

export interface UseSpringLoadingTransitionResult {
  status: SpringLoadingStatus;
  loadProgress: number;
  applyLoad: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  repeat: () => void;
}

const TRANSITION_DURATION_MS = 450;

export function useSpringLoadingTransition(
  reducedMotion = false
): UseSpringLoadingTransitionResult {
  const [status, setStatus] = useState<SpringLoadingStatus>('loaded');
  const [loadProgress, setLoadProgress] = useState(1);
  const frameIdRef = useRef<number | null>(null);

  const stopLoop = useCallback(() => {
    if (frameIdRef.current !== null) {
      cancelAnimationFrame(frameIdRef.current);
      frameIdRef.current = null;
    }
  }, []);

  const applyLoad = useCallback(() => {
    stopLoop();
    if (reducedMotion) {
      setLoadProgress(1);
      setStatus('loaded');
      return;
    }
    setLoadProgress(0);
    setStatus('loading');
  }, [reducedMotion, stopLoop]);

  const pause = useCallback(() => {
    stopLoop();
    setStatus('paused');
  }, [stopLoop]);

  const resume = useCallback(() => {
    if (reducedMotion) {
      setLoadProgress(1);
      setStatus('loaded');
      return;
    }
    setStatus('loading');
  }, [reducedMotion]);

  const reset = useCallback(() => {
    stopLoop();
    setLoadProgress(0);
    setStatus('unloaded');
  }, [stopLoop]);

  const repeat = useCallback(() => {
    stopLoop();
    if (reducedMotion) {
      setLoadProgress(1);
      setStatus('loaded');
      return;
    }
    setLoadProgress(0);
    setStatus('loading');
  }, [reducedMotion, stopLoop]);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }
    const onVisibilityChange = () => {
      if (document.hidden && status === 'loading') {
        stopLoop();
        setStatus('paused');
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [status, stopLoop]);

  useEffect(() => {
    if (status !== 'loading') {
      stopLoop();
      return;
    }

    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dtMs = Math.min(80, Math.max(0, now - lastTimestamp));
      lastTimestamp = now;

      setLoadProgress((prev) => {
        const next = Math.min(1, prev + dtMs / TRANSITION_DURATION_MS);
        if (next >= 1) {
          setStatus('loaded');
        }
        return next;
      });

      frameIdRef.current = requestAnimationFrame(tick);
    };

    stopLoop();
    frameIdRef.current = requestAnimationFrame(tick);
    return stopLoop;
  }, [status, stopLoop]);

  return { status, loadProgress, applyLoad, pause, resume, reset, repeat };
}
