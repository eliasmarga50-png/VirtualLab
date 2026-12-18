import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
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

describe('SimplePendulumExperiment interactive simulation controls', () => {
  it('supports Start, Pause, Resume, Repeat, Reset, and synchronized slider/numeric inputs', async () => {
    const user = userEvent.setup();
    render(<SimplePendulumExperiment reducedMotion={false} />);

    // Synchronized length slider and numeric input
    const lengthNumber = screen.getByLabelText(/Pendulum Length exact value/i);
    fireEvent.change(lengthNumber, { target: { value: '2.5' } });
    expect(screen.getByLabelText(/Pendulum Length \(m\)/i)).toHaveValue('2.5');

    // Start -> Pause -> Resume -> Repeat -> Reset
    await user.click(screen.getByRole('button', { name: /^Start$/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/State: RUNNING/i);

    await user.click(screen.getByRole('button', { name: /^Pause$/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/State: PAUSED/i);

    await user.click(screen.getByRole('button', { name: /^Resume$/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/State: RUNNING/i);

    await user.click(screen.getByRole('button', { name: /^Repeat$/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/State: RUNNING/i);

    await user.click(screen.getByRole('button', { name: /^Reset$/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/State: IDLE/i);
    expect(screen.getByLabelText(/Pendulum Length \(m\)/i)).toHaveValue('1');
  });

  it('displays validation feedback and blocks Start on out-of-range parameters', () => {
    render(<SimplePendulumExperiment reducedMotion={false} />);

    const lengthNumber = screen.getByLabelText(/Pendulum Length exact value/i);
    fireEvent.change(lengthNumber, { target: { value: '9' } });

    expect(screen.getByRole('alert')).toHaveTextContent(/must be between 0.1 m and 5 m/i);
    expect(screen.getByRole('button', { name: /^Start$/i })).toBeDisabled();
  });
});
