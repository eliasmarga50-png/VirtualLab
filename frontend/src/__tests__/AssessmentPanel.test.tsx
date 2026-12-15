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

describe('Assessment and student progress', () => {
  it('evaluates submitted answers, displays score summary, and persists progress', async () => {
    const user = userEvent.setup();
    render(<OhmsLawCircuitBench />);

    await user.click(
      screen.getByRole('button', {
        name: /So all the current flowing through the resistor also flows through the ammeter/i,
      })
    );

    const currentInput = screen.getByLabelText(/Answer in A/i);
    await user.type(currentInput, '0.5');

    await user.click(screen.getByRole('button', { name: /Submit Assessment/i }));

    expect(screen.getByRole('status', { name: /Assessment score summary/i })).toHaveTextContent(
      /Score: 2 \/ 8/i
    );
    expect(
      screen.getByRole('region', { name: /Experiment completion summary/i })
    ).toHaveTextContent(/Final Assessment: 2\/8/i);

    const persisted = window.localStorage.getItem('virtuallab.ohmslaw.progress.v1');
    expect(persisted).not.toBeNull();
    expect(JSON.parse(persisted!).assessmentResult.score).toBe(2);
  });
});
