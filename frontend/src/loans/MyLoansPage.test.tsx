import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getMyLoans } from '../api/loans';
import { AuthContext } from '../auth/AuthContext';
import type { LoanSummary, User } from '../types';
import { MyLoansPage } from './MyLoansPage';

vi.mock('../api/loans');

const mockedGetMyLoans = vi.mocked(getMyLoans);

const member: User = { id: 'm1', email: 'm@example.com', name: 'Anna Member', role: 'member' };

const loan: LoanSummary = {
  id: 'l1',
  book: { id: 'b5', title: 'Sapiens', author: { id: 'a5', name: 'Yuval Noah Harari' } },
  borrowedAt: '2026-11-22T10:00:00Z',
  dueAt: '2099-01-01T10:00:00Z',
};

function renderPage(user: User | null = member) {
  return render(
    <AuthContext value={{ user, login: async () => {}, logout: () => {} }}>
      <MemoryRouter>
        <MyLoansPage />
      </MemoryRouter>
    </AuthContext>,
  );
}

describe('MyLoansPage', () => {
  beforeEach(() => {
    mockedGetMyLoans.mockResolvedValue([loan]);
  });

  it('shows the page header and the Current loans heading', async () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'My loans' })).toBeInTheDocument();
    expect(screen.getByText('Books you have borrowed.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Current loans' })).toBeInTheDocument();
    await screen.findByRole('table');
  });

  it('shows a loading message first', async () => {
    mockedGetMyLoans.mockReturnValue(new Promise(() => {}));
    renderPage();
    expect(screen.getByRole('status')).toHaveTextContent('Loading your loans');
  });

  it('asks for the loans of the signed-in user and shows them in a table', async () => {
    renderPage();
    expect(await screen.findByRole('table', { name: 'Current loans' })).toBeInTheDocument();
    expect(mockedGetMyLoans).toHaveBeenCalledWith('m1');
    expect(screen.getByText('Sapiens')).toBeInTheDocument();
  });

  it('shows a message and a link to the catalog when there are no loans', async () => {
    mockedGetMyLoans.mockResolvedValue([]);
    renderPage();
    expect(await screen.findByText(/You have no current loans/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse the catalog' })).toHaveAttribute('href', '/');
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('shows an error when the loans cannot be loaded', async () => {
    mockedGetMyLoans.mockRejectedValue(new Error('boom'));
    renderPage();
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load your loans');
  });

  it('renders nothing when nobody is signed in', () => {
    const { container } = renderPage(null);
    expect(container).toBeEmptyDOMElement();
    expect(mockedGetMyLoans).not.toHaveBeenCalled();
  });
});
