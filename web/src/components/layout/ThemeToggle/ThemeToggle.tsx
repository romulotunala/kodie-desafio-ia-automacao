'use client';

import { Moon, Sun, SunMoon } from 'lucide-react';
import { useSyncExternalStore } from 'react';

import { type Theme, THEME_STORAGE_KEY } from '@/lib/theme';

import styles from './ThemeToggle.module.scss';

const ICON_SIZE = 18;

/** The theme lives in `<html data-theme>`, set before paint by THEME_INIT_SCRIPT. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => {
    observer.disconnect();
  };
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

/** Unknown on the server: render a neutral button until hydration. */
function getServerTheme(): Theme | null {
  return null;
}

/** Returns false when storage is blocked (e.g. private mode); the theme still applies. */
function saveTheme(theme: Theme): boolean {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);

  if (theme === null) {
    return (
      <button type="button" className={styles.root} aria-label="Alternar tema" disabled>
        <SunMoon size={ICON_SIZE} aria-hidden />
      </button>
    );
  }

  const next: Theme = theme === 'dark' ? 'light' : 'dark';
  const Icon = theme === 'dark' ? Sun : Moon;

  return (
    <button
      type="button"
      className={styles.root}
      aria-label={next === 'dark' ? 'Ativar tema escuro' : 'Ativar tema claro'}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        saveTheme(next);
      }}
    >
      <Icon size={ICON_SIZE} aria-hidden />
    </button>
  );
}
