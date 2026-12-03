import type { Metadata } from 'next';

import { ClassifyWorkspace } from '@/components/classify/ClassifyWorkspace';
import { Container } from '@/components/layout/Container';
import { PageHeader } from '@/components/layout/PageHeader';
import { serverEnv } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Classificação de mensagens',
};

export default function ClassifyPage() {
  return (
    <Container>
      <PageHeader
        eyebrow="Caso 4.1"
        title="Classificação de mensagens"
        description="A IA identifica categoria, setor responsável, urgência e sentimento de cada mensagem de cliente, para encaminhar ao time certo sem leitura manual."
        docsUrl={serverEnv.apiDocsUrl}
      />
      <ClassifyWorkspace />
    </Container>
  );
}
