import { fireEvent, render, screen } from '@testing-library/react';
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

describe('Experiment controls integration', () => {
  it('updates simulation in real time when voltage, resistance, power, preset, and reset change', async () => {
    const user = userEvent.setup();
    render(<OhmsLawCircuitBench />);

    // Default: 6 V / 100 Ω = 0.060 A
    expect(screen.getByText(/Ammeter: 0.060 A/i)).toBeInTheDocument();

    // Select High Current preset: 12 V / 20 Ω = 0.600 A
    await user.selectOptions(
      screen.getByLabelText(/Predefined Lab Configurations/i),
      'high-current'
    );
    expect(screen.getByText(/Ammeter: 0.600 A/i)).toBeInTheDocument();

    // Turn power off -> 0.000 A
    await user.click(screen.getByRole('button', { name: /Power Supply: ON/i }));
    expect(screen.getByText(/Ammeter: 0.000 A/i)).toBeInTheDocument();

    // Reset restores 6 V / 100 Ω -> 0.060 A
    await user.click(screen.getByRole('button', { name: /Reset Experiment/i }));
    expect(screen.getByText(/Ammeter: 0.060 A/i)).toBeInTheDocument();
  });

  it('displays boundary validation error when out-of-range voltage is entered', () => {
    render(<OhmsLawCircuitBench />);

    const voltageInput = screen.getByLabelText(/Battery Voltage exact value/i);
    fireEvent.change(voltageInput, { target: { value: '30' } });

    expect(screen.getByRole('alert')).toHaveTextContent(/must be between 0 V and 24 V/i);
  });
});
