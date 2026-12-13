import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Pagination } from './Pagination';

function renderPagination(page: number, total = 48, onPageChange = vi.fn()) {
  render(<Pagination label="books" page={page} pageSize={8} total={total} onPageChange={onPageChange} />);
  return onPageChange;
}

describe('Pagination', () => {
  it('is a labelled navigation landmark', () => {
    renderPagination(1);
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
  });

  it('shows which items are on the page', () => {
    renderPagination(2);
    expect(screen.getByText('Showing 9-16 of 48 books')).toBeInTheDocument();
  });

  it('shows a shorter range on the last page', () => {
    renderPagination(3, 20);
    expect(screen.getByText('Showing 17-20 of 20 books')).toBeInTheDocument();
  });

  it('marks only the current page', () => {
    renderPagination(1);
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Page 2' })).not.toHaveAttribute('aria-current');
  });

  it('disables Previous on the first page', () => {
    renderPagination(1);
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled();
  });

  it('disables Next on the last page', () => {
    renderPagination(6);
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeEnabled();
  });

  it('goes to the next and previous page', async () => {
    const onPageChange = renderPagination(3);
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onPageChange).toHaveBeenLastCalledWith(4);
    await userEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(onPageChange).toHaveBeenLastCalledWith(2);
  });

  it('goes to a clicked page number', async () => {
    const onPageChange = renderPagination(1);
    await userEvent.click(screen.getByRole('button', { name: 'Page 3' }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('shows an ellipsis that is not a button', () => {
    renderPagination(1);
    expect(screen.getAllByRole('button', { name: /^Page \d+$/ })).toHaveLength(4);
    expect(screen.getByText('…')).toBeInTheDocument();
  });
});
