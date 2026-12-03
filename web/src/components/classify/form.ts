import {
  type Channel,
  type ClassifyInput,
  CUSTOMER_MAX_LENGTH,
  DEFAULT_CHANNEL,
  MESSAGE_MAX_LENGTH,
  MESSAGE_MIN_LENGTH,
} from '@/types/classify';

export interface ClassifyFormValues {
  message: string;
  customer: string;
  channel: Channel;
}

export type ClassifyFormErrors = Partial<Record<'message' | 'customer', string>>;

export const EMPTY_FORM: ClassifyFormValues = {
  message: '',
  customer: '',
  channel: DEFAULT_CHANNEL,
};

function validateMessage(message: string): string | undefined {
  const length = message.trim().length;
  if (length === 0) {
    return 'Escreva a mensagem do cliente.';
  }
  if (length < MESSAGE_MIN_LENGTH) {
    return `A mensagem precisa ter pelo menos ${String(MESSAGE_MIN_LENGTH)} caracteres.`;
  }
  if (length > MESSAGE_MAX_LENGTH) {
    return `A mensagem pode ter no máximo ${MESSAGE_MAX_LENGTH.toLocaleString('pt-BR')} caracteres.`;
  }
  return undefined;
}

/** Same rules as the API, so the user gets feedback before any request. */
export function validateForm(values: ClassifyFormValues): ClassifyFormErrors {
  const errors: ClassifyFormErrors = {};
  const messageError = validateMessage(values.message);
  if (messageError) {
    errors.message = messageError;
  }
  if (values.customer.trim().length > CUSTOMER_MAX_LENGTH) {
    errors.customer = `O nome pode ter no máximo ${String(CUSTOMER_MAX_LENGTH)} caracteres.`;
  }
  return errors;
}

export function hasErrors(errors: ClassifyFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function toClassifyInput(values: ClassifyFormValues): ClassifyInput {
  const customer = values.customer.trim();
  return {
    message: values.message.trim(),
    channel: values.channel,
    ...(customer ? { customer } : {}),
  };
}

export function toFormValues(input: ClassifyInput): ClassifyFormValues {
  return { message: input.message, customer: input.customer ?? '', channel: input.channel };
}
