import type { Author, BookCopy, BookDetails, BookQuery, BookRef, BookSummary, Genre, PagedResult } from '../types';

const austen: Author = { id: 'a1', name: 'Jane Austen' };
const herbert: Author = { id: 'a2', name: 'Frank Herbert' };
const tolkien: Author = { id: 'a3', name: 'J.R.R. Tolkien' };
const huxley: Author = { id: 'a4', name: 'Aldous Huxley' };
const harari: Author = { id: 'a5', name: 'Yuval Noah Harari' };
const martin: Author = { id: 'a6', name: 'Robert C. Martin' };
const gibson: Author = { id: 'a7', name: 'William Gibson' };

const authorsByName = new Map<string, Author>(
  [austen, herbert, tolkien, huxley, harari, martin, gibson].map((author) => [author.name, author]),
);

function authorNamed(name: string): Author {
  let author = authorsByName.get(name);
  if (!author) {
    author = { id: `a${authorsByName.size + 1}`, name };
    authorsByName.set(name, author);
  }
  return author;
}

function makeCopies(bookId: string, total: number, available: number): BookCopy[] {
  return Array.from({ length: total }, (_, i) => ({
    id: `${bookId}-copy${i + 1}`,
    bookId,
    status: i < available ? 'available' : 'borrowed',
  }));
}

type BookRecord = Omit<BookDetails, 'totalCopies' | 'availableCopies'>;
const baseBooks: BookRecord[] = [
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
const moreBooks: [title: string, author: string, genre: Genre][] = [
  ['Jane Eyre', 'Charlotte Brontë', 'Classic'],
  ['Wuthering Heights', 'Emily Brontë', 'Classic'],
  ['Great Expectations', 'Charles Dickens', 'Classic'],
  ['Oliver Twist', 'Charles Dickens', 'Classic'],
  ['Moby-Dick', 'Herman Melville', 'Classic'],
  ['1984', 'George Orwell', 'Classic'],
  ['Animal Farm', 'George Orwell', 'Classic'],
  ['Frankenstein', 'Mary Shelley', 'Classic'],
  ['Dracula', 'Bram Stoker', 'Classic'],
  ['The Great Gatsby', 'F. Scott Fitzgerald', 'Classic'],
  ['Persuasion', 'Jane Austen', 'Classic'],
  ['Middlemarch', 'George Eliot', 'Classic'],
  ['Foundation', 'Isaac Asimov', 'Science fiction'],
  ['I, Robot', 'Isaac Asimov', 'Science fiction'],
  ['The Left Hand of Darkness', 'Ursula K. Le Guin', 'Science fiction'],
  ['Dune Messiah', 'Frank Herbert', 'Science fiction'],
  ['Snow Crash', 'Neal Stephenson', 'Science fiction'],
  ['Fahrenheit 451', 'Ray Bradbury', 'Science fiction'],
  ['The Martian', 'Andy Weir', 'Science fiction'],
  ['Hyperion', 'Dan Simmons', 'Science fiction'],
  ["Ender's Game", 'Orson Scott Card', 'Science fiction'],
  ['Solaris', 'Stanisław Lem', 'Science fiction'],
  ['The Fellowship of the Ring', 'J.R.R. Tolkien', 'Fantasy'],
  ['The Two Towers', 'J.R.R. Tolkien', 'Fantasy'],
  ['A Wizard of Earthsea', 'Ursula K. Le Guin', 'Fantasy'],
  ['The Name of the Wind', 'Patrick Rothfuss', 'Fantasy'],
  ['American Gods', 'Neil Gaiman', 'Fantasy'],
  ['Coraline', 'Neil Gaiman', 'Fantasy'],
  ['The Lion, the Witch and the Wardrobe', 'C.S. Lewis', 'Fantasy'],
  ['Mistborn', 'Brandon Sanderson', 'Fantasy'],
  ['The Way of Kings', 'Brandon Sanderson', 'Fantasy'],
  ['Homo Deus', 'Yuval Noah Harari', 'Non-fiction'],
  ['The Pragmatic Programmer', 'Andrew Hunt', 'Non-fiction'],
  ['Refactoring', 'Martin Fowler', 'Non-fiction'],
  ['Thinking, Fast and Slow', 'Daniel Kahneman', 'Non-fiction'],
  ['A Brief History of Time', 'Stephen Hawking', 'Non-fiction'],
  ['Educated', 'Tara Westover', 'Non-fiction'],
  ['The Selfish Gene', 'Richard Dawkins', 'Non-fiction'],
  ['Guns, Germs, and Steel', 'Jared Diamond', 'Non-fiction'],
  ['Cosmos', 'Carl Sagan', 'Non-fiction'],
];
const generatedBooks: BookRecord[] = moreBooks.map(([title, authorName, genre], i) => {
  const id = `b${baseBooks.length + i + 1}`;
  const total = 1 + (i % 3);
  const available = (i * 5) % (total + 1);
  return {
    id,
    title,
    author: authorNamed(authorName),
    genre,
    isbn: i % 4 === 3 ? undefined : `9781${String(100000000 + i).padStart(9, '0')}`,
    description: `${title} by ${authorName}.`,
    copies: makeCopies(id, total, available),
  };
});
const books: BookRecord[] = [...baseBooks, ...generatedBooks];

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

export function findBookRef(id: string): BookRef {
  const book = books.find((record) => record.id === id);
  if (!book) throw new Error(`Unknown book in the mock data: ${id}`);
  return { id: book.id, title: book.title, author: book.author };
}

export async function getBooks(query: BookQuery): Promise<PagedResult<BookSummary>> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const search = query.search?.trim().toLowerCase();
  const matching = books
    .map(toSummary)
    .filter(
      (book) => !search || book.title.toLowerCase().includes(search) || book.author.name.toLowerCase().includes(search),
    )
    .filter((book) => !query.genre || book.genre === query.genre)
    .filter((book) => !query.availableOnly || book.availableCopies > 0);

  const start = (query.page - 1) * query.limit;
  return { items: matching.slice(start, start + query.limit), total: matching.length };
}
