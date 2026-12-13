export type PageItem = number | 'ellipsis';

// Which items the pagination row shows: always the first and last page, plus a window of three
// pages around the current one (pushed back inside the range at the edges).
// A gap of one page shows that page, a bigger gap shows an ellipsis.
//   page 1 of 6 -> 1 2 3 … 6      page 3 of 6 -> 1 2 3 4 5 6      page 10 of 20 -> 1 … 9 10 11 … 20
export function getPageItems(current: number, totalPages: number): PageItem[] {
  if (totalPages < 1) {
    return [];
  }

  const windowStart = Math.max(1, Math.min(current - 1, totalPages - 2));
  const windowEnd = Math.min(totalPages, windowStart + 2);

  const pages = new Set([1, totalPages]);
  for (let page = windowStart; page <= windowEnd; page++) {
    pages.add(page);
  }
  const sorted = [...pages].sort((a, b) => a - b);

  const items: PageItem[] = [];
  sorted.forEach((page, index) => {
    const gap = index === 0 ? 0 : page - sorted[index - 1] - 1;
    if (gap === 1) {
      items.push(page - 1);
    } else if (gap > 1) {
      items.push('ellipsis');
    }
    items.push(page);
  });
  return items;
}
