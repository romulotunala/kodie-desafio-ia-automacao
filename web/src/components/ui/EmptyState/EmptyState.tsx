import clsx from 'clsx';
import { type LucideIcon } from 'lucide-react';
import { type ReactNode } from 'react';

import styles from './EmptyState.module.scss';

const ICON_SIZE = 28;

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: Readonly<EmptyStateProps>) {
  return (
    <div className={clsx(styles.root, className)}>
      <span className={styles.icon}>
        <Icon size={ICON_SIZE} aria-hidden />
      </span>
      <p className={styles.title}>{title}</p>
      {description ? <div className={styles.description}>{description}</div> : null}
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
