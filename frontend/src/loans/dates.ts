import type { IsoDateTime } from '../types';

const DAY_MS = 24 * 60 * 60 * 1000;

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// "2026-11-26T09:00:00Z" -> "26 Nov 2026", in the viewer's time zone.
export function formatDate(iso: IsoDateTime): string {
  return dateFormat.format(new Date(iso));
}

// The calendar day of a moment in the viewer's time zone, as a whole number.
// Counting calendar days (not 24-hour periods) keeps it correct across daylight saving changes.
function localDayNumber(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS;
}

// Calendar days from `now` to `iso` in the viewer's time zone: 0 = same day, 1 = tomorrow, -1 = yesterday.
export function daysUntil(iso: IsoDateTime, now: Date): number {
  return localDayNumber(new Date(iso)) - localDayNumber(now);
}
