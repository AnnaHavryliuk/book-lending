export type BookCopyStatus = 'available' | 'borrowed';

export interface BookCopy {
  id: string;
  bookId: string;
  status: BookCopyStatus;
}
