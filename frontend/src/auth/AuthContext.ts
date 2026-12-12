import { createContext } from 'react';
import type { User } from '../types';

export interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

// null default = "no provider above this component"; useAuth() turns that into an error.
export const AuthContext = createContext<AuthContextValue | null>(null);
