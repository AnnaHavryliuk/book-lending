import type { BookRef } from './book';

export type IsoDateTime = string;

export interface Loan {
  id: string;
  userId: string;
  copyId: string;
  borrowedAt: IsoDateTime;
  dueAt: IsoDateTime;
  returnedAt?: IsoDateTime;
}

export interface LoanSummary {
  id: string;
  book: BookRef;
  borrowedAt: IsoDateTime;
  dueAt: IsoDateTime;
}
