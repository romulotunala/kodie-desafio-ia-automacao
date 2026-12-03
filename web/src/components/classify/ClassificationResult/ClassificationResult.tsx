import { Alert } from '@/components/ui/Alert';
import { Badge, type BadgeVariant } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ConfidenceMeter, LOW_CONFIDENCE } from '@/components/ui/ConfidenceMeter';
import { CopyButton } from '@/components/ui/CopyButton';
import {
  CATEGORY_SEMANTICS,
  DEPARTMENT_SEMANTICS,
  type SemanticEntry,
  SENTIMENT_SEMANTICS,
  URGENCY_SEMANTICS,
} from '@/lib/semantic';
import { type ClassifyResponse } from '@/types/classify';

import styles from './ClassificationResult.module.scss';

export const TIME_FORMAT = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

interface ResultField {
  term: string;
  entry: SemanticEntry;
  variant: BadgeVariant;
}

interface ClassificationResultProps {
  response: ClassifyResponse;
}

export function ClassificationResult({ response }: Readonly<ClassificationResultProps>) {
  const { result, meta } = response;
  const keywords = [...new Set(result.keywords)];
  const fields: readonly ResultField[] = [
    { term: 'Categoria', entry: CATEGORY_SEMANTICS[result.category], variant: 'soft' },
    {
      term: 'Setor responsável',
      entry: DEPARTMENT_SEMANTICS[result.department],
      variant: 'outline',
    },
    { term: 'Urgência', entry: URGENCY_SEMANTICS[result.urgency], variant: 'soft' },
    { term: 'Sentimento', entry: SENTIMENT_SEMANTICS[result.sentiment], variant: 'soft' },
  ];

  return (
    <Card>
      <Card.Header>
        <h3 className={styles.title}>Classificação</h3>
        <span className={styles.muted}>
          Processado às {TIME_FORMAT.format(new Date(response.processed_at))}
        </span>
      </Card.Header>

      <Card.Body>
        <dl className={styles.fields}>
          {fields.map(({ term, entry, variant }) => (
            <div key={term} className={styles.field}>
              <dt className={styles.term}>{term}</dt>
              <dd>
                <Badge tone={entry.tone} icon={entry.icon} variant={variant}>
                  {entry.label}
                </Badge>
              </dd>
            </div>
          ))}
        </dl>

        <section className={styles.block}>
          <div className={styles.blockHeader}>
            <h4 className={styles.blockTitle}>Resumo</h4>
            <CopyButton text={result.summary} label="Copiar resumo" />
          </div>
          <p>{result.summary}</p>
        </section>

        <section className={styles.block}>
          <h4 className={styles.blockTitle}>Palavras-chave</h4>
          <ul className={styles.keywords}>
            {keywords.map((keyword) => (
              <li key={keyword}>
                <Badge>{keyword}</Badge>
              </li>
            ))}
          </ul>
        </section>

        <ConfidenceMeter value={result.confidence} />
        {result.confidence <= LOW_CONFIDENCE ? (
          <Alert tone="warning" title="Confiança baixa">
            Mensagem ambígua, spam ou fora do escopo da loja: vale uma revisão humana antes de
            encaminhar.
          </Alert>
        ) : null}

        <section className={styles.block}>
          <h4 className={styles.blockTitle}>Justificativa da IA</h4>
          <p className={styles.muted}>{result.rationale}</p>
        </section>
      </Card.Body>

      <Card.Footer className={styles.meta}>
        <span>Modelo: {meta.model}</span>
        <span>Tempo da IA: {meta.latency_ms.toLocaleString('pt-BR')} ms</span>
        <span>Registrado na planilha</span>
      </Card.Footer>
    </Card>
  );
}
