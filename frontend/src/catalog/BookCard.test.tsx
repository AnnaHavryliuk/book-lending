import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import type { BookSummary, User } from '../types';
import { AuthContext } from '../auth/AuthContext';
import { BookCard } from './BookCard';

const member: User = { id: 'm1', email: 'm@example.com', name: 'Anna Member', role: 'member' };
const librarian: User = { id: 'l1', email: 'l@example.com', name: 'Oksana Librarian', role: 'librarian' };

const available: BookSummary = {
  id: 'b1',
  title: 'Pride and Prejudice',
  author: { id: 'a1', name: 'Jane Austen' },
  genre: 'Classic',
  totalCopies: 3,
  availableCopies: 2,
};
const unavailable: BookSummary = { ...available, id: 'b2', title: 'Dune', availableCopies: 0, totalCopies: 2 };

function renderCard(book: BookSummary, user: User = member) {
  return render(
    <AuthContext value={{ user, login: async () => {}, logout: () => {} }}>
      <MemoryRouter>
        <BookCard book={book} />
      </MemoryRouter>
    </AuthContext>,
  );
}

describe('BookCard', () => {
  it('shows the title as a level 2 heading', () => {
    renderCard(available);
    expect(screen.getByRole('heading', { level: 2, name: 'Pride and Prejudice' })).toBeInTheDocument();
  });

  it('links the title to the book details, and the link name is only the title', () => {
    renderCard(available);
    expect(screen.getByRole('link', { name: 'Pride and Prejudice' })).toHaveAttribute('href', '/books/b1');
  });

  it('shows the author, the genre and the number of available copies', () => {
    renderCard(available);
    expect(screen.getByText('Jane Austen · Classic')).toBeInTheDocument();
    expect(screen.getByText('2 of 3 copies available')).toBeInTheDocument();
  });

  it('shows 0 available copies when all are borrowed', () => {
    renderCard(unavailable);
    expect(screen.getByText('0 of 2 copies available')).toBeInTheDocument();
  });

  it('offers a member Borrow or a disabled Unavailable button depending on availability', () => {
    const { unmount } = renderCard(available);
    expect(screen.getByRole('button', { name: 'Borrow' })).toBeInTheDocument();
    unmount();

    renderCard(unavailable);
    expect(screen.getByRole('button', { name: 'Unavailable' })).toBeDisabled();
  });

  it('offers a librarian Edit and Delete', () => {
    renderCard(available, librarian);
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Borrow' })).not.toBeInTheDocument();
  });
});
