import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { LoanSummary } from '../types';
import { LoansTable } from './LoansTable';

// 12:00 on 13 Dec 2026 in Kyiv (the tests run in that time zone, see vite.config.ts).
const now = new Date('2026-12-13T10:00:00Z');

const loans: LoanSummary[] = [
  {
    id: 'l1',
    book: { id: 'b5', title: 'Sapiens', author: { id: 'a5', name: 'Yuval Noah Harari' } },
    borrowedAt: '2026-11-22T10:00:00Z',
    dueAt: '2026-12-06T10:00:00Z',
  },
  {
    id: 'l2',
    book: { id: 'b3', title: 'The Hobbit', author: { id: 'a3', name: 'J.R.R. Tolkien' } },
    borrowedAt: '2026-12-06T10:00:00Z',
    dueAt: '2026-12-20T10:00:00Z',
  },
  {
    id: 'l3',
    book: { id: 'b6', title: 'Clean Code', author: { id: 'a6', name: 'Robert C. Martin' } },
    borrowedAt: '2026-12-11T10:00:00Z',
    dueAt: '2026-12-25T10:00:00Z',
  },
];

describe('LoansTable', () => {
  it('is a table with column headers', () => {
    render(<LoansTable loans={loans} now={now} />);
    const table = screen.getByRole('table', { name: 'Current loans' });
    const headers = within(table)
      .getAllByRole('columnheader')
      .map((header) => header.textContent);
    expect(headers).toEqual(['Book', 'Borrowed', 'Due back', 'Status']);
  });

  it('shows a row per loan', () => {
    render(<LoansTable loans={loans} now={now} />);
    // one header row plus three loans
    expect(screen.getAllByRole('row')).toHaveLength(4);
  });

  it('shows the book title and author, the dates and the status of a loan', () => {
    render(<LoansTable loans={loans} now={now} />);
    const row = screen.getByRole('row', { name: /Sapiens/ });
    expect(within(row).getByText('Sapiens')).toBeInTheDocument();
    expect(within(row).getByText('Yuval Noah Harari')).toBeInTheDocument();
    expect(within(row).getByText('22 Nov 2026')).toBeInTheDocument();
    expect(within(row).getByText('6 Dec 2026')).toBeInTheDocument();
    expect(within(row).getByText('Overdue by 7 days')).toBeInTheDocument();
  });

  it('shows the due soon and due later statuses', () => {
    render(<LoansTable loans={loans} now={now} />);
    expect(screen.getByText('Due in 7 days')).toBeInTheDocument();
    expect(screen.getByText('Due in 12 days')).toBeInTheDocument();
  });
});
