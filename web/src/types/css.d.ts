import 'react';

declare module 'react' {
  /** Allows CSS custom properties in `style` (e.g. `{ '--value': '72%' }`) without casts. */
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
