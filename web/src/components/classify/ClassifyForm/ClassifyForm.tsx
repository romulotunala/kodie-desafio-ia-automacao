'use client';

import { Eraser, Send, Sparkles } from 'lucide-react';
import { type SubmitEvent, useId, useRef, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Textarea } from '@/components/ui/Textarea';
import { TextField } from '@/components/ui/TextField';
import { type ClassifyExample, CLASSIFY_EXAMPLES } from '@/lib/examples';
import { CHANNEL_OPTIONS } from '@/lib/semantic';
import { type ClassifyInput, CUSTOMER_MAX_LENGTH, MESSAGE_MAX_LENGTH } from '@/types/classify';

import {
  type ClassifyFormErrors,
  type ClassifyFormValues,
  EMPTY_FORM,
  hasErrors,
  toClassifyInput,
  toFormValues,
  validateForm,
} from '../form';
import styles from './ClassifyForm.module.scss';

interface ClassifyFormProps {
  onSubmit: (input: ClassifyInput) => void;
  loading: boolean;
}

export function ClassifyForm({ onSubmit, loading }: Readonly<ClassifyFormProps>) {
  const examplesLabelId = useId();
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [values, setValues] = useState<ClassifyFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ClassifyFormErrors>({});
  // Errors show after the first submit attempt and then update while typing.
  const [attempted, setAttempted] = useState(false);

  function update(patch: Partial<ClassifyFormValues>) {
    const next = { ...values, ...patch };
    setValues(next);
    if (attempted) {
      setErrors(validateForm(next));
    }
  }

  function reset(next: ClassifyFormValues) {
    setValues(next);
    setErrors({});
    setAttempted(false);
    messageRef.current?.focus();
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateForm(values);
    setErrors(found);
    setAttempted(true);

    if (hasErrors(found)) {
      messageRef.current?.focus();
      return;
    }
    onSubmit(toClassifyInput(values));
  }

  function applyExample(example: ClassifyExample) {
    reset(toFormValues(example.input));
  }

  return (
    <form className={styles.root} noValidate onSubmit={handleSubmit}>
      <div className={styles.examples}>
        <p id={examplesLabelId} className={styles.examplesLabel}>
          Exemplos prontos
        </p>
        <div className={styles.chips} role="group" aria-labelledby={examplesLabelId}>
          {CLASSIFY_EXAMPLES.map((example) => (
            <Chip
              key={example.label}
              icon={Sparkles}
              disabled={loading}
              onClick={() => {
                applyExample(example);
              }}
            >
              {example.label}
            </Chip>
          ))}
        </div>
      </div>

      <Textarea
        ref={messageRef}
        label="Mensagem do cliente"
        placeholder="Cole aqui a mensagem recebida por e-mail, WhatsApp, site ou telefone."
        hint="Entre 5 e 5.000 caracteres."
        required
        value={values.message}
        onChange={(event) => {
          update({ message: event.target.value });
        }}
        maxLength={MESSAGE_MAX_LENGTH}
        showCounter
        autoResize
        error={errors.message}
      />

      <TextField
        label="Nome do cliente"
        hint="Opcional."
        autoComplete="off"
        value={values.customer}
        onChange={(event) => {
          update({ customer: event.target.value });
        }}
        maxLength={CUSTOMER_MAX_LENGTH}
        error={errors.customer}
      />

      <SegmentedControl
        label="Canal de origem"
        name="channel"
        options={CHANNEL_OPTIONS}
        value={values.channel}
        onChange={(channel) => {
          update({ channel });
        }}
      />

      <div className={styles.actions}>
        <Button type="submit" iconLeft={Send} loading={loading}>
          Classificar mensagem
        </Button>
        <Button
          variant="ghost"
          iconLeft={Eraser}
          disabled={loading}
          onClick={() => {
            reset(EMPTY_FORM);
          }}
        >
          Limpar
        </Button>
      </div>
    </form>
  );
}
