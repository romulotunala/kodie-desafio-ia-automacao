import { type ComponentPropsWithRef } from 'react';

import { Field, useFieldIds } from '../Field';
import styles from './TextField.module.scss';

interface TextFieldProps extends ComponentPropsWithRef<'input'> {
  label: string;
  hint?: string;
  error?: string;
}

export function TextField({
  label,
  hint,
  error,
  id,
  className,
  ...rest
}: Readonly<TextFieldProps>) {
  const ids = useFieldIds({ id, hint, error });

  return (
    <Field label={label} hint={hint} error={error} ids={ids} className={className}>
      <input
        id={ids.controlId}
        className={styles.input}
        aria-describedby={ids.describedBy}
        aria-invalid={ids.invalid}
        {...rest}
      />
    </Field>
  );
}
