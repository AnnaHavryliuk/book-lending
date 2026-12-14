import { describe, expect, it } from 'vitest';
import { getLoanStatus } from './loanStatus';

// 12:00 on 13 Dec 2026 in Kyiv (see vite.config.ts).
const now = new Date('2026-12-13T10:00:00Z');

describe('getLoanStatus', () => {
  it('is overdue, with the days late, when the due date is in a past day', () => {
    expect(getLoanStatus('2026-12-06T10:00:00Z', now)).toEqual({ label: 'Overdue by 7 days', variant: 'danger' });
  });

  it('uses the singular for one day late', () => {
    expect(getLoanStatus('2026-12-12T10:00:00Z', now).label).toBe('Overdue by 1 day');
  });

  it('is overdue without a day count when it was due earlier today', () => {
    expect(getLoanStatus('2026-12-13T08:00:00Z', now)).toEqual({ label: 'Overdue', variant: 'danger' });
  });

  it('is due today, still not overdue, when the due time is later today', () => {
    expect(getLoanStatus('2026-12-13T15:00:00Z', now)).toEqual({ label: 'Due today', variant: 'warning' });
  });

  it('uses the singular for one day left', () => {
    expect(getLoanStatus('2026-12-14T10:00:00Z', now)).toEqual({ label: 'Due in 1 day', variant: 'warning' });
  });

  it('is due soon up to and including 7 days', () => {
    expect(getLoanStatus('2026-12-20T10:00:00Z', now)).toEqual({ label: 'Due in 7 days', variant: 'warning' });
  });

  it('is fine from 8 days on', () => {
    expect(getLoanStatus('2026-12-21T10:00:00Z', now)).toEqual({ label: 'Due in 8 days', variant: 'success' });
    expect(getLoanStatus('2026-12-25T10:00:00Z', now)).toEqual({ label: 'Due in 12 days', variant: 'success' });
  });

  it('counts the day in the viewer time zone', () => {
    // 23:47 UTC on the 13th is already the 14th in Kyiv: due tomorrow.
    expect(getLoanStatus('2026-12-13T23:47:00Z', now).label).toBe('Due in 1 day');
    expect(getLoanStatus('2026-12-14T01:47:00+02:00', now).label).toBe('Due in 1 day');
  });

  it('counts calendar days across a daylight saving change', () => {
    expect(getLoanStatus('2026-10-26T10:00:00Z', new Date('2026-10-24T10:00:00Z')).label).toBe('Due in 2 days');
  });
});
