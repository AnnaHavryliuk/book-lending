import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { librarian, member } from '../test/fixtures';
import { renderWithProviders } from '../test/renderWithProviders';
import type { User } from '../types';
import { BookActions } from './BookActions';

function renderActions(user: User | null, hasAvailableCopies: boolean) {
  return renderWithProviders(<BookActions hasAvailableCopies={hasAvailableCopies} />, { user });
}

describe('BookActions', () => {
  it('shows only Borrow to a member when a copy is available', () => {
    renderActions(member, true);
    expect(screen.getByRole('button', { name: 'Borrow' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Unavailable' })).not.toBeInTheDocument();
  });

  it('shows only a disabled Unavailable button to a member when no copy is available', () => {
    renderActions(member, false);
    expect(screen.getByRole('button', { name: 'Unavailable' })).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Borrow' })).not.toBeInTheDocument();
  });

  it('shows Edit and Delete to a librarian, whatever the availability', () => {
    renderActions(librarian, true);
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Borrow' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Unavailable' })).not.toBeInTheDocument();
  });

  it('renders nothing when nobody is signed in', () => {
    const { container } = renderActions(null, true);
    expect(container).toBeEmptyDOMElement();
  });
});
