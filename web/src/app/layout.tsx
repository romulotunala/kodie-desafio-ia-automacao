import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { type ReactNode } from 'react';

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { THEME_INIT_SCRIPT } from '@/lib/theme';

import '@/styles/globals.scss';
import styles from './layout.module.scss';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'Loja Aurora — Atendimento com IA',
    template: '%s · Loja Aurora',
  },
  description:
    'Classificação de mensagens de clientes com IA: Next.js, n8n, API Express, Google Gemini e Google Sheets.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // data-theme is set by the inline script before hydration.
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className={styles.skipLink}>
          Pular para o conteúdo
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
