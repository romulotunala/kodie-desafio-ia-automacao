import { type ErrorCode, toErrorCode } from '@/lib/errors';
import { type ClassifyInput, type ClassifyResponse } from '@/types/classify';

/** Same-origin Route Handler; the browser never calls n8n or the API directly. */
const CLASSIFY_ENDPOINT = '/api/classify';

export type ClassifyOutcome = { ok: true; data: ClassifyResponse } | { ok: false; code: ErrorCode };

function hasErrorCode(body: unknown): body is { error: { code: string } } {
  if (typeof body !== 'object' || body === null || !('error' in body)) {
    return false;
  }
  const { error } = body;
  return (
    typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string'
  );
}

function readErrorCode(body: unknown): ErrorCode {
  return hasErrorCode(body) ? toErrorCode(body.error.code) : 'INTERNAL_ERROR';
}

export async function requestClassification(input: ClassifyInput): Promise<ClassifyOutcome> {
  let response: Response;
  try {
    response = await fetch(CLASSIFY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
  } catch {
    return { ok: false, code: 'NETWORK_ERROR' };
  }

  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    return { ok: false, code: readErrorCode(body) };
  }

  // Validated with Zod by the Route Handler before leaving the server (same origin),
  // so the browser bundle does not need Zod.
  return { ok: true, data: body as ClassifyResponse };
}
