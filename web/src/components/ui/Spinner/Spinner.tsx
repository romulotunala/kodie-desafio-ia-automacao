import clsx from 'clsx';

import styles from './Spinner.module.scss';

export type SpinnerSize = 'sm' | 'md' | 'lg';

interface SpinnerProps {
  size?: SpinnerSize;
  /** Announced to screen readers. Pass `null` when the parent already announces the state. */
  label?: string | null;
  className?: string;
}

export function Spinner({ size = 'md', label = 'Carregando', className }: Readonly<SpinnerProps>) {
  if (label === null) {
    return <span className={clsx(styles.root, className)} data-size={size} aria-hidden />;
  }

  return (
    <span className={clsx(styles.root, className)} data-size={size} role="status">
      <span className={styles.label}>{label}</span>
    </span>
  );
}
