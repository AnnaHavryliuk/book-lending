import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useDocumentTitle } from './useDocumentTitle';

describe('useDocumentTitle', () => {
  it('sets the title with the site name', () => {
    renderHook(() => useDocumentTitle('My loans'));

    expect(document.title).toBe('My loans · Book Lending');
  });

  it('updates the title when it changes', () => {
    const { rerender } = renderHook(({ title }) => useDocumentTitle(title), {
      initialProps: { title: 'Catalog' },
    });
    rerender({ title: 'Sign in' });

    expect(document.title).toBe('Sign in · Book Lending');
  });
});
