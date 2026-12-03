import { useId } from 'react';

import { Badge } from '@/components/ui/Badge';
import { CATEGORY_SEMANTICS } from '@/lib/semantic';
import { type ClassifyResponse } from '@/types/classify';

import { TIME_FORMAT } from '../ClassificationResult';
import styles from './SessionHistory.module.scss';

interface SessionHistoryProps {
  entries: readonly ClassifyResponse[];
  /** Id of the classification currently shown in the result panel. */
  activeId: string | undefined;
  onSelect: (entry: ClassifyResponse) => void;
}

/** Last classifications of this visit, kept only in memory. */
export function SessionHistory({ entries, activeId, onSelect }: Readonly<SessionHistoryProps>) {
  const headingId = useId();

  return (
    <section className={styles.root} aria-labelledby={headingId}>
      <div>
        <h3 id={headingId} className={styles.title}>
          Nesta sessão
        </h3>
        <p className={styles.hint}>Últimas classificações. Somem ao recarregar a página.</p>
      </div>
      <ul className={styles.list}>
        {entries.map((entry) => {
          const category = CATEGORY_SEMANTICS[entry.result.category];
          return (
            <li key={entry.id}>
              <button
                type="button"
                className={styles.item}
                aria-current={entry.id === activeId ? 'true' : undefined}
                onClick={() => {
                  onSelect(entry);
                }}
              >
                <Badge tone={category.tone} icon={category.icon}>
                  {category.label}
                </Badge>
                <span className={styles.preview}>{entry.input.message}</span>
                <time className={styles.time} dateTime={entry.processed_at}>
                  {TIME_FORMAT.format(new Date(entry.processed_at))}
                </time>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
