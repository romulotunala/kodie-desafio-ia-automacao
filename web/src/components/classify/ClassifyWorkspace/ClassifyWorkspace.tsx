'use client';

import { useId, useRef, useState } from 'react';

import { Card } from '@/components/ui/Card';
import { requestClassification } from '@/lib/classify-client';
import { type ClassifyInput, type ClassifyResponse } from '@/types/classify';

import { ClassifyForm } from '../ClassifyForm';
import { ResultPanel, type ResultState } from '../ResultPanel';
import { SessionHistory } from '../SessionHistory';
import styles from './ClassifyWorkspace.module.scss';

const MAX_HISTORY = 5;
/** Below the `lg` breakpoint the result sits under the form, so we scroll to it. */
const STACKED_LAYOUT_QUERY = '(max-width: 1023.98px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function scrollIntoViewOnMobile(element: HTMLElement | null) {
  if (!element || !window.matchMedia(STACKED_LAYOUT_QUERY).matches) {
    return;
  }
  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
}

/** Input column (form + history) and result column of the case 4.1 screen. */
export function ClassifyWorkspace() {
  const inputHeadingId = useId();
  const resultHeadingId = useId();
  const resultRef = useRef<HTMLElement>(null);
  const lastInput = useRef<ClassifyInput | null>(null);
  const [state, setState] = useState<ResultState>({ status: 'idle' });
  const [history, setHistory] = useState<readonly ClassifyResponse[]>([]);

  async function classify(input: ClassifyInput) {
    lastInput.current = input;
    setState({ status: 'loading' });

    const outcome = await requestClassification(input);
    if (outcome.ok) {
      setState({ status: 'success', response: outcome.data });
      setHistory((previous) => [outcome.data, ...previous].slice(0, MAX_HISTORY));
    } else {
      setState({ status: 'error', code: outcome.code });
    }
    scrollIntoViewOnMobile(resultRef.current);
  }

  function retry() {
    if (lastInput.current) {
      void classify(lastInput.current);
    }
  }

  return (
    <div className={styles.root}>
      <section className={styles.column} aria-labelledby={inputHeadingId}>
        <h2 id={inputHeadingId} className={styles.heading}>
          Mensagem
        </h2>
        <Card>
          <Card.Body>
            <ClassifyForm
              loading={state.status === 'loading'}
              onSubmit={(input) => {
                void classify(input);
              }}
            />
          </Card.Body>
        </Card>
        {history.length > 0 ? (
          <SessionHistory
            entries={history}
            activeId={state.status === 'success' ? state.response.id : undefined}
            onSelect={(response) => {
              setState({ status: 'success', response });
              scrollIntoViewOnMobile(resultRef.current);
            }}
          />
        ) : null}
      </section>

      <section
        ref={resultRef}
        className={styles.column}
        aria-labelledby={resultHeadingId}
        aria-busy={state.status === 'loading'}
      >
        <h2 id={resultHeadingId} className={styles.heading}>
          Resultado
        </h2>
        <div aria-live="polite">
          <ResultPanel state={state} onRetry={retry} />
        </div>
      </section>
    </div>
  );
}
