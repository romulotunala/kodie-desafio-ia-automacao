import clsx from 'clsx';
import { CircleAlert } from 'lucide-react';
import { type ReactNode, useId } from 'react';

import styles from './Field.module.scss';

const ERROR_ICON_SIZE = 14;

export interface FieldIds {
  controlId: string;
  hintId: string;
  errorId: string;
  /** Value for the control's `aria-describedby` (hint and/or error). */
  describedBy: string | undefined;
  /** Value for the control's `aria-invalid`. */
  invalid: true | undefined;
}

interface FieldIdsOptions {
  id?: string;
  hint?: string;
  error?: string;
}

/** Ids that link a control to its label, hint and error message. */
export function useFieldIds({ id, hint, error }: FieldIdsOptions): FieldIds {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ');

  return {
    controlId,
    hintId,
    errorId,
    describedBy: describedBy || undefined,
    invalid: error ? true : undefined,
  };
}

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  ids: FieldIds;
  /** Content aligned to the right of the label (e.g. a character counter). */
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Label, hint and error shared by TextField, Textarea and Select. */
export function Field({
  label,
  hint,
  error,
  ids,
  aside,
  className,
  children,
}: Readonly<FieldProps>) {
  return (
    <div className={clsx(styles.root, className)}>
      <div className={styles.labelRow}>
        <label htmlFor={ids.controlId} className={styles.label}>
          {label}
        </label>
        {aside}
      </div>
      {children}
      {hint ? (
        <p id={ids.hintId} className={styles.hint}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={ids.errorId} className={styles.error}>
          <CircleAlert size={ERROR_ICON_SIZE} aria-hidden />
          {error}
        </p>
      ) : null}
    </div>
  );
}
