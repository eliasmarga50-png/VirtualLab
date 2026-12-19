import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

describe('HookesLawExperiment interactive controls and measurements', () => {
  it('synchronizes stiffness/force/mass inputs, records measurements, deletes rows, and resets', async () => {
    const user = userEvent.setup();
    render(<HookesLawExperiment reducedMotion={true} />);

    // Record default measurement (k=50, F=10 -> x=0.200 m)
    await user.click(screen.getByRole('button', { name: /Record Measurement/i }));
    expect(screen.getByText(/Force–Extension Measurements \(1\)/i)).toBeInTheDocument();

    // Switch to mass loading mode and set 2 kg -> F = 19.62 N
    await user.selectOptions(screen.getByLabelText(/Loading Mode/i), 'mass');
    fireEvent.change(screen.getByLabelText(/Attached Mass exact value/i), {
      target: { value: '2' },
    });
    expect(screen.getByLabelText(/Live spring measurements/i)).toHaveTextContent('19.62 N');

    await user.click(screen.getByRole('button', { name: /Record Measurement/i }));
    expect(screen.getByText(/Force–Extension Measurements \(2\)/i)).toBeInTheDocument();

    // Delete first measurement
    await user.click(screen.getByRole('button', { name: /Delete spring measurement 1/i }));
    expect(screen.getByText(/Force–Extension Measurements \(1\)/i)).toBeInTheDocument();

    // Reset unloads spring and blocks recording until Apply Load is clicked
    await user.click(screen.getByRole('button', { name: /^Reset$/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/State: UNLOADED/i);

    await user.click(screen.getByRole('button', { name: /Record Measurement/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Apply a load/i);

    await user.click(screen.getByRole('button', { name: /Apply Load/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/State: LOADED/i);
  });

  it('displays validation feedback and disables Apply Load on invalid stiffness', async () => {
    const user = userEvent.setup();
    render(<HookesLawExperiment reducedMotion={true} />);

    await user.click(screen.getByRole('button', { name: /^Reset$/i }));
    fireEvent.change(screen.getByLabelText(/Spring Stiffness exact value/i), {
      target: { value: '500' },
    });

    expect(screen.getByRole('alert')).toHaveTextContent(/must be between 5 N\/m and 200 N\/m/i);
    expect(screen.getByRole('button', { name: /Apply Load/i })).toBeDisabled();
  });
});
