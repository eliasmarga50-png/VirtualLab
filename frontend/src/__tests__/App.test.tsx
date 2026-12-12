import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('App', () => {
  it('renders the VirtualLab header and laboratory workspace landmark', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /VirtualLab/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /Laboratory workspace/i })).toBeInTheDocument();
  });
});
