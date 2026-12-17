import { useCallback, useEffect, useState } from 'react';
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

export function usePendulumSimulation(): UsePendulumSimulationResult {
  const [status, setStatus] = useState<PendulumSimulationStatus>('idle');
  const [timeS, setTimeS] = useState(0);

  const start = useCallback(() => {
    setTimeS(0);
    setStatus('running');
  }, []);

  const pause = useCallback(() => {
    setStatus('paused');
  }, []);

  const resume = useCallback(() => {
    setStatus('running');
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setTimeS(0);
  }, []);

  const repeat = useCallback(() => {
    setTimeS(0);
    setStatus('running');
  }, []);

  useEffect(() => {
    if (status !== 'running') {
      return;
    }

    let frameId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dtS = Math.min(0.1, Math.max(0, (now - lastTimestamp) / 1000));
      lastTimestamp = now;
      setTimeS((prev) => prev + dtS);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [status]);

  return { status, timeS, start, pause, resume, reset, repeat };
}
