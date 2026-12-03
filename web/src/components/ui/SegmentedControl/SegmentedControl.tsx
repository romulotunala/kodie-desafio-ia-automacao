import clsx from 'clsx';
import { type LucideIcon } from 'lucide-react';

import styles from './SegmentedControl.module.scss';

const ICON_SIZE = 16;

export interface SegmentedOption<TValue extends string> {
  value: TValue;
  label: string;
  icon?: LucideIcon;
}

interface SegmentedControlProps<TValue extends string> {
  label: string;
  /** Groups the radios; must be unique on the page. */
  name: string;
  options: readonly SegmentedOption<TValue>[];
  value: TValue;
  onChange: (value: TValue) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Native radio buttons styled as segments: arrow keys, Tab and screen readers
 * work out of the box (a fieldset of radios is announced as a radio group).
 */
export function SegmentedControl<TValue extends string>({
  label,
  name,
  options,
  value,
  onChange,
  disabled = false,
  className,
}: Readonly<SegmentedControlProps<TValue>>) {
  return (
    <fieldset className={clsx(styles.root, className)} disabled={disabled}>
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.options}>
        {options.map(({ value: optionValue, label: optionLabel, icon: Icon }) => (
          <label key={optionValue} className={styles.option}>
            <input
              type="radio"
              className={styles.input}
              name={name}
              value={optionValue}
              checked={optionValue === value}
              onChange={() => {
                onChange(optionValue);
              }}
            />
            <span className={styles.segment}>
              {Icon ? <Icon size={ICON_SIZE} aria-hidden /> : null}
              {optionLabel}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
