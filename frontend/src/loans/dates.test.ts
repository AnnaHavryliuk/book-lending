import { describe, expect, it } from 'vitest';
import { daysUntil, formatDate } from './dates';

// The tests run in Europe/Kyiv (see vite.config.ts): +02:00 in winter, +03:00 in summer.
describe('formatDate', () => {
  it('formats a date like 26 Nov 2026', () => {
    expect(formatDate('2026-11-26T09:00:00Z')).toBe('26 Nov 2026');
  });

  it('uses the viewer time zone: late evening UTC is already the next day in Kyiv', () => {
    expect(formatDate('2026-12-13T23:47:00Z')).toBe('14 Dec 2026');
  });

  it('gives the same result for the same moment written with an offset', () => {
    expect(formatDate('2026-12-14T01:47:00+02:00')).toBe('14 Dec 2026');
  });
});

describe('daysUntil', () => {
  const now = new Date('2026-12-13T10:00:00Z'); // 12:00 on 13 Dec in Kyiv

  it('is 0 on the same calendar day, whatever the time', () => {
    expect(daysUntil('2026-12-13T08:00:00Z', now)).toBe(0);
    expect(daysUntil('2026-12-13T15:00:00Z', now)).toBe(0);
  });

  it('counts calendar days forwards and backwards', () => {
    expect(daysUntil('2026-12-14T10:00:00Z', now)).toBe(1);
    expect(daysUntil('2026-12-20T10:00:00Z', now)).toBe(7);
    expect(daysUntil('2026-12-12T10:00:00Z', now)).toBe(-1);
  });

  it('counts the day in the viewer time zone, not in UTC', () => {
    // 23:47 UTC on the 13th is 01:47 on the 14th in Kyiv: tomorrow.
    expect(daysUntil('2026-12-13T23:47:00Z', now)).toBe(1);
    expect(daysUntil('2026-12-14T01:47:00+02:00', now)).toBe(1);
  });

  it('stays correct when the clocks change (Kyiv: 25 Oct 2026)', () => {
    expect(daysUntil('2026-10-26T10:00:00Z', new Date('2026-10-24T10:00:00Z'))).toBe(2);
  });
});
