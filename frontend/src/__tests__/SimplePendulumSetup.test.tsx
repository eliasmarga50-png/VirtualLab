import { fireEvent, render, screen } from '@testing-library/react';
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

describe('SimplePendulumExperiment setup and visualization', () => {
  it('renders pivot, string, bob, equilibrium, and updates when length changes', () => {
    render(<SimplePendulumExperiment reducedMotion={false} />);

    expect(screen.getByText('Suspension Support')).toBeInTheDocument();
    expect(screen.getByText('Pivot')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByText('Equilibrium (0°)')).toBeInTheDocument();
    expect(screen.getByText('String L = 1.00 m')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Pendulum Length \(m\)/i), { target: { value: '4' } });
    expect(screen.getByText('String L = 4.00 m')).toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: /Pendulum measurements and results/i })
    ).toHaveTextContent('4.012 s');
  });
});
