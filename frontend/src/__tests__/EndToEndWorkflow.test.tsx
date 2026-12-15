import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { App } from '../App';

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

describe('End-to-end Ohm’s Law student workflow', () => {
  it('completes guided steps, records two V-I points, computes slope, and submits assessment', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Navigate guided steps 1 -> 2 -> 3 (Constant Resistance)
    await user.click(screen.getByRole('button', { name: /Next Step/i }));
    await user.click(screen.getByRole('button', { name: /Next Step/i }));

    // Trial 1: 3 V, 100 Ω
    await user.click(screen.getByRole('button', { name: /Set 3 V, 100 Ω/i }));
    await user.click(screen.getByRole('button', { name: /Record Measurement/i }));

    // Trial 2: 9 V, 100 Ω
    await user.click(screen.getByRole('button', { name: /Set 9 V, 100 Ω/i }));
    await user.click(screen.getByRole('button', { name: /Record Measurement/i }));

    expect(screen.getByLabelText(/Graph slope interpretation/i)).toHaveTextContent('100.0 Ω');

    // Complete remaining guided steps 3 -> 4 -> 5
    await user.click(screen.getByRole('button', { name: /Next Step/i }));
    await user.click(screen.getByRole('button', { name: /Next Step/i }));
    await user.click(screen.getByRole('button', { name: /Mark Step Complete/i }));

    // Answer numeric question and submit assessment
    await user.type(screen.getByLabelText(/Answer in A/i), '0.5');
    await user.click(screen.getByRole('button', { name: /Submit Assessment/i }));

    const summary = screen.getByRole('region', { name: /Experiment completion summary/i });
    expect(summary).toHaveTextContent(/Completed ✓/i);
    expect(summary).toHaveTextContent(/Guided Steps: 5\/5/i);
    expect(summary).toHaveTextContent(/Measurements Recorded: 2/i);
  });
});
