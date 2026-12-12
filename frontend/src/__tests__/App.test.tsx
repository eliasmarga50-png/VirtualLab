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

describe('App', () => {
  it('renders the VirtualLab header and laboratory workspace landmark', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /VirtualLab/i })).toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: /Circuit laboratory workspace/i })
    ).toBeInTheDocument();
  });
});
