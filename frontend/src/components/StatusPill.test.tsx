import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatusPill } from './StatusPill';

describe('StatusPill', () => {
  it('shows its label', () => {
    render(<StatusPill label="2 of 3 copies available" variant="success" />);
    expect(screen.getByText('2 of 3 copies available')).toBeInTheDocument();
  });
});
