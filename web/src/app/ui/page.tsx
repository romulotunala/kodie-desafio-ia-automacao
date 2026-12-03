import type { Metadata } from 'next';

import { DesignSystemShowcase } from '@/components/design-system/DesignSystemShowcase';
import { Container } from '@/components/layout/Container';
import { PageHeader } from '@/components/layout/PageHeader';
import { THEMES } from '@/lib/theme';

import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Design system',
  robots: { index: false },
};

const THEME_LABELS = { light: 'Tema claro', dark: 'Tema escuro' } as const;

export default function DesignSystemPage() {
  return (
    <Container>
      <PageHeader
        eyebrow="Referência"
        title="Design system"
        description="Todos os componentes de interface e suas variantes, lado a lado nos dois temas."
      />
      <div className={styles.themes}>
        {THEMES.map((theme) => (
          <section
            key={theme}
            className={styles.theme}
            data-theme={theme}
            aria-labelledby={`theme-${theme}`}
          >
            <h2 id={`theme-${theme}`} className={styles.themeTitle}>
              {THEME_LABELS[theme]}
            </h2>
            <DesignSystemShowcase idPrefix={theme} />
          </section>
        ))}
      </div>
    </Container>
  );
}
