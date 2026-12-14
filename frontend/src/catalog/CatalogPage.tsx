import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { getBooks } from '../api/books';
import { useAuth } from '../auth/useAuth';
import type { BookSummary, Genre, PagedResult, Role } from '../types';
import { PageHeader } from '../components/PageHeader';
import { Pagination } from '../components/Pagination';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BookCard } from './BookCard';
import styles from './CatalogPage.module.css';
import { CatalogFilters } from './CatalogFilters';
import { parseCatalogQuery, type CatalogQuery } from './catalogQuery';

type BooksState =
  | { status: 'loading' }
  | { status: 'error'; query: CatalogQuery }
  | { status: 'success'; query: CatalogQuery; result: PagedResult<BookSummary> };

const subtitleByRole: Record<Role, string> = {
  member: 'Find a book and borrow it.',
  librarian: 'As a librarian you can add, edit and delete books.',
};
const PAGE_SIZE = 8;

export function CatalogPage() {
  useDocumentTitle('Catalog');
  const { user } = useAuth();

  const [searchParams, setSearchParams] = useSearchParams();
  const query = useMemo(() => parseCatalogQuery(searchParams), [searchParams]);

  const [fetched, setFetched] = useState<BooksState>({ status: 'loading' });
  const isStale = fetched.status !== 'loading' && fetched.query !== query;
  const books: BooksState = isStale ? { status: 'loading' } : fetched;
  useEffect(() => {
    let ignore = false;
    getBooks({ ...query, limit: PAGE_SIZE })
      .then((result) => {
        if (ignore) return;
        const lastPage = Math.ceil(result.total / PAGE_SIZE);
        if (result.total > 0 && query.page > lastPage) {
          setSearchParams(
            (prev) => {
              const params = new URLSearchParams(prev);
              params.set('page', String(lastPage));
              return params;
            },
            { replace: true },
          );
          return;
        }
        setFetched({ status: 'success', query, result });
      })
      .catch(() => {
        if (!ignore) setFetched({ status: 'error', query });
      });
    return () => {
      ignore = true;
    };
  }, [query, setSearchParams]);

  if (!user) {
    return null;
  }

  const addBookButton =
    user.role === 'librarian' ? (
      <button type="button" className="btn-primary">
        Add a book
      </button>
    ) : null;

  function updateParams(changes: Record<string, string | null>, options?: { replace?: boolean }) {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      for (const [key, value] of Object.entries(changes)) {
        if (value) params.set(key, value);
        else params.delete(key);
      }
      return params;
    }, options);
  }

  function handlePageChange(next: number) {
    updateParams({ page: String(next) });
  }

  function handleSearchChange(next: string) {
    updateParams({ search: next, page: null }, { replace: true });
  }

  function handleGenreChange(next: Genre | undefined) {
    updateParams({ genre: next ?? null, page: null });
  }

  function handleAvailableOnlyChange(next: boolean) {
    updateParams({ availableOnly: next ? 'true' : null, page: null });
  }

  return (
    <div className={styles.page}>
      <PageHeader title="Catalog" subtitle={subtitleByRole[user.role]} actions={addBookButton} />

      <CatalogFilters
        search={query.search}
        onSearchChange={handleSearchChange}
        genre={query.genre}
        onGenreChange={handleGenreChange}
        availableOnly={query.availableOnly}
        onAvailableOnlyChange={handleAvailableOnlyChange}
      />

      {books.status === 'loading' && <p role="status">Loading books…</p>}
      {books.status === 'error' && <p role="alert">Could not load the books. Please try again.</p>}
      {books.status === 'success' && (
        <>
          <ul className={styles.grid}>
            {books.result.items.map((book) => (
              <li key={book.id} className={styles.item}>
                <BookCard book={book} />
              </li>
            ))}
          </ul>
          {books.result.total > 0 && (
            <Pagination
              label="books"
              page={query.page}
              pageSize={PAGE_SIZE}
              total={books.result.total}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}
