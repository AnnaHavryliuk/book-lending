import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getMyLoans } from '../api/loans';
import { useAuth } from '../auth/useAuth';
import { PageHeader } from '../components/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { LoanSummary } from '../types';
import { LoansTable } from './LoansTable';
import styles from './MyLoansPage.module.css';

type LoansState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; loans: LoanSummary[]; loadedAt: Date };

export function MyLoansPage() {
  useDocumentTitle('My loans');
  const { user } = useAuth();
  const userId = user?.id;

  const [state, setState] = useState<LoansState>({ status: 'loading' });
  useEffect(() => {
    if (!userId) return;
    let ignore = false;
    getMyLoans(userId)
      .then((loans) => {
        if (!ignore) setState({ status: 'success', loans, loadedAt: new Date() });
      })
      .catch(() => {
        if (!ignore) setState({ status: 'error' });
      });
    return () => {
      ignore = true;
    };
  }, [userId]);

  if (!user) {
    return null;
  }

  return (
    <div className={styles.page}>
      <PageHeader title="My loans" subtitle="Books you have borrowed." />

      <h2 className={styles.heading}>Current loans</h2>
      {state.status === 'loading' && <p role="status">Loading your loans…</p>}
      {state.status === 'error' && <p role="alert">Could not load your loans. Please try again.</p>}
      {state.status === 'success' &&
        (state.loans.length > 0 ? (
          <LoansTable loans={state.loans} now={state.loadedAt} />
        ) : (
          <p>
            You have no current loans. <Link to="/">Browse the catalog</Link>
          </p>
        ))}
    </div>
  );
}
