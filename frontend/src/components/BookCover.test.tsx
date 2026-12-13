import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BookCover } from './BookCover';

describe('BookCover', () => {
  it('shows the first letter of the title in upper case', () => {
    const { container } = render(<BookCover id="b1" title="dune" />);
    expect(container).toHaveTextContent('D');
  });

  it('is hidden from screen readers', () => {
    const { container } = render(<BookCover id="b1" title="Dune" />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('gives the same book the same color every time', () => {
    const first = render(<BookCover id="b3" title="The Hobbit" />).container.firstChild as HTMLElement;
    const second = render(<BookCover id="b3" title="The Hobbit" />).container.firstChild as HTMLElement;
    expect(first.style.background).toBe(second.style.background);
  });
});
