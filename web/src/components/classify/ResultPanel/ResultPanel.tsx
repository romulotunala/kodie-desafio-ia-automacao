import { Inbox, RotateCcw } from 'lucide-react';

import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { Spinner } from '@/components/ui/Spinner';
import { type ErrorCode, toFriendlyError } from '@/lib/errors';
import { type ClassifyResponse } from '@/types/classify';

import { ClassificationResult } from '../ClassificationResult';
import styles from './ResultPanel.module.scss';

export type ResultState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; response: ClassifyResponse }
  | { status: 'error'; code: ErrorCode };

function ResultSkeleton() {
  return (
    <Card>
      <Card.Header>
        <span className={styles.loading}>
          <Spinner size="sm" label={null} />
          <span>Classificando a mensagem: n8n → API → Gemini → planilha…</span>
        </span>
      </Card.Header>
      <Card.Body>
        <div className={styles.skeletonRow}>
          <Skeleton shape="pill" />
          <Skeleton shape="pill" />
          <Skeleton shape="pill" />
          <Skeleton shape="pill" />
        </div>
        <Skeleton width="90%" />
        <Skeleton width="70%" />
        <Skeleton shape="block" />
      </Card.Body>
    </Card>
  );
}

function ResultError({ code, onRetry }: Readonly<{ code: ErrorCode; onRetry: () => void }>) {
  const { title, description, retryable } = toFriendlyError(code);
  const action = retryable ? (
    <Button variant="secondary" size="sm" iconLeft={RotateCcw} onClick={onRetry}>
      Tentar novamente
    </Button>
  ) : null;

  return (
    <Alert tone="danger" title={title} action={action}>
      {description}
    </Alert>
  );
}

interface ResultPanelProps {
  state: ResultState;
  onRetry: () => void;
}

export function ResultPanel({ state, onRetry }: Readonly<ResultPanelProps>) {
  switch (state.status) {
    case 'idle':
      return (
        <EmptyState
          icon={Inbox}
          title="Nenhuma mensagem classificada ainda"
          description="Escreva uma mensagem ou escolha um exemplo. O envio passa pelo fluxo do n8n, é classificado pela API com o Google Gemini e registrado na planilha."
        />
      );
    case 'loading':
      return <ResultSkeleton />;
    case 'success':
      return <ClassificationResult response={state.response} />;
    case 'error':
      return <ResultError code={state.code} onRetry={onRetry} />;
  }
}
