import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import type { User } from '../types';
import { AuthContext } from './AuthContext';
import { ProtectedRoute } from './ProtectedRoute';

const member: User = { id: 'm1', email: 'm@example.com', name: 'Member', role: 'member' };
const librarian: User = { id: 'l1', email: 'l@example.com', name: 'Librarian', role: 'librarian' };

// Provide the context value directly: no need to go through the login form.
function renderAt(path: string, user: User | null) {
  return render(
    <AuthContext value={{ user, login: async () => {}, logout: () => {} }}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/login" element={<div>Login page</div>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<div>Home page</div>} />
          </Route>
          <Route element={<ProtectedRoute role="librarian" />}>
            <Route path="/manage" element={<div>Manage page</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext>,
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
