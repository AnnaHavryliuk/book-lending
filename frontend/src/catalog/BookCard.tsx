import type { BookSummary } from '../types';
import { BookCover } from '../components/BookCover';
import { Link } from 'react-router';
import { StatusPill } from '../components/StatusPill';
import { BookActions } from './BookActions';
import styles from './BookCard.module.css';

export interface BookCardProps {
  book: BookSummary;
}

export function BookCard({ book }: BookCardProps) {
  const pillLabel = `${book.availableCopies} of ${book.totalCopies} copies available`;
  const hasAvailableCopies = book.availableCopies > 0;

  return (
    <article className={styles.card}>
      <BookCover id={book.id} title={book.title} />
      <div className={styles.body}>
        <h2 className={styles.title}>
          <Link to={`/books/${book.id}`} className={styles.link}>{book.title}</Link>
        </h2>
        <div className={styles.meta}>{book.author.name} · {book.genre}</div>
        <div className={styles.pill}>
          <StatusPill label={pillLabel} variant={hasAvailableCopies ? 'success' : 'warning'} />
        </div>
        <div className={styles.actions}>
          <BookActions hasAvailableCopies={hasAvailableCopies} />
        </div>
      </div>
    </article>
  );
}
