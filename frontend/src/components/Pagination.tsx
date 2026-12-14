import { getPageItems } from './getPageItems';
import styles from './Pagination.module.css';

export interface PaginationProps {
  label: string;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ label, page, pageSize, total, onPageChange }: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize);
  const firstItem = (page - 1) * pageSize + 1;
  const lastItem = Math.min(page * pageSize, total);

  const pageItems = getPageItems(page, totalPages).map((pageItem, index) => {
    if (pageItem === 'ellipsis') {
      return (
        <li key={`ellipsis-${index}`} className={styles.ellipsis} aria-hidden="true">
          …
        </li>
      );
    }

    const isCurrent = pageItem === page;
    return (
      <li key={pageItem}>
        <button
          type="button"
          className={`${isCurrent ? 'btn-primary' : 'btn-secondary'} ${styles.button}`}
          aria-current={isCurrent ? 'page' : undefined}
          aria-label={`Page ${pageItem}`}
          onClick={() => {
            onPageChange(pageItem);
          }}
        >
          {pageItem}
        </button>
      </li>
    );
  });

  return (
    <nav aria-label="Pagination" className={styles.pagination}>
      <p className={styles.summary}>{`Showing ${firstItem}-${lastItem} of ${total} ${label}`}</p>
      <ul className={styles.list}>
        <li>
          <button
            type="button"
            className={`btn-secondary ${styles.button}`}
            disabled={page <= 1}
            onClick={() => {
              onPageChange(page - 1);
            }}
          >
            Previous
          </button>
        </li>
        {pageItems}
        <li>
          <button
            type="button"
            className={`btn-secondary ${styles.button}`}
            disabled={page >= totalPages}
            onClick={() => {
              onPageChange(page + 1);
            }}
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
}
