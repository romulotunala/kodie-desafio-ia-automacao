import { NextResponse } from 'next/server';
import { type z } from 'zod';

import {
  ClassifyInputSchema,
  ClassifyResponseSchema,
  type ErrorResponse,
  ErrorResponseSchema,
} from '@/lib/classify-schema';
import { serverEnv } from '@/lib/env';
import { type ErrorCode } from '@/lib/errors';

/**
 * Thin server-side proxy: browser → this handler → n8n webhook (→ API → Gemini → Sheets).
 * The browser never sees the n8n URL, and there is no CORS to configure. No AI logic here.
 */

/** n8n waits up to 30 s for the API; this leaves room for the rest of the flow. */
const N8N_TIMEOUT_MS = 35_000;
const WEBHOOK_PATH = '/classify';

const HTTP_OK = 200;
const HTTP_BAD_REQUEST = 400;
const HTTP_NOT_FOUND = 404;
const HTTP_BAD_GATEWAY = 502;
const HTTP_GATEWAY_TIMEOUT = 504;

type UpstreamResult =
  | { kind: 'response'; status: number; body: unknown }
  | { kind: 'timeout' }
  | { kind: 'unreachable' };

function errorResponse(
  status: number,
  code: ErrorCode,
  message: string,
  details?: ErrorResponse['error']['details'],
) {
  const body: ErrorResponse = { error: { code, message, details } };
  return NextResponse.json(body, { status });
}

function toDetails(error: z.ZodError): ErrorResponse['error']['details'] {
  return error.issues.map((issue) => ({
    field: issue.path.join('.') || '(body)',
    message: issue.message,
  }));
}

async function callWebhook(input: z.output<typeof ClassifyInputSchema>): Promise<UpstreamResult> {
  try {
    const response = await fetch(`${serverEnv.n8nWebhookBaseUrl}${WEBHOOK_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(N8N_TIMEOUT_MS),
      cache: 'no-store',
    });
    const body: unknown = await response.json().catch(() => null);
    return { kind: 'response', status: response.status, body };
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'TimeoutError';
    return { kind: timedOut ? 'timeout' : 'unreachable' };
  }
}

function toClientResponse(upstream: UpstreamResult) {
  if (upstream.kind === 'timeout') {
    return errorResponse(HTTP_GATEWAY_TIMEOUT, 'AUTOMATION_TIMEOUT', 'Automation flow timed out');
  }
  if (upstream.kind === 'unreachable') {
    return errorResponse(
      HTTP_BAD_GATEWAY,
      'AUTOMATION_UNAVAILABLE',
      'Automation flow is unreachable',
    );
  }

  if (upstream.status === HTTP_OK) {
    const parsed = ClassifyResponseSchema.safeParse(upstream.body);
    return parsed.success
      ? NextResponse.json(parsed.data)
      : errorResponse(
          HTTP_BAD_GATEWAY,
          'INVALID_RESPONSE',
          'Automation flow returned an unexpected response',
        );
  }

  // API errors come through the n8n error branch with the original status and envelope.
  const apiError = ErrorResponseSchema.safeParse(upstream.body);
  if (apiError.success) {
    return NextResponse.json(apiError.data, { status: upstream.status });
  }

  // n8n's own errors: 404 = webhook not registered (workflow inactive); others = a step failed.
  return upstream.status === HTTP_NOT_FOUND
    ? errorResponse(HTTP_BAD_GATEWAY, 'AUTOMATION_UNAVAILABLE', 'Automation flow is not active')
    : errorResponse(HTTP_BAD_GATEWAY, 'AUTOMATION_FAILED', 'A step of the automation flow failed');
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const input = ClassifyInputSchema.safeParse(body);

  if (!input.success) {
    return errorResponse(
      HTTP_BAD_REQUEST,
      'VALIDATION_ERROR',
      'Request body is invalid',
      toDetails(input.error),
    );
  }

  return toClientResponse(await callWebhook(input.data));
}
