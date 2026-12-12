import { useState, type ReactNode } from 'react';
import { login as apiLogin } from '../api/auth';
import type { User } from '../types';
import { AuthContext } from './AuthContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  async function login(email: string, password: string) {
    setUser(await apiLogin(email, password));
  }

  function logout() {
    setUser(null);
  }

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>;
}
