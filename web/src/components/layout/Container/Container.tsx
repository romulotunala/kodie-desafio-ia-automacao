import clsx from 'clsx';
import { type ComponentPropsWithRef } from 'react';

import styles from './Container.module.scss';

/** Centers the content with the max page width and side padding. */
export function Container({ className, ...rest }: ComponentPropsWithRef<'div'>) {
  return <div className={clsx(styles.root, className)} {...rest} />;
}
