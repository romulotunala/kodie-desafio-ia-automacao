/** Status tones of the design system (see `--tone-<name>-*` tokens). */
export const TONES = [
  'info',
  'success',
  'warning',
  'danger',
  'critical',
  'neutral',
  'accent',
] as const;
export type Tone = (typeof TONES)[number];
