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

describe('Guided experiment workflow', () => {
  it('navigates through guided steps, applies trial parameters, and tracks completion', async () => {
    const user = userEvent.setup();
    render(<OhmsLawCircuitBench />);

    expect(screen.getByText(/Progress: 0\/5 steps \(0%\)/i)).toBeInTheDocument();

    // Advance to step 2 (Equipment & Assembly) -> marks step 1 complete
    await user.click(screen.getByRole('button', { name: /Next Step/i }));
    expect(screen.getByText(/Progress: 1\/5 steps \(20%\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Circuit Assembly Checklist/i)).toBeInTheDocument();

    // Advance to step 3 (Constant Resistance) and apply 12 V, 100 Ω
    await user.click(screen.getByRole('button', { name: /Next Step/i }));
    await user.click(screen.getByRole('button', { name: /Set 12 V, 100 Ω/i }));
    expect(screen.getByRole('region', { name: /Live measurement instruments/i })).toHaveTextContent(
      '0.120 A'
    );

    // Jump to Predictions tab and answer first prediction
    await user.click(screen.getByRole('tab', { name: /5. Predictions & Summary/i }));
    await user.click(screen.getByRole('button', { name: /Current doubles \(0.120 A\)/i }));
    expect(screen.getByText(/Correct!/i)).toBeInTheDocument();
  });
});
