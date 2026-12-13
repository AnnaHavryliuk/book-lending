import type { Author, BookCopy, BookDetails, BookSummary } from '../types';

const austen: Author = { id: 'a1', name: 'Jane Austen' };
const herbert: Author = { id: 'a2', name: 'Frank Herbert' };
const tolkien: Author = { id: 'a3', name: 'J.R.R. Tolkien' };
const huxley: Author = { id: 'a4', name: 'Aldous Huxley' };
const harari: Author = { id: 'a5', name: 'Yuval Noah Harari' };
const martin: Author = { id: 'a6', name: 'Robert C. Martin' };
const gibson: Author = { id: 'a7', name: 'William Gibson' };

function makeCopies(bookId: string, total: number, available: number): BookCopy[] {
  return Array.from({ length: total }, (_, i) => ({
    id: `${bookId}-copy${i + 1}`,
    bookId,
    status: i < available ? 'available' : 'borrowed',
  }));
}
type BookRecord = Omit<BookDetails, 'totalCopies' | 'availableCopies'>;
const books: BookRecord[] = [
  {
    id: 'b1',
    title: 'Pride and Prejudice',
    author: austen,
    genre: 'Classic',
    isbn: '9780141439518',
    description: 'Elizabeth Bennet navigates manners, money and misjudgements in Regency England.',
    copies: makeCopies('b1', 3, 2),
  },
  {
    id: 'b2',
    title: 'Dune',
    author: herbert,
    genre: 'Science fiction',
    isbn: '9780441172719',
    description: 'A young noble inherits a desert planet that holds the most valuable substance in the universe.',
    copies: makeCopies('b2', 2, 0),
  },
  {
    id: 'b3',
    title: 'The Hobbit',
    author: tolkien,
    genre: 'Fantasy',
    isbn: '9780547928227',
    description: 'Bilbo Baggins leaves his quiet hobbit-hole to help a band of dwarves reclaim their treasure.',
    copies: makeCopies('b3', 2, 1),
  },
  {
    id: 'b4',
    title: 'Brave New World',
    author: huxley,
    genre: 'Classic',
    isbn: '9780060850524',
    description: 'An engineered, comfortable society and the one man who refuses to fit in.',
    copies: makeCopies('b4', 3, 3),
  },
  {
    id: 'b5',
    title: 'Sapiens',
    author: harari,
    genre: 'Non-fiction',
    isbn: '9780062316110',
    description: 'A brief history of humankind, from the first humans to the present day.',
    copies: makeCopies('b5', 1, 0),
  },
  {
    id: 'b6',
    title: 'Clean Code',
    author: martin,
    genre: 'Non-fiction',
    description: 'A handbook of agile software craftsmanship.',
    copies: makeCopies('b6', 2, 1),
  },
  {
    id: 'b7',
    title: 'Emma',
    author: austen,
    genre: 'Classic',
    isbn: '9780141439587',
    description: 'A well-meaning matchmaker learns that she does not understand other people as well as she thinks.',
    copies: makeCopies('b7', 2, 2),
  },
  {
    id: 'b8',
    title: 'Neuromancer',
    author: gibson,
    genre: 'Science fiction',
    isbn: '9780441569595',
    description: 'A washed-up hacker is hired for one last job in cyberspace.',
    copies: makeCopies('b8', 1, 0),
  },
];

function toSummary(book: BookRecord): BookSummary {
  return {
    id: book.id,
    title: book.title,
    author: book.author,
    genre: book.genre,
    totalCopies: book.copies.length,
    availableCopies: book.copies.filter((copy) => copy.status === 'available').length,
  };
}
export async function getBooks(): Promise<BookSummary[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return books.map(toSummary);
}
