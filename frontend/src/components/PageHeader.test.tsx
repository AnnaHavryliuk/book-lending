import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageHeader } from './PageHeader';

describe('PageHeader', () => {
  it('shows the title as a heading and the subtitle', () => {
    render(<PageHeader title="Catalog" subtitle="Find a book." />);
    expect(screen.getByRole('heading', { level: 1, name: 'Catalog' })).toBeInTheDocument();
    expect(screen.getByText('Find a book.')).toBeInTheDocument();
  });

  it('renders the actions when they are passed', () => {
    render(<PageHeader title="Catalog" subtitle="Find a book." actions={<button type="button">Add</button>} />);
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });

  it('renders no actions when none are passed', () => {
    render(<PageHeader title="Catalog" subtitle="Find a book." />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
