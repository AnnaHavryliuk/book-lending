import type { Author } from './author';
import type { BookCopy } from './book-copy';

export const GENRES = ['Classic', 'Science fiction', 'Fantasy', 'Non-fiction'] as const;
export type Genre = (typeof GENRES)[number];

export function isGenre(value: string): value is Genre {
  return (GENRES as readonly string[]).includes(value);
}

export interface BookSummary {
  id: string;
  title: string;
  author: Author;
  genre: Genre;
  totalCopies: number;
  availableCopies: number;
}

export type BookRef = Pick<BookSummary, 'id' | 'title' | 'author'>;

export interface BookQuery {
  page: number;
  limit: number;
  search?: string;
  genre?: Genre;
  availableOnly?: boolean;
}

export interface BookDetails extends BookSummary {
  isbn?: string;
  description: string;
  copies: BookCopy[];
}
