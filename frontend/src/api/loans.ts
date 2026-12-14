import type { IsoDateTime, LoanSummary } from '../types';
import { findBookRef } from './books';

const DAY_MS = 24 * 60 * 60 * 1000;

// Dates are relative to now, so the sample loans stay overdue / due soon / due later whenever the app is opened.
function daysFromNow(days: number): IsoDateTime {
  return new Date(Date.now() + days * DAY_MS).toISOString();
}

function currentLoansFor(userId: string): LoanSummary[] {
  if (userId !== 'member01') return [];
  return [
    {
      id: 'l1',
      book: findBookRef('b5'), // Sapiens
      borrowedAt: daysFromNow(-21),
      dueAt: daysFromNow(-7),
    },
    {
      id: 'l2',
      book: findBookRef('b3'), // The Hobbit
      borrowedAt: daysFromNow(-7),
      dueAt: daysFromNow(7),
    },
    {
      id: 'l3',
      book: findBookRef('b6'), // Clean Code
      borrowedAt: daysFromNow(-2),
      dueAt: daysFromNow(12),
    },
  ];
}

export async function getMyLoans(userId: string): Promise<LoanSummary[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return currentLoansFor(userId).sort((a, b) => a.dueAt.localeCompare(b.dueAt));
}
