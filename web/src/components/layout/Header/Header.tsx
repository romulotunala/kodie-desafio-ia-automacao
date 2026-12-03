import { Sparkles } from 'lucide-react';
import Link from 'next/link';

import { Container } from '../Container';
import { ThemeToggle } from '../ThemeToggle';
import styles from './Header.module.scss';
import { HeaderNav } from './HeaderNav';

const LOGO_SIZE = 20;

export function Header() {
  return (
    <header className={styles.root}>
      <Container className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.logo}>
            <Sparkles size={LOGO_SIZE} aria-hidden />
          </span>
          <span>Loja Aurora</span>
        </Link>
        <HeaderNav />
        <ThemeToggle />
      </Container>
    </header>
  );
}
