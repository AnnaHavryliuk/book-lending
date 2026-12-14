import { useId, useState } from 'react';
import { useDebouncedCallback } from '../hooks/useDebouncedCallback';
import { GENRES, isGenre, type Genre } from '../types';
import styles from './CatalogFilters.module.css';

interface FiltersProps {
  search: string;
  onSearchChange: (search: string) => void;
  genre: Genre | undefined;
  onGenreChange: (genre: Genre | undefined) => void;
  availableOnly: boolean;
  onAvailableOnlyChange: (availableOnly: boolean) => void;
}

const SEARCH_DELAY_MS = 300;

export function CatalogFilters({
  search,
  onSearchChange,
  genre,
  onGenreChange,
  availableOnly,
  onAvailableOnlyChange,
}: FiltersProps) {
  const searchId = useId();
  const genreId = useId();
  const [text, setText] = useState(search);
  // The URL can change without typing (the Catalog link, Back): then show the new value.
  const [prevSearch, setPrevSearch] = useState(search);
  if (search !== prevSearch) {
    setPrevSearch(search);
    if (search !== text) {
      setText(search);
    }
  }
  const notifySearchChange = useDebouncedCallback(onSearchChange, SEARCH_DELAY_MS);

  return (
    <div className={styles.filters}>
      <div className={`${styles.field} ${styles.search}`}>
        <label htmlFor={searchId}>Search</label>
        <input
          id={searchId}
          type="search"
          placeholder="Search by title or author"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            notifySearchChange(e.target.value);
          }}
        />
      </div>

      <div className={`${styles.field} ${styles.genre}`}>
        <label htmlFor={genreId}>Genre</label>
        <select
          id={genreId}
          value={genre ?? ''}
          onChange={(e) => {
            const value = e.target.value;
            onGenreChange(isGenre(value) ? value : undefined);
          }}
        >
          <option value="">All genres</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={availableOnly}
          onChange={(e) => {
            onAvailableOnlyChange(e.target.checked);
          }}
        />
        Available only
      </label>
    </div>
  );
}
