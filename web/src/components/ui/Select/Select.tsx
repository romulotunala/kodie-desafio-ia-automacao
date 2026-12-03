import { ChevronDown } from 'lucide-react';
import { type ComponentPropsWithRef } from 'react';

import { Field, useFieldIds } from '../Field';
import styles from './Select.module.scss';

const CHEVRON_SIZE = 16;

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<ComponentPropsWithRef<'select'>, 'children'> {
  label: string;
  options: readonly SelectOption[];
  hint?: string;
  error?: string;
}

/** Native select (keyboard and mobile pickers for free), styled like the other fields. */
export function Select({
  label,
  options,
  hint,
  error,
  id,
  className,
  ...rest
}: Readonly<SelectProps>) {
  const ids = useFieldIds({ id, hint, error });

  return (
    <Field label={label} hint={hint} error={error} ids={ids} className={className}>
      <div className={styles.wrapper}>
        <select
          id={ids.controlId}
          className={styles.select}
          aria-describedby={ids.describedBy}
          aria-invalid={ids.invalid}
          {...rest}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className={styles.chevron} size={CHEVRON_SIZE} aria-hidden />
      </div>
    </Field>
  );
}
