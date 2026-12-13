import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Genre } from '../types';
import { CatalogFilters } from './CatalogFilters';

function renderFilters(genre?: Genre, availableOnly = false) {
  const onGenreChange = vi.fn();
  const onAvailableOnlyChange = vi.fn();
  render(
    <CatalogFilters
      search=""
      onSearchChange={vi.fn()}
      genre={genre}
      onGenreChange={onGenreChange}
      availableOnly={availableOnly}
      onAvailableOnlyChange={onAvailableOnlyChange}
    />,
  );
  return { onGenreChange, onAvailableOnlyChange };
}

describe('CatalogFilters genre', () => {
  it('lists all genres and an All genres option', () => {
    renderFilters();
    const options = screen.getAllByRole('option').map((option) => option.textContent);
    expect(options).toEqual(['All genres', 'Classic', 'Science fiction', 'Fantasy', 'Non-fiction']);
  });

  it('shows the selected genre', () => {
    renderFilters('Fantasy');
    expect(screen.getByRole('combobox', { name: 'Genre' })).toHaveValue('Fantasy');
  });

  it('shows All genres when no genre is selected', () => {
    renderFilters();
    expect(screen.getByRole('combobox', { name: 'Genre' })).toHaveValue('');
  });

  it('reports the chosen genre', async () => {
    const { onGenreChange } = renderFilters();
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Genre' }), 'Classic');
    expect(onGenreChange).toHaveBeenCalledWith('Classic');
  });

  it('reports undefined when All genres is chosen', async () => {
    const { onGenreChange } = renderFilters('Classic');
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Genre' }), 'All genres');
    expect(onGenreChange).toHaveBeenCalledWith(undefined);
  });
});

describe('CatalogFilters available only', () => {
  it('reflects the current value', () => {
    renderFilters(undefined, true);
    expect(screen.getByRole('checkbox', { name: 'Available only' })).toBeChecked();
  });

  it('reports the new value when clicked', async () => {
    const { onAvailableOnlyChange } = renderFilters();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Available only' }));
    expect(onAvailableOnlyChange).toHaveBeenCalledWith(true);
  });
});
