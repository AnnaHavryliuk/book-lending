import { useAuth } from '../auth/useAuth';
import styles from './BookActions.module.css';

export function BookActions({ hasAvailableCopies }: { hasAvailableCopies: boolean }) {
  const { user } = useAuth();
  if (!user) {
    return null;
  }

  if (user.role === 'librarian') {
    return (
      <>
        <button type="button" className={`btn-secondary ${styles.button}`}>
          Edit
        </button>
        <button type="button" className={`btn-danger ${styles.button}`}>
          Delete
        </button>
      </>
    );
  }

  if (hasAvailableCopies) {
    return (
      <button type="button" className={`btn-primary ${styles.button}`}>
        Borrow
      </button>
    );
  }

  return (
    <button type="button" className={`btn-secondary ${styles.button} ${styles.unavailable}`} disabled>
      Unavailable
    </button>
  );
}
