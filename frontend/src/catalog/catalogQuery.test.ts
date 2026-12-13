import { describe, expect, it } from 'vitest';
import { parseCatalogQuery } from './catalogQuery';

function parse(search: string) {
  return parseCatalogQuery(new URLSearchParams(search));
}

describe('parseCatalogQuery', () => {
  it('uses defaults for an empty URL', () => {
    expect(parse('')).toEqual({ page: 1, search: '', genre: undefined, availableOnly: false });
  });

  it('reads every param', () => {
    expect(parse('page=3&search=dune&genre=Fantasy&availableOnly=true')).toEqual({
      page: 3,
      search: 'dune',
      genre: 'Fantasy',
      availableOnly: true,
    });
  });

  it.each(['abc', '0', '-2', '1.5', ''])('falls back to page 1 for page=%s', (value) => {
    expect(parse(`page=${value}`).page).toBe(1);
  });

  it('ignores an unknown genre', () => {
    expect(parse('genre=Nonsense').genre).toBeUndefined();
  });

  it('treats anything but "true" as not available only', () => {
    expect(parse('availableOnly=false').availableOnly).toBe(false);
    expect(parse('availableOnly=1').availableOnly).toBe(false);
  });
});
