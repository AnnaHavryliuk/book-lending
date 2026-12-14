import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import { librarian, member } from '../test/fixtures';
import { renderWithProviders } from '../test/renderWithProviders';
import type { User } from '../types';
import { ProtectedRoute } from './ProtectedRoute';

function renderAt(path: string, user: User | null) {
  return renderWithProviders(
    <Routes>
      <Route path="/login" element={<div>Login page</div>} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<div>Home page</div>} />
      </Route>
      <Route element={<ProtectedRoute role="librarian" />}>
        <Route path="/manage" element={<div>Manage page</div>} />
      </Route>
    </Routes>,
    { user, path },
  );
}

describe('ProtectedRoute', () => {
  it('redirects to the login page when nobody is signed in', () => {
    renderAt('/', null);
    expect(screen.getByText('Login page')).toBeInTheDocument();
  });

  it('renders the page for a signed-in user', () => {
    renderAt('/', member);
    expect(screen.getByText('Home page')).toBeInTheDocument();
  });

  it('redirects a member away from a librarian-only page', () => {
    renderAt('/manage', member);
    expect(screen.getByText('Home page')).toBeInTheDocument();
    expect(screen.queryByText('Manage page')).not.toBeInTheDocument();
  });

  it('lets a librarian into a librarian-only page', () => {
    renderAt('/manage', librarian);
    expect(screen.getByText('Manage page')).toBeInTheDocument();
  });
});
