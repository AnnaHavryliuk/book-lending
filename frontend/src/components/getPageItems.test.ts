import { describe, expect, it } from 'vitest';
import { getPageItems } from './getPageItems';

describe('getPageItems', () => {
  it('returns nothing when there are no pages', () => {
    expect(getPageItems(1, 0)).toEqual([]);
  });

  it('returns a single page', () => {
    expect(getPageItems(1, 1)).toEqual([1]);
  });

  it('shows every page when there are few', () => {
    expect(getPageItems(3, 6)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('adds an ellipsis before the last page near the start', () => {
    expect(getPageItems(1, 6)).toEqual([1, 2, 3, 'ellipsis', 6]);
  });

  it('adds an ellipsis after the first page near the end', () => {
    expect(getPageItems(6, 6)).toEqual([1, 'ellipsis', 4, 5, 6]);
  });

  it('adds ellipses on both sides in the middle', () => {
    expect(getPageItems(10, 20)).toEqual([1, 'ellipsis', 9, 10, 11, 'ellipsis', 20]);
  });
});
