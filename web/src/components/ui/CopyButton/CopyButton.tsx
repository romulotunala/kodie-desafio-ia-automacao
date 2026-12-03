'use client';

import { Check, Copy, TriangleAlert } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button, type ButtonSize } from '../Button';
import styles from './CopyButton.module.scss';

const FEEDBACK_DURATION_MS = 2000;

type CopyStatus = 'idle' | 'copied' | 'failed';

const FEEDBACK = {
  idle: { label: 'Copiar', icon: Copy },
  copied: { label: 'Copiado!', icon: Check },
  failed: { label: 'Não foi possível copiar', icon: TriangleAlert },
} as const satisfies Record<CopyStatus, { label: string; icon: typeof Copy }>;

interface CopyButtonProps {
  text: string;
  /** Visible label in the idle state. */
  label?: string;
  size?: ButtonSize;
  className?: string;
}

export function CopyButton({ text, label, size = 'sm', className }: Readonly<CopyButtonProps>) {
  const [status, setStatus] = useState<CopyStatus>('idle');

  useEffect(() => {
    if (status === 'idle') {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setStatus('idle');
    }, FEEDBACK_DURATION_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      // Clipboard needs a secure context and permission; tell the user instead of failing silently.
      setStatus('failed');
    }
  }

  const feedback = FEEDBACK[status];
  const visibleLabel = status === 'idle' && label ? label : feedback.label;

  return (
    <>
      <Button
        variant="ghost"
        size={size}
        iconLeft={feedback.icon}
        className={className}
        onClick={() => {
          void copy();
        }}
      >
        {visibleLabel}
      </Button>
      <span className={styles.liveRegion} aria-live="polite">
        {status === 'idle' ? '' : feedback.label}
      </span>
    </>
  );
}
