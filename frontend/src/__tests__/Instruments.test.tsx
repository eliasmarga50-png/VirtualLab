import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { OhmsLawCircuitBench } from '../components/circuit/OhmsLawCircuitBench';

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
  Text: ({ text }: { text?: string }) => <span>{text}</span>,
}));

describe('Instruments and visualization', () => {
  it('synchronizes live digital instruments and educational feedback with circuit state', async () => {
    const user = userEvent.setup();
    render(<OhmsLawCircuitBench />);

    const instruments = screen.getByRole('region', { name: /Live measurement instruments/i });
    expect(instruments).toHaveTextContent('6.00 V');
    expect(instruments).toHaveTextContent('0.060 A');
    expect(instruments).toHaveTextContent('100.0 Ω');

    expect(
      screen.getByRole('complementary', { name: /Physics explanation and ideal assumptions/i })
    ).toHaveTextContent(/directly proportional to voltage/i);

    await user.click(screen.getByRole('button', { name: /Circuit Switch/i }));

    expect(instruments).toHaveTextContent('0.00 V');
    expect(instruments).toHaveTextContent('0.000 A');
    expect(instruments).toHaveTextContent(/Source EMF: 6.00 V/i);
  });
});
