import type { User } from '../types';

export interface UserAccount extends User {
  password: string;
}

const accounts: UserAccount[] = [
  {
    id: 'librarian01',
    email: 'librarian01@example.com',
    name: 'Librarian 01',
    role: 'librarian',
    password: 'Pass_123',
  },
  { id: 'member01', email: 'member01@example.com', name: 'Member 01', role: 'member', password: 'Pass_098' },
];

export async function login(email: string, password: string): Promise<User> {
  const foundAccount = accounts.find((account) => account.email === email);
  if (foundAccount?.password === password) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      id: foundAccount.id,
      email: foundAccount.email,
      name: foundAccount.name,
      role: foundAccount.role,
    };
  }

  throw new Error('Invalid email or password');
}
