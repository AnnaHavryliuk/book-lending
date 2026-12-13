import styles from './BookCover.module.css';

const COVER_COLORS = [
  '#3a5c50',
  '#835c31',
  '#414d78',
  '#744059',
  '#486a55',
  '#375b70',
  '#684d85',
  '#525f6e',
];
function colorFor(id: string): string {
  const sum = Array.from(id).reduce((total, char) => total + char.charCodeAt(0), 0);
  return COVER_COLORS[sum % COVER_COLORS.length];
}

export interface BookCoverProps {
  id: string;
  title: string;
}

export function BookCover({ id, title }: BookCoverProps) {
  return (
    <div className={styles.cover} style={{ background: colorFor(id) }} aria-hidden="true">
      {title.trim().charAt(0).toUpperCase()}
    </div>
  );
}
