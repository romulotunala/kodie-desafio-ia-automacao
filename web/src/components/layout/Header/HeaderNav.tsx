'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { CASE_LINKS } from '@/lib/navigation';

import styles from './Header.module.scss';

/** Client only for `usePathname` (highlights the current case). */
export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Casos de uso">
      <ul className={styles.navList}>
        {CASE_LINKS.map(({ href, label, available }) => (
          <li key={href}>
            {available ? (
              <Link
                href={href}
                className={styles.navLink}
                aria-current={pathname.startsWith(href) ? 'page' : undefined}
              >
                {label}
              </Link>
            ) : (
              <span className={styles.navSoon}>
                {label} <span className={styles.soonTag}>em breve</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
