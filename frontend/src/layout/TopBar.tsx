import { NavLink } from 'react-router';
import { useAuth } from '../auth/useAuth';
import type { Role } from '../types';
import styles from './TopBar.module.css';

const navByRole: Record<Role, { to: string; label: string }[]> = {
  member: [{ to: '/', label: 'Catalog' }, { to: '/loans', label: 'My loans' }],
  librarian: [{ to: '/', label: 'Catalog' }],
};

export function TopBar() {
  const { user, logout } = useAuth();
  if (!user) return null;

  const links = navByRole[user.role].map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      className={({ isActive }) => isActive ? styles.active : styles.link}
      end
    >
      {item.label}
    </NavLink>
  ));

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <span className={styles.brand}>Book Lending</span>
        <nav className={styles.nav} aria-label="Main menu">
          {links}
        </nav>
      </div>

      <div className={styles.right}>
        <span className={styles.user}>
          {user.name} · <span className={styles.role}>{user.role}</span>
        </span>
        <button type="button" className="btn-secondary" onClick={logout}>
          Log out
        </button>
      </div>
    </header>
  );
}
