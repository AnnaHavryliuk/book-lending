import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router';
import { AuthContext } from '../auth/AuthContext';
import type { User } from '../types';
import { member } from './fixtures';

interface Options {
  /** The signed-in user. Pass `null` for a signed-out visitor. Defaults to the sample member. */
  user?: User | null;
  /** The URL the router starts at, for example `/?page=2`. */
  path?: string;
  logout?: () => void;
}

// Provide the auth context value directly: no need to go through the login form.
export function renderWithProviders(ui: ReactElement, { user = member, path = '/', logout = () => {} }: Options = {}) {
  return render(
    <AuthContext value={{ user, login: async () => {}, logout }}>
      <MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>
    </AuthContext>,
  );
}
