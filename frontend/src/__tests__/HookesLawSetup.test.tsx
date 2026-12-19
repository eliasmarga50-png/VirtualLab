import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { HookesLawExperiment } from '../components/experiments/HookesLawExperiment';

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
  Arrow: () => <div />,
  Text: ({ text }: { text?: string }) => <span>{text}</span>,
}));

describe('HookesLawExperiment setup and visualization', () => {
  it('renders fixed support, natural & loaded markers, force vectors, and updates extension on load change', () => {
    render(<HookesLawExperiment reducedMotion={true} />);

    expect(screen.getByText('Fixed Spring Support')).toBeInTheDocument();
    expect(screen.getByText('Natural L₀ = 0.300 m')).toBeInTheDocument();
    expect(screen.getByText('Loaded L = 0.500 m')).toBeInTheDocument();
    expect(screen.getByText('F = 10.00 N')).toBeInTheDocument();
    expect(screen.getByText('F_r = -10.00 N')).toBeInTheDocument();

    // Change Applied Force to 20 N at k = 50 N/m -> x = 0.400 m (40.0 cm)
    fireEvent.change(screen.getByLabelText(/Applied Force F \(N\)/i), { target: { value: '20' } });
    expect(screen.getByText('Loaded L = 0.700 m')).toBeInTheDocument();
    expect(screen.getByLabelText(/Live spring measurements/i)).toHaveTextContent('0.400 m');
  });
});
