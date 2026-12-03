import clsx from 'clsx';
import { CircleAlert, CircleCheck, Info, type LucideIcon, TriangleAlert } from 'lucide-react';
import { type ReactNode } from 'react';

import styles from './Alert.module.scss';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

const ICON_SIZE = 20;

const ICONS = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
} as const satisfies Record<AlertTone, LucideIcon>;

interface AlertProps {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
  /** E.g. a "Tentar novamente" button. */
  action?: ReactNode;
  className?: string;
}

export function Alert({ tone = 'info', title, children, action, className }: Readonly<AlertProps>) {
  const Icon = ICONS[tone];

  return (
    <div
      className={clsx(styles.root, className)}
      data-tone={tone}
      // Errors interrupt; other tones are announced politely.
      role={tone === 'danger' ? 'alert' : 'status'}
    >
      <Icon className={styles.icon} size={ICON_SIZE} aria-hidden />
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        {children ? <div className={styles.description}>{children}</div> : null}
        {action ? <div className={styles.action}>{action}</div> : null}
      </div>
    </div>
  );
}
