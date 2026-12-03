/**
 * Server-side configuration. Only Server Components and Route Handlers import this
 * module: variables without the NEXT_PUBLIC_ prefix never reach the browser bundle.
 *
 * Defaults match running everything on the host (`npm run dev` + n8n on 5678).
 * Inside Docker Compose, N8N_WEBHOOK_BASE_URL is http://n8n:5678/webhook.
 */
const DEFAULT_N8N_WEBHOOK_BASE_URL = 'http://localhost:5678/webhook';
/** Public Swagger URL, opened by the user's browser (host port, not the Docker network). */
const DEFAULT_API_DOCS_URL = 'http://localhost:3000/docs';

export const serverEnv = {
  n8nWebhookBaseUrl: process.env.N8N_WEBHOOK_BASE_URL ?? DEFAULT_N8N_WEBHOOK_BASE_URL,
  apiDocsUrl: process.env.API_DOCS_URL ?? DEFAULT_API_DOCS_URL,
} as const;
