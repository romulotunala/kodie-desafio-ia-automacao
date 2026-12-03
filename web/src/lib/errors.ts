/**
 * Error codes the screen can receive and how to explain them to the user.
 * The API and the Route Handler send English messages; the UI shows these instead.
 */
export const ERROR_CODES = [
  // API (forwarded by the n8n error branch)
  'VALIDATION_ERROR',
  'NOT_FOUND',
  'PAYLOAD_TOO_LARGE',
  'INTERNAL_ERROR',
  'AI_INVALID_RESPONSE',
  'AI_UNAVAILABLE',
  // n8n: the flow could not reach the API
  'API_UNREACHABLE',
  // Route Handler: the flow itself failed
  'AUTOMATION_UNAVAILABLE',
  'AUTOMATION_FAILED',
  'AUTOMATION_TIMEOUT',
  'INVALID_RESPONSE',
  // Browser: could not reach the Next server
  'NETWORK_ERROR',
] as const;
export type ErrorCode = (typeof ERROR_CODES)[number];

export interface FriendlyError {
  title: string;
  description: string;
  /** Whether "Tentar novamente" can help. */
  retryable: boolean;
}

const RETRY_SOON = 'Tente novamente em alguns segundos.';

const FRIENDLY_ERRORS = {
  VALIDATION_ERROR: {
    title: 'Mensagem inválida',
    description: 'Confira o texto: a mensagem precisa ter entre 5 e 5.000 caracteres.',
    retryable: false,
  },
  NOT_FOUND: {
    title: 'Serviço não encontrado',
    description: 'A rota de classificação não existe na API. Verifique a versão em execução.',
    retryable: false,
  },
  PAYLOAD_TOO_LARGE: {
    title: 'Mensagem grande demais',
    description: 'Reduza o texto e envie novamente.',
    retryable: false,
  },
  INTERNAL_ERROR: {
    title: 'Algo deu errado na API',
    description: `Um erro inesperado aconteceu ao classificar. ${RETRY_SOON}`,
    retryable: true,
  },
  AI_INVALID_RESPONSE: {
    title: 'A IA respondeu fora do formato esperado',
    description: 'É raro e costuma se resolver numa nova tentativa.',
    retryable: true,
  },
  AI_UNAVAILABLE: {
    title: 'A IA está indisponível no momento',
    description: `O Gemini está sobrecarregado ou demorou demais. ${RETRY_SOON}`,
    retryable: true,
  },
  API_UNREACHABLE: {
    title: 'A API de classificação está fora do ar',
    description: 'O fluxo do n8n não conseguiu falar com a API. Verifique se ela está rodando.',
    retryable: true,
  },
  AUTOMATION_UNAVAILABLE: {
    title: 'O fluxo de automação não respondeu',
    description: 'Verifique se o n8n está rodando e se o workflow 4.1 está ativo.',
    retryable: true,
  },
  AUTOMATION_FAILED: {
    title: 'Uma etapa do fluxo de automação falhou',
    description:
      'O n8n recebeu a mensagem, mas uma etapa deu erro (por exemplo, a credencial do Google Sheets expirou). Veja a execução no n8n.',
    retryable: true,
  },
  AUTOMATION_TIMEOUT: {
    title: 'O fluxo demorou demais para responder',
    description: RETRY_SOON,
    retryable: true,
  },
  INVALID_RESPONSE: {
    title: 'Resposta inesperada do fluxo',
    description: 'O n8n respondeu num formato diferente do contrato da API.',
    retryable: true,
  },
  NETWORK_ERROR: {
    title: 'Sem conexão com o servidor',
    description: 'Verifique sua conexão e tente novamente.',
    retryable: true,
  },
} as const satisfies Record<ErrorCode, FriendlyError>;

export function toErrorCode(code: string): ErrorCode {
  return ERROR_CODES.find((known) => known === code) ?? 'INTERNAL_ERROR';
}

export function toFriendlyError(code: ErrorCode): FriendlyError {
  return FRIENDLY_ERRORS[code];
}
