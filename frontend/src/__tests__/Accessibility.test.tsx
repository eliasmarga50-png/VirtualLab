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

describe('Ethiopian student accessibility and localization', () => {
  it('supports switching between English, Amharic, and Afaan Oromo and updates document lang', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.lang).toBe('en');

    const langSelect = screen.getByRole('combobox', { name: /Language/i });
    await user.selectOptions(langSelect, 'am');

    expect(document.documentElement.lang).toBe('am');
    expect(screen.getByText(/የኦም ሕግ ምናባዊ የፊዚክስ ቤተ-ሙከራ/)).toBeInTheDocument();

    await user.selectOptions(screen.getByRole('combobox', { name: /ቋንቋ/ }), 'om');
    expect(document.documentElement.lang).toBe('om');
    expect(screen.getByText(/Laaboraatoorii Fiiziksii Seera Ohm/)).toBeInTheDocument();
  });

  it('toggles reduced-animation mode and renders skip link and Ethiopian examples', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('link', { name: /Skip to Virtual Laboratory/i })).toHaveAttribute(
      'href',
      '#main-lab-content'
    );

    const motionBtn = screen.getByRole('button', { name: /Reduced Motion/i });
    expect(document.documentElement.getAttribute('data-reduced-motion')).toBe('false');

    await user.click(motionBtn);
    expect(document.documentElement.getAttribute('data-reduced-motion')).toBe('true');

    expect(screen.getByText(/Rural Solar Home 12 V DC Lighting/i)).toBeInTheDocument();
  });
});
