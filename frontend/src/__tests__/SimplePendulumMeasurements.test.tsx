import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { SimplePendulumExperiment } from '../components/experiments/SimplePendulumExperiment';

vi.mock('react-konva', () => ({
  Stage: ({ children }: { children?: ReactNode }) => (
    <div data-testid="konva-stage">{children}</div>
  ),
  Layer: ({ children }: { children?: ReactNode }) => (
    <div data-testid="konva-layer">{children}</div>
  ),
  Group: ({ children }: { children?: ReactNode }) => <div>{children}</div>,
  Rect: () => <div />,
  Line: () => <div />,
  Circle: () => <div />,
  Arc: () => <div />,
  Text: ({ text }: { text?: string }) => <span>{text}</span>,
}));

describe('SimplePendulumExperiment measurement and educational workflow', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('displays theoretical metrics, counts completed cycles, compares periods, and shows educational notes', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<SimplePendulumExperiment reducedMotion={true} />);

    const panel = screen.getByRole('region', { name: /Pendulum measurements and results/i });
    expect(panel).toHaveTextContent('2.006 s');
    expect(panel).toHaveTextContent('0.498 Hz');
    expect(panel).toHaveTextContent('3.132 rad/s');
    expect(panel).toHaveTextContent('Pending');

    await user.click(screen.getByRole('button', { name: /^Start$/i }));

    // Advance 2.25s in reduced-motion steps (> 1 full period of 2.006s)
    await act(async () => {
      vi.advanceTimersByTime(2250);
    });

    expect(panel).toHaveTextContent('0.00% diff');
    expect(
      screen.getByRole('region', { name: /Pendulum physics explanations and assumptions/i })
    ).toHaveTextContent(/Effect of Pendulum Length/i);
  });
});
