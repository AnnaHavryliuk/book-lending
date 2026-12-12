import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { User } from '../types';
import { AuthContext } from '../auth/AuthContext';
import { CatalogPage } from './CatalogPage';

const member: User = { id: 'm1', email: 'm@example.com', name: 'Anna Member', role: 'member' };
const librarian: User = { id: 'l1', email: 'l@example.com', name: 'Oksana Librarian', role: 'librarian' };

function renderCatalog(user: User | null) {
  return render(
    <AuthContext value={{ user, login: async () => {}, logout: () => {} }}>
      <CatalogPage />
    </AuthContext>,
  );
}

describe('CatalogPage', () => {
  it('shows the member subtitle and no Add a book button for a member', () => {
    renderCatalog(member);
    expect(screen.getByRole('heading', { name: 'Catalog' })).toBeInTheDocument();
    expect(screen.getByText('Find a book and borrow or reserve it.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Add a book' })).not.toBeInTheDocument();
  });

  it('shows the librarian subtitle and the Add a book button for a librarian', () => {
    renderCatalog(librarian);
    expect(screen.getByText('As a librarian you can add, edit and delete books.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add a book' })).toBeInTheDocument();
  });

  it('renders nothing when nobody is signed in', () => {
    const { container } = renderCatalog(null);
    expect(container).toBeEmptyDOMElement();
  });
});
