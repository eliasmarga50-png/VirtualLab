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

describe('Data collection and graphing workflow', () => {
  it('records, edits, deletes measurements and updates V-I slope analysis', async () => {
    const user = userEvent.setup();
    render(<OhmsLawCircuitBench />);

    // Record default 6 V, 0.060 A
    await user.click(screen.getByRole('button', { name: /Record Measurement/i }));
    expect(screen.getByText(/Experimental Data & V–I Graph \(1\)/i)).toBeInTheDocument();

    // Switch to High Current preset (12 V, 20 Ω -> 0.600 A) and record second point
    await user.selectOptions(
      screen.getByLabelText(/Predefined Lab Configurations/i),
      'high-current'
    );
    await user.click(screen.getByRole('button', { name: /Record Measurement/i }));
    expect(screen.getByText(/Experimental Data & V–I Graph \(2\)/i)).toBeInTheDocument();

    // Slope summary should appear with 2 distinct points
    expect(screen.getByLabelText(/Graph slope interpretation/i)).toHaveTextContent(
      /Graph Slope \(R = ΔV \/ ΔI\):/i
    );

    // Edit note on row 1 and delete row 2
    const noteInput = screen.getByLabelText(/Note for measurement 1/i);
    await user.type(noteInput, 'Baseline');
    expect(noteInput).toHaveValue('Baseline');

    await user.click(screen.getByRole('button', { name: /Delete measurement 2/i }));
    expect(screen.getByText(/Experimental Data & V–I Graph \(1\)/i)).toBeInTheDocument();
  });

  it('prevents recording when circuit is open', async () => {
    const user = userEvent.setup();
    render(<OhmsLawCircuitBench />);

    await user.click(screen.getByRole('button', { name: /Circuit Switch/i }));
    await user.click(screen.getByRole('button', { name: /Record Measurement/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(/Close the circuit/i);
  });
});
