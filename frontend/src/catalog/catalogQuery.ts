import { isGenre, type BookQuery } from '../types';

export type CatalogQuery = Omit<BookQuery, 'limit' | 'search' | 'availableOnly'> &
  Required<Pick<BookQuery, 'search' | 'availableOnly'>>;

function parsePage(value: string | null): number {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

export function parseCatalogQuery(searchParams: URLSearchParams): CatalogQuery {
  const genre = searchParams.get('genre');
  return {
    page: parsePage(searchParams.get('page')),
    search: searchParams.get('search') ?? '',
    genre: genre && isGenre(genre) ? genre : undefined,
    availableOnly: searchParams.get('availableOnly') === 'true',
  };
}
