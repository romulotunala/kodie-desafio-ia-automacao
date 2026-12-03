import clsx from 'clsx';
import { useId } from 'react';

import { type Tone } from '../tone';
import styles from './ConfidenceMeter.module.scss';

/** Up to this, the value deserves a human look (the API caps spam/ambiguous messages here). */
export const LOW_CONFIDENCE = 0.5;
export const HIGH_CONFIDENCE = 0.8;
const PERCENT = 100;

interface ConfidenceMeterProps {
  /** From 0 to 1. Values outside the range are clamped. */
  value: number;
  label?: string;
  className?: string;
}

function toneFor(value: number): Tone {
  if (value <= LOW_CONFIDENCE) {
    return 'warning';
  }
  return value >= HIGH_CONFIDENCE ? 'success' : 'info';
}

export function ConfidenceMeter({
  value,
  label = 'Confiança',
  className,
}: Readonly<ConfidenceMeterProps>) {
  const labelId = useId();
  const clamped = Math.min(Math.max(value, 0), 1);
  const percent = Math.round(clamped * PERCENT);

  return (
    <div className={clsx(styles.root, className)} data-tone={toneFor(clamped)}>
      <div className={styles.header}>
        <span id={labelId} className={styles.label}>
          {label}
        </span>
        <span className={styles.value}>{percent}%</span>
      </div>
      <div
        role="meter"
        className={styles.track}
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={PERCENT}
        aria-valuenow={percent}
        aria-valuetext={`${percent}%`}
        style={{ '--value': `${percent}%` }}
      >
        <span className={styles.fill} />
      </div>
    </div>
  );
}
