import clsx from 'clsx';
import { type LucideIcon } from 'lucide-react';
import { type ComponentPropsWithRef } from 'react';

import { Spinner } from '../Spinner';
import styles from './Button.module.scss';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md';

const ICON_SIZE = 16;

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Disables the button and shows a spinner, keeping the button width. */
  loading?: boolean;
  iconLeft?: LucideIcon;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  iconLeft: IconLeft,
  type = 'button',
  disabled,
  className,
  children,
  ...rest
}: Readonly<ButtonProps>) {
  return (
    <button
      type={type}
      className={clsx(styles.root, className)}
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      disabled={disabled === true || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      <span className={styles.content}>
        {IconLeft ? <IconLeft size={ICON_SIZE} aria-hidden /> : null}
        {children}
      </span>
      {loading ? (
        <span className={styles.spinner}>
          <Spinner size="sm" label={null} />
        </span>
      ) : null}
    </button>
  );
}
