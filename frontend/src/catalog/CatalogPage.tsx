import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { getBooks } from '../api/books';
import { useAuth } from '../auth/useAuth';
import type { BookSummary, PagedResult, Role } from '../types';
import { PageHeader } from '../components/PageHeader';
import { Pagination } from '../components/Pagination';
import { BookCard } from './BookCard';
import styles from './CatalogPage.module.css';

type BooksState =
  | { status: 'loading' }
  | { status: 'error'; page: number }
  | { status: 'success'; page: number; result: PagedResult<BookSummary> };

const subtitleByRole: Record<Role, string> = {
  member: 'Find a book and borrow or reserve it.',
  librarian: 'As a librarian you can add, edit and delete books.',
};
const PAGE_SIZE = 8;

function parsePage(value: string | null): number {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

export function CatalogPage() {
  const { user } = useAuth();

  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePage(searchParams.get('page'));

  const [fetched, setFetched] = useState<BooksState>({ status: 'loading' });
  const books: BooksState = fetched.status !== 'loading' && fetched.page !== page ? { status: 'loading' } : fetched;
  useEffect(() => {
    let ignore = false;
    getBooks({ page, pageSize: PAGE_SIZE })
      .then((result) => {
        if (ignore) return;
        const lastPage = Math.ceil(result.total / PAGE_SIZE);
        if (result.total > 0 && page > lastPage) {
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
        setFetched({ status: 'success', page, result });
      })
      .catch(() => {
        if (!ignore) setFetched({ status: 'error', page });
      });
    return () => {
      ignore = true;
    };
  }, [page, setSearchParams]);

  if (!user) {
    return null;
  }

  const addBookButton =
    user.role === 'librarian' ? (
      <button type="button" className="btn-primary">Add a book</button>
    ) : null;

  function handlePageChange(next: number) {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(next));
    setSearchParams(params);
  }

  return (
    <div className={styles.page}>
      <PageHeader title="Catalog" subtitle={subtitleByRole[user.role]} actions={addBookButton} />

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
              page={page}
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
