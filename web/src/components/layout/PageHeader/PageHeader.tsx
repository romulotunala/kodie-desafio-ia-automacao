import { ExternalLink } from 'lucide-react';
import { type ReactNode } from 'react';

import styles from './PageHeader.module.scss';

const LINK_ICON_SIZE = 14;

interface PageHeaderProps {
  /** Small label above the title (e.g. "Caso 4.1"). */
  eyebrow?: string;
  title: string;
  description: ReactNode;
  /** Public Swagger URL; shows a link when provided. */
  docsUrl?: string;
}

export function PageHeader({ eyebrow, title, description, docsUrl }: Readonly<PageHeaderProps>) {
  return (
    <header className={styles.root}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      {docsUrl ? (
        <a className={styles.docs} href={docsUrl} target="_blank" rel="noreferrer">
          <span>Documentação da API (Swagger)</span>
          <ExternalLink size={LINK_ICON_SIZE} aria-hidden />
          <span className={styles.newTab}>(abre em nova aba)</span>
        </a>
      ) : null}
    </header>
  );
}
