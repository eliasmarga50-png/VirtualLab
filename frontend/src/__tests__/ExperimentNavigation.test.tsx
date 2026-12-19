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
  Arc: () => <div />,
  Arrow: () => <div />,
  Text: ({ text }: { text?: string }) => <span>{text}</span>,
}));

describe('Experiment selection and navigation', () => {
  it('renders entry points for Ohm’s Law, Simple Pendulum, and Hooke’s Law with Ohm’s Law active by default', () => {
    render(<App />);

    const nav = screen.getByRole('navigation', { name: /Physics experiments/i });
    expect(nav).toHaveTextContent("Ohm's Law");
    expect(nav).toHaveTextContent('Simple Pendulum');
    expect(nav).toHaveTextContent("Hooke's Law");

    expect(screen.getByRole('button', { name: /Ohm's Law/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(
      screen.getByRole('region', { name: /Circuit laboratory workspace/i })
    ).toBeInTheDocument();
  });

  it('switches between experiments while preserving language and reduced-motion preferences', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Set language to Amharic and enable reduced motion
    await user.selectOptions(screen.getByRole('combobox', { name: /Language/i }), 'am');
    await user.click(screen.getByRole('button', { name: /እንቅስቃሴ ቀንስ/i }));

    expect(document.documentElement.lang).toBe('am');
    expect(document.documentElement.getAttribute('data-reduced-motion')).toBe('true');

    // Switch to Simple Pendulum
    await user.click(screen.getByRole('button', { name: /Simple Pendulum/i }));
    expect(
      screen.getByRole('region', { name: /Simple Pendulum laboratory workspace/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Reduced Motion:/i)).toHaveTextContent('ON');

    // Switch to Hooke's Law
    await user.click(screen.getByRole('button', { name: /Hooke's Law/i }));
    expect(
      screen.getByRole('region', { name: /Hooke's Law laboratory workspace/i })
    ).toBeInTheDocument();

    // Language and reduced motion remain preserved
    expect(document.documentElement.lang).toBe('am');
    expect(document.documentElement.getAttribute('data-reduced-motion')).toBe('true');

    // Switch back to Ohm's Law
    await user.click(screen.getByRole('button', { name: /Ohm's Law/i }));
    expect(
      screen.getByRole('region', { name: /Circuit laboratory workspace/i })
    ).toBeInTheDocument();
  });
});
