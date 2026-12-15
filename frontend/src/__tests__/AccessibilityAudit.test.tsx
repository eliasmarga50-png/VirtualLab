import { render, screen } from '@testing-library/react';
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

describe('Accessibility audit', () => {
  it('provides semantic landmarks, single h1, polite live status, and toggle button aria-pressed', () => {
    render(<App />);

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-lab-content');

    const liveStatuses = screen.getAllByRole('status');
    expect(liveStatuses.some((el) => el.getAttribute('aria-live') === 'polite')).toBe(true);

    expect(screen.getByRole('button', { name: /Power Supply:/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('button', { name: /Circuit Switch:/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });
});
