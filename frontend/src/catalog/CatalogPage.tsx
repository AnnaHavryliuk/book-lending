import { PageHeader } from '../components/PageHeader';
import { useAuth } from '../auth/useAuth';
import type { Role } from '../types';
import styles from './CatalogPage.module.css';

const subtitleByRole: Record<Role, string> = {
  member: 'Find a book and borrow or reserve it.',
  librarian: 'As a librarian you can add, edit and delete books.',
};

export function CatalogPage() {
  const { user } = useAuth();
  if (!user) {
    return null;
  }

  const addBookButton =
    user.role === 'librarian' ? (
      <button type="button" className="btn-primary">
        Add a book
      </button>
    ) : null;

  return (
    <div className={styles.page}>
      <PageHeader title="Catalog" subtitle={subtitleByRole[user.role]} actions={addBookButton} />
    </div>
  );
}
