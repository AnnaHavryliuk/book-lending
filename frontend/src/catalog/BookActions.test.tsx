import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { User } from '../types';
import { AuthContext } from '../auth/AuthContext';
import { BookActions } from './BookActions';

const member: User = { id: 'm1', email: 'm@example.com', name: 'Anna Member', role: 'member' };
const librarian: User = { id: 'l1', email: 'l@example.com', name: 'Oksana Librarian', role: 'librarian' };

function renderActions(user: User | null, hasAvailableCopies: boolean) {
  return render(
    <AuthContext value={{ user, login: async () => {}, logout: () => {} }}>
      <BookActions hasAvailableCopies={hasAvailableCopies} />
    </AuthContext>,
  );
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
