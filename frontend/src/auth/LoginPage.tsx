import { useState, type SubmitEvent } from 'react';
import { Navigate, useLocation } from 'react-router';
import { FormField } from '../components/FormField';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAuth } from './useAuth';
import styles from './LoginPage.module.css';

export function LoginPage() {
  useDocumentTitle('Sign in');
  const { user, login } = useAuth();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setSubmitting(false);
    }
  }

  if (user) {
    const from = (location.state as { from?: { pathname: string } } | null)?.from;
    return <Navigate to={from?.pathname ?? '/'} replace />;
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.brand}>Book Lending</h1>
      <p className={styles.tagline}>Sign in to borrow and manage books.</p>

      <form className={styles.card} onSubmit={handleSubmit} noValidate>
        <h2>Sign in</h2>

        <FormField
          label="Email"
          type="email"
          autoComplete="username"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
          required
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(null);
          }}
          required
        />

        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}

        <button type="submit" className={`btn-primary ${styles.submit}`} disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}
