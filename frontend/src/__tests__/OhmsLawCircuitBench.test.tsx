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

describe('OhmsLawCircuitBench', () => {
  it('renders the default Ohm’s Law circuit and toggles switch state from palette', async () => {
    const user = userEvent.setup();
    render(<OhmsLawCircuitBench />);

    expect(screen.getByRole('status')).toHaveTextContent(/Circuit closed/i);
    expect(screen.getByText(/Ammeter: 0.060 A/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Circuit Switch/i }));

    expect(screen.getByRole('status')).toHaveTextContent(/Switch is open/i);
    expect(screen.getByText(/Ammeter: 0.000 A/i)).toBeInTheDocument();
  });
});
