import styles from './StatusPill.module.css';

export type StatusPillVariant = 'success' | 'warning' | 'danger';

export interface StatusPillProps {
  label: string;
  variant: StatusPillVariant;
}

export function StatusPill({ label, variant }: StatusPillProps) {
  return (
    <span className={`${styles.pill} ${styles[variant]}`}>{label}</span>
  );
}
