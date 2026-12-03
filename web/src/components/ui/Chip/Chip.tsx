import clsx from 'clsx';
import { type LucideIcon } from 'lucide-react';
import { type ComponentPropsWithRef } from 'react';

import styles from './Chip.module.scss';

const ICON_SIZE = 14;

interface ChipProps extends Omit<ComponentPropsWithRef<'button'>, 'type'> {
  icon?: LucideIcon;
}

/** Small clickable shortcut (e.g. a ready-made example). */
export function Chip({ icon: Icon, className, children, ...rest }: Readonly<ChipProps>) {
  return (
    <button type="button" className={clsx(styles.root, className)} {...rest}>
      {Icon ? <Icon size={ICON_SIZE} aria-hidden /> : null}
      {children}
    </button>
  );
}
