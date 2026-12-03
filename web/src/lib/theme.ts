export const THEMES = ['light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_STORAGE_KEY = 'loja-aurora-theme';

/**
 * Runs in <head> before the first paint, so the page never flashes the wrong theme.
 * Saved choice wins; otherwise the system preference. If storage is blocked, no
 * data-theme is set and the CSS falls back to `prefers-color-scheme`.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;
