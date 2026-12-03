import clsx from 'clsx';

import styles from './Skeleton.module.scss';

export type SkeletonShape = 'text' | 'block' | 'pill';

interface SkeletonProps {
  shape?: SkeletonShape;
  /** Any CSS length (e.g. '60%', '8rem'). Defaults to the full width. */
  width?: string;
  height?: string;
  className?: string;
}

/** Decorative placeholder: the loading state is announced by the parent region. */
export function Skeleton({ shape = 'text', width, height, className }: Readonly<SkeletonProps>) {
  return (
    <span
      className={clsx(styles.root, className)}
      data-shape={shape}
      style={{ '--skeleton-width': width, '--skeleton-height': height }}
      aria-hidden
    />
  );
}
