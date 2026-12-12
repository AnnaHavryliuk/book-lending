import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { login } from '../api/auth';
import { AuthProvider } from './AuthProvider';
import { LoginPage } from './LoginPage';

// Replace the real api module with a fake: tests don't depend on the mock accounts.
vi.mock('../api/auth');

const mockedLogin = vi.mocked(login);

function renderLoginPage() {
  // LoginPage needs a router (useNavigate) and AuthProvider (useAuth) above it.
  return render(
    <MemoryRouter>
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    </MemoryRouter>,
  );
}

async function fillAndSubmit(email: string, password: string) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Email'), email);
  await user.type(screen.getByLabelText('Password'), password);
  await user.click(screen.getByRole('button', { name: 'Sign in' }));
}

describe('LoginPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('shows an error message when the credentials are wrong', async () => {
    mockedLogin.mockRejectedValue(new Error('Invalid email or password'));
    renderLoginPage();

    await fillAndSubmit('member01@example.com', 'wrong');

    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password');
    expect(mockedLogin).toHaveBeenCalledWith('member01@example.com', 'wrong');
  });

  it('hides the error message when the user edits a field', async () => {
    mockedLogin.mockRejectedValue(new Error('Invalid email or password'));
    renderLoginPage();
    await fillAndSubmit('member01@example.com', 'wrong');
    expect(await screen.findByRole('alert')).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText('Password'), 'x');

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
