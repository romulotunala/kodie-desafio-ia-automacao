'use client';

import { Inbox, Mail, Send, Sparkles } from 'lucide-react';
import { type ReactNode, useState } from 'react';

import { Alert, type AlertTone } from '@/components/ui/Alert';
import { Badge, type BadgeVariant } from '@/components/ui/Badge';
import { Button, type ButtonVariant } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { ConfidenceMeter } from '@/components/ui/ConfidenceMeter';
import { CopyButton } from '@/components/ui/CopyButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Select } from '@/components/ui/Select';
import { Skeleton } from '@/components/ui/Skeleton';
import { Spinner } from '@/components/ui/Spinner';
import { Textarea } from '@/components/ui/Textarea';
import { TextField } from '@/components/ui/TextField';
import { TONES } from '@/components/ui/tone';
import {
  CATEGORY_SEMANTICS,
  CHANNEL_SEMANTICS,
  DEPARTMENT_SEMANTICS,
  type SemanticEntry,
} from '@/lib/semantic';
import { CHANNELS, type Channel } from '@/types/classify';

import styles from './DesignSystemShowcase.module.scss';

const BUTTON_VARIANTS: readonly ButtonVariant[] = ['primary', 'secondary', 'ghost', 'danger'];
const BADGE_VARIANTS: readonly BadgeVariant[] = ['soft', 'outline', 'solid'];
const ALERT_TONES: readonly AlertTone[] = ['info', 'success', 'warning', 'danger'];
const CONFIDENCE_SAMPLES = [0.3, 0.65, 0.95] as const;
const DEMO_MAX_LENGTH = 120;

const CHANNEL_OPTIONS = CHANNELS.map((channel) => ({
  value: channel,
  label: CHANNEL_SEMANTICS[channel].label,
  icon: CHANNEL_SEMANTICS[channel].icon,
}));

function Section({ title, children }: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      {children}
    </section>
  );
}

function SemanticBadges({ entries }: Readonly<{ entries: readonly SemanticEntry[] }>) {
  return (
    <div className={styles.row}>
      {entries.map(({ label, tone, icon }) => (
        <Badge key={label} tone={tone} icon={icon} variant={tone === 'accent' ? 'outline' : 'soft'}>
          {label}
        </Badge>
      ))}
    </div>
  );
}

interface DesignSystemShowcaseProps {
  /** Keeps radio names unique when the showcase renders once per theme. */
  idPrefix: string;
}

export function DesignSystemShowcase({ idPrefix }: Readonly<DesignSystemShowcaseProps>) {
  const [channel, setChannel] = useState<Channel>('whatsapp');
  const [message, setMessage] = useState('Meu pedido não chegou e já faz 10 dias!');

  return (
    <div className={styles.root}>
      <Section title="Button">
        <div className={styles.row}>
          {BUTTON_VARIANTS.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
        <div className={styles.row}>
          <Button iconLeft={Send}>Com ícone</Button>
          <Button size="sm" variant="secondary">
            Pequeno
          </Button>
          <Button loading>Carregando</Button>
          <Button disabled>Desabilitado</Button>
        </div>
      </Section>

      <Section title="Campos">
        <TextField label="Cliente" placeholder="Nome (opcional)" hint="Opcional." />
        <TextField label="E-mail" defaultValue="maria@" error="Informe um e-mail válido." />
        <Textarea
          label="Mensagem"
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
          }}
          maxLength={DEMO_MAX_LENGTH}
          showCounter
          autoResize
        />
        <Select
          label="Canal (select)"
          options={CHANNEL_OPTIONS}
          value={channel}
          onChange={(event) => {
            const selected = CHANNELS.find((value) => value === event.target.value);
            if (selected) {
              setChannel(selected);
            }
          }}
        />
        <SegmentedControl
          label="Canal (segmented control)"
          name={`${idPrefix}-channel`}
          options={CHANNEL_OPTIONS}
          value={channel}
          onChange={setChannel}
        />
      </Section>

      <Section title="Badge">
        {BADGE_VARIANTS.map((variant) => (
          <div key={variant} className={styles.row}>
            {TONES.map((tone) => (
              <Badge key={tone} tone={tone} variant={variant}>
                {tone}
              </Badge>
            ))}
          </div>
        ))}
        <SemanticBadges entries={Object.values(CATEGORY_SEMANTICS)} />
        <SemanticBadges entries={Object.values(DEPARTMENT_SEMANTICS)} />
      </Section>

      <Section title="Chip">
        <div className={styles.row}>
          <Chip icon={Sparkles}>Reclamação de atraso</Chip>
          <Chip icon={Mail}>Cobrança duplicada</Chip>
          <Chip disabled>Desabilitado</Chip>
        </div>
      </Section>

      <Section title="Card e ConfidenceMeter">
        <Card>
          <Card.Header>
            <strong>Resultado</strong>
            <CopyButton text="Texto copiado do design system" label="Copiar JSON" />
          </Card.Header>
          <Card.Body>
            {CONFIDENCE_SAMPLES.map((value) => (
              <ConfidenceMeter key={value} value={value} />
            ))}
          </Card.Body>
          <Card.Footer>Rodapé do card</Card.Footer>
        </Card>
      </Section>

      <Section title="Alert">
        {ALERT_TONES.map((tone) => (
          <Alert key={tone} tone={tone} title={`Alerta ${tone}`}>
            Mensagem amigável explicando o que aconteceu.
          </Alert>
        ))}
      </Section>

      <Section title="Spinner, Skeleton e EmptyState">
        <div className={styles.row}>
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" />
        </div>
        <div className={styles.stack}>
          <Skeleton shape="pill" />
          <Skeleton width="80%" />
          <Skeleton width="60%" />
          <Skeleton shape="block" />
        </div>
        <EmptyState
          icon={Inbox}
          title="Nenhuma mensagem classificada"
          description="Envie uma mensagem para ver o resultado aqui."
        />
      </Section>
    </div>
  );
}
