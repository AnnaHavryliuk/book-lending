import { StatusPill } from '../components/StatusPill';
import type { LoanSummary } from '../types';
import { formatDate } from './dates';
import { getLoanStatus } from './loanStatus';
import styles from './LoansTable.module.css';

interface LoansTableProps {
  loans: LoanSummary[];
  now: Date;
}

export function LoansTable({ loans, now }: LoansTableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table} aria-label="Current loans">
        <thead>
          <tr>
            <th scope="col">Book</th>
            <th scope="col">Borrowed</th>
            <th scope="col">Due back</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => {
            const status = getLoanStatus(loan.dueAt, now);
            return (
              <tr key={loan.id}>
                <th scope="row" className={styles.bookCell}>
                  <div className={styles.book}>
                    <span className={styles.title}>{loan.book.title}</span>
                    <span className={styles.author}>{loan.book.author.name}</span>
                  </div>
                </th>
                <td>{formatDate(loan.borrowedAt)}</td>
                <td>{formatDate(loan.dueAt)}</td>
                <td>
                  <StatusPill label={status.label} variant={status.variant} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
