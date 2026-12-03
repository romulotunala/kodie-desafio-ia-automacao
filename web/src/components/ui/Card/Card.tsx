import clsx from 'clsx';
import { type ComponentPropsWithRef } from 'react';

import styles from './Card.module.scss';

type DivProps = ComponentPropsWithRef<'div'>;

function CardRoot({ className, ...rest }: Readonly<DivProps>) {
  return <div className={clsx(styles.root, className)} {...rest} />;
}

function CardHeader({ className, ...rest }: Readonly<DivProps>) {
  return <div className={clsx(styles.header, className)} {...rest} />;
}

function CardBody({ className, ...rest }: Readonly<DivProps>) {
  return <div className={clsx(styles.body, className)} {...rest} />;
}

function CardFooter({ className, ...rest }: Readonly<DivProps>) {
  return <div className={clsx(styles.footer, className)} {...rest} />;
}

/** Standard surface: `<Card><Card.Header/><Card.Body/><Card.Footer/></Card>`. */
export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
});
