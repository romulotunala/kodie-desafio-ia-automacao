import clsx from 'clsx';
import { type LucideIcon } from 'lucide-react';
import { type ReactNode } from 'react';

import { type Tone } from '../tone';
import styles from './Badge.module.scss';

export type BadgeVariant = 'soft' | 'outline' | 'solid';

const ICON_SIZE = 14;

interface BadgeProps {
  tone?: Tone;
  variant?: BadgeVariant;
  icon?: LucideIcon;
  className?: string;
  /** Always text: color is never the only signal. */
  children: ReactNode;
}

export function Badge({
  tone = 'neutral',
  variant = 'soft',
  icon: Icon,
  className,
  children,
}: Readonly<BadgeProps>) {
  return (
    <span className={clsx(styles.root, className)} data-tone={tone} data-variant={variant}>
      {Icon ? <Icon size={ICON_SIZE} aria-hidden /> : null}
      {children}
    </span>
  );
}
