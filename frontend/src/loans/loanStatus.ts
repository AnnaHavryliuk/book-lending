import { daysUntil } from './dates';
import type { StatusPillVariant } from '../components/StatusPill';
import type { IsoDateTime } from '../types';

export const DUE_SOON_DAYS = 7;

export interface LoanStatus {
  label: string;
  variant: StatusPillVariant;
}

function days(count: number): string {
  return count === 1 ? '1 day' : `${count} days`;
}

export function getLoanStatus(dueAt: IsoDateTime, now: Date): LoanStatus {
  const daysLeft = daysUntil(dueAt, now);

  if (new Date(dueAt).getTime() < now.getTime()) {
    return { label: daysLeft < 0 ? `Overdue by ${days(-daysLeft)}` : 'Overdue', variant: 'danger' };
  }
  if (daysLeft === 0) {
    return { label: 'Due today', variant: 'warning' };
  }
  return { label: `Due in ${days(daysLeft)}`, variant: daysLeft <= DUE_SOON_DAYS ? 'warning' : 'success' };
}
