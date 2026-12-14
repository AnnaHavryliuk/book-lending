import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { librarian, member } from '../test/fixtures';
import { renderWithProviders } from '../test/renderWithProviders';
import type { User } from '../types';
import { TopBar } from './TopBar';

function renderTopBar(user: User | null, path = '/', logout = () => {}) {
  return renderWithProviders(<TopBar />, { user, path, logout });
}

describe('TopBar', () => {
  it('shows Catalog and My loans for a member', () => {
    renderTopBar(member);
    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'My loans' })).toBeInTheDocument();
  });

  it('shows only Catalog for a librarian', () => {
    renderTopBar(librarian);
    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'My loans' })).not.toBeInTheDocument();
  });

  it('shows the user name and role', () => {
    renderTopBar(member);
    expect(screen.getByText(/Anna Member/)).toBeInTheDocument();
    expect(screen.getByText('member')).toBeInTheDocument();
  });

  it('marks only the link for the current page as active', () => {
    renderTopBar(member, '/loans');
    expect(screen.getByRole('link', { name: 'My loans' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Catalog' })).not.toHaveAttribute('aria-current');
  });

  it('calls logout when Log out is clicked', async () => {
    const logout = vi.fn();
    renderTopBar(member, '/', logout);
    await userEvent.click(screen.getByRole('button', { name: 'Log out' }));
    expect(logout).toHaveBeenCalledOnce();
  });

  it('renders nothing when nobody is signed in', () => {
    const { container } = renderTopBar(null);
    expect(container).toBeEmptyDOMElement();
  });
});
