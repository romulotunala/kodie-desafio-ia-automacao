import { type ComponentPropsWithRef } from 'react';

import { Field, useFieldIds } from '../Field';
import styles from './Textarea.module.scss';

/** From this share of `maxLength` on, the counter switches to the warning tone. */
const COUNTER_WARNING_RATIO = 0.9;

type CounterState = 'ok' | 'near' | 'full';

interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  label: string;
  hint?: string;
  error?: string;
  /** Shows "length / maxLength". Needs a controlled `value` and a `maxLength`. */
  showCounter?: boolean;
  /** Grows with the content (CSS `field-sizing`; fixed height where unsupported). */
  autoResize?: boolean;
}

function getCounterState(length: number, maxLength: number): CounterState {
  if (length >= maxLength) {
    return 'full';
  }
  return length >= maxLength * COUNTER_WARNING_RATIO ? 'near' : 'ok';
}

export function Textarea({
  label,
  hint,
  error,
  id,
  showCounter = false,
  autoResize = false,
  maxLength,
  value,
  className,
  ...rest
}: Readonly<TextareaProps>) {
  const ids = useFieldIds({ id, hint, error });
  const length = typeof value === 'string' ? value.length : 0;
  const counter =
    showCounter && maxLength !== undefined ? (
      <span className={styles.counter} data-state={getCounterState(length, maxLength)}>
        {length.toLocaleString('pt-BR')} / {maxLength.toLocaleString('pt-BR')}
      </span>
    ) : null;

  return (
    <Field label={label} hint={hint} error={error} ids={ids} aside={counter} className={className}>
      <textarea
        id={ids.controlId}
        className={styles.textarea}
        data-auto-resize={autoResize || undefined}
        maxLength={maxLength}
        value={value}
        aria-describedby={ids.describedBy}
        aria-invalid={ids.invalid}
        {...rest}
      />
    </Field>
  );
}
