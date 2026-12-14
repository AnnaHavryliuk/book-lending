import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getBooks } from '../api/books';
import type { BookSummary, User } from '../types';
import { AuthContext } from '../auth/AuthContext';
import { CatalogPage } from './CatalogPage';

// The page fetches books, so replace the API with a fake that returns an empty page.
vi.mock('../api/books');

const mockedGetBooks = vi.mocked(getBooks);

const member: User = { id: 'm1', email: 'm@example.com', name: 'Anna Member', role: 'member' };
const librarian: User = { id: 'l1', email: 'l@example.com', name: 'Oksana Librarian', role: 'librarian' };

async function renderCatalog(user: User | null, url = '/') {
  const view = render(
    <AuthContext value={{ user, login: async () => {}, logout: () => {} }}>
      <MemoryRouter initialEntries={[url]}>
        <CatalogPage />
      </MemoryRouter>
    </AuthContext>,
  );
  // Wait until loading is over, so no state update happens after the test ends.
  await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
  return view;
}

function makeBook(n: number): BookSummary {
  return {
    id: `b${n}`,
    title: `Book ${n}`,
    author: { id: 'a1', name: 'Jane Austen' },
    genre: 'Classic',
    totalCopies: 2,
    availableCopies: 1,
  };
}

describe('CatalogPage', () => {
  beforeEach(() => {
    mockedGetBooks.mockResolvedValue({ items: [], total: 0 });
  });

  it('shows the member subtitle and no Add a book button for a member', async () => {
    await renderCatalog(member);
    expect(screen.getByRole('heading', { name: 'Catalog' })).toBeInTheDocument();
    expect(screen.getByText('Find a book and borrow it.')).toBeInTheDocument();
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

  it('shows a card for each book and the pagination', async () => {
    mockedGetBooks.mockResolvedValue({ items: [makeBook(1), makeBook(2)], total: 20 });
    await renderCatalog(member);
    expect(screen.getByRole('heading', { name: 'Book 1' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Book 2' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
  });

  it('hides the pagination when there are no books', async () => {
    await renderCatalog(member);
    expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('shows a loading message while the books load', () => {
    mockedGetBooks.mockReturnValue(new Promise(() => {}));
    render(
      <AuthContext value={{ user: member, login: async () => {}, logout: () => {} }}>
        <MemoryRouter>
          <CatalogPage />
        </MemoryRouter>
      </AuthContext>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Loading books');
  });

  it('shows an error when the books cannot be loaded', async () => {
    mockedGetBooks.mockRejectedValue(new Error('boom'));
    render(
      <AuthContext value={{ user: member, login: async () => {}, logout: () => {} }}>
        <MemoryRouter>
          <CatalogPage />
        </MemoryRouter>
      </AuthContext>,
    );
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the books');
  });

  it('asks for the page from the URL', async () => {
    mockedGetBooks.mockResolvedValue({ items: [makeBook(9)], total: 20 });
    await renderCatalog(member, '/?page=2');
    expect(mockedGetBooks).toHaveBeenCalledWith({ page: 2, limit: 8, search: '', availableOnly: false });
  });

  it('falls back to page 1 for an invalid page in the URL', async () => {
    await renderCatalog(member, '/?page=abc');
    expect(mockedGetBooks).toHaveBeenCalledWith({ page: 1, limit: 8, search: '', availableOnly: false });
  });

  it('loads the next page when Next is clicked', async () => {
    mockedGetBooks.mockResolvedValue({ items: [makeBook(1)], total: 20 });
    await renderCatalog(member);
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    await waitFor(() =>
      expect(mockedGetBooks).toHaveBeenLastCalledWith({ page: 2, limit: 8, search: '', availableOnly: false }),
    );
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
  });

  it('redirects to the last page when the page is past the end', async () => {
    mockedGetBooks.mockImplementation(async ({ page }) =>
      page > 3 ? { items: [], total: 20 } : { items: [makeBook(page)], total: 20 },
    );
    await renderCatalog(member, '/?page=99');
    await waitFor(() =>
      expect(mockedGetBooks).toHaveBeenLastCalledWith({ page: 3, limit: 8, search: '', availableOnly: false }),
    );
    expect(await screen.findByRole('heading', { name: 'Book 3' })).toBeInTheDocument();
    expect(screen.getByText('Showing 17-20 of 20 books')).toBeInTheDocument();
  });

  it('passes the search text from the URL to the API', async () => {
    await renderCatalog(member, '/?search=dune');
    expect(mockedGetBooks).toHaveBeenCalledWith({ page: 1, limit: 8, search: 'dune', availableOnly: false });
  });

  it('passes a known genre from the URL to the API', async () => {
    await renderCatalog(member, '/?genre=Fantasy');
    expect(mockedGetBooks).toHaveBeenCalledWith({
      page: 1,
      limit: 8,
      search: '',
      genre: 'Fantasy',
      availableOnly: false,
    });
  });

  it('ignores an unknown genre in the URL', async () => {
    await renderCatalog(member, '/?genre=Nonsense');
    expect(mockedGetBooks).toHaveBeenCalledWith({
      page: 1,
      limit: 8,
      search: '',
      genre: undefined,
      availableOnly: false,
    });
  });

  it('loads page 1 of the chosen genre and keeps the search', async () => {
    await renderCatalog(member, '/?page=2&search=dune');
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Genre' }), 'Classic');
    await waitFor(() =>
      expect(mockedGetBooks).toHaveBeenLastCalledWith({
        page: 1,
        limit: 8,
        search: 'dune',
        genre: 'Classic',
        availableOnly: false,
      }),
    );
  });

  it('passes availableOnly from the URL to the API', async () => {
    await renderCatalog(member, '/?availableOnly=true');
    expect(mockedGetBooks).toHaveBeenCalledWith({ page: 1, limit: 8, search: '', availableOnly: true });
    expect(screen.getByRole('checkbox', { name: 'Available only' })).toBeChecked();
  });

  it('loads page 1 with available books only when the checkbox is ticked, keeping the genre', async () => {
    await renderCatalog(member, '/?page=2&genre=Classic');
    await userEvent.click(screen.getByRole('checkbox', { name: 'Available only' }));
    await waitFor(() =>
      expect(mockedGetBooks).toHaveBeenLastCalledWith({
        page: 1,
        limit: 8,
        search: '',
        genre: 'Classic',
        availableOnly: true,
      }),
    );
  });

  it('removes availableOnly from the request when the checkbox is cleared', async () => {
    await renderCatalog(member, '/?availableOnly=true');
    await userEvent.click(screen.getByRole('checkbox', { name: 'Available only' }));
    await waitFor(() =>
      expect(mockedGetBooks).toHaveBeenLastCalledWith({ page: 1, limit: 8, search: '', availableOnly: false }),
    );
  });

  it('keeps what you type in the search box after the URL follows it', async () => {
    await renderCatalog(member);
    await userEvent.type(screen.getByRole('searchbox'), 'dune');
    await waitFor(() =>
      expect(mockedGetBooks).toHaveBeenLastCalledWith({ page: 1, limit: 8, search: 'dune', availableOnly: false }),
    );
    expect(screen.getByRole('searchbox')).toHaveValue('dune');
  });

  it('clears the search box when the URL loses the search, for example via the Catalog link', async () => {
    render(
      <AuthContext value={{ user: member, login: async () => {}, logout: () => {} }}>
        <MemoryRouter initialEntries={['/?search=dune']}>
          <Link to="/">Catalog link</Link>
          <CatalogPage />
        </MemoryRouter>
      </AuthContext>,
    );
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
    expect(screen.getByRole('searchbox')).toHaveValue('dune');

    await userEvent.click(screen.getByRole('link', { name: 'Catalog link' }));

    await waitFor(() => expect(screen.getByRole('searchbox')).toHaveValue(''));
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
  });
});
