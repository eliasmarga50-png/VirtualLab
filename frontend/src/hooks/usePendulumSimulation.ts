import { useCallback, useEffect, useRef, useState } from 'react';
import type { PendulumSimulationStatus } from '../components/pendulum/PendulumSimulationControls';

export interface UsePendulumSimulationResult {
  status: PendulumSimulationStatus;
  timeS: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  repeat: () => void;
}

export function usePendulumSimulation(reducedMotion = false): UsePendulumSimulationResult {
  const [status, setStatus] = useState<PendulumSimulationStatus>('idle');
  const [timeS, setTimeS] = useState(0);
  const frameIdRef = useRef<number | null>(null);

  const stopLoop = useCallback(() => {
    if (frameIdRef.current !== null) {
      cancelAnimationFrame(frameIdRef.current);
      frameIdRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    stopLoop();
    setTimeS(0);
    setStatus('running');
  }, [stopLoop]);

  const pause = useCallback(() => {
    stopLoop();
    setStatus('paused');
  }, [stopLoop]);

  const resume = useCallback(() => {
    setStatus('running');
  }, []);

  const reset = useCallback(() => {
    stopLoop();
    setStatus('idle');
    setTimeS(0);
  }, [stopLoop]);

  const repeat = useCallback(() => {
    stopLoop();
    setTimeS(0);
    setStatus('running');
  }, [stopLoop]);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    const onVisibilityChange = () => {
      if (document.hidden && status === 'running') {
        stopLoop();
        setStatus('paused');
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [status, stopLoop]);

  useEffect(() => {
    if (status !== 'running') {
      stopLoop();
      return;
    }

    if (reducedMotion) {
      const intervalId = window.setInterval(() => {
        setTimeS((prev) => prev + 0.25);
      }, 250);
      return () => window.clearInterval(intervalId);
    }

    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dtS = Math.min(0.1, Math.max(0, (now - lastTimestamp) / 1000));
      lastTimestamp = now;
      setTimeS((prev) => prev + dtS);
      frameIdRef.current = requestAnimationFrame(tick);
    };

    stopLoop();
    frameIdRef.current = requestAnimationFrame(tick);
    return stopLoop;
  }, [status, reducedMotion, stopLoop]);

  return { status, timeS, start, pause, resume, reset, repeat };
}
