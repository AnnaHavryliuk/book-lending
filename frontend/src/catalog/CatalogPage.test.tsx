import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getBooks } from '../api/books';
import type { User } from '../types';
import { AuthContext } from '../auth/AuthContext';
import { CatalogPage } from './CatalogPage';

// The page fetches books, so replace the API with a fake that returns an empty page.
vi.mock('../api/books');

const mockedGetBooks = vi.mocked(getBooks);

const member: User = { id: 'm1', email: 'm@example.com', name: 'Anna Member', role: 'member' };
const librarian: User = { id: 'l1', email: 'l@example.com', name: 'Oksana Librarian', role: 'librarian' };

async function renderCatalog(user: User | null) {
  const view = render(
    <AuthContext value={{ user, login: async () => {}, logout: () => {} }}>
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>
    </AuthContext>,
  );
  // Wait until loading is over, so no state update happens after the test ends.
  await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
  return view;
}

describe('CatalogPage', () => {
  beforeEach(() => {
    mockedGetBooks.mockResolvedValue({ items: [], total: 0 });
  });

  it('shows the member subtitle and no Add a book button for a member', async () => {
    await renderCatalog(member);
    expect(screen.getByRole('heading', { name: 'Catalog' })).toBeInTheDocument();
    expect(screen.getByText('Find a book and borrow or reserve it.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Add a book' })).not.toBeInTheDocument();
  });

  it('shows the librarian subtitle and the Add a book button for a librarian', async () => {
    await renderCatalog(librarian);
    expect(screen.getByText('As a librarian you can add, edit and delete books.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add a book' })).toBeInTheDocument();
  });

  it('renders nothing when nobody is signed in', async () => {
    const { container } = await renderCatalog(null);
    expect(container).toBeEmptyDOMElement();
  });
});
