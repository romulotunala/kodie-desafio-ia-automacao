import { z } from 'zod';

import {
  CATEGORIES,
  CHANNELS,
  type ClassifyResponse,
  CUSTOMER_MAX_LENGTH,
  DEFAULT_CHANNEL,
  DEPARTMENTS,
  MESSAGE_MAX_LENGTH,
  MESSAGE_MIN_LENGTH,
  SENTIMENTS,
  URGENCIES,
} from '@/types/classify';

/**
 * Zod schemas used only by the Route Handler (server), so Zod never reaches the
 * browser bundle. They mirror the API contract (types/classify.ts).
 */

export const ClassifyInputSchema = z.object({
  message: z.string().trim().min(MESSAGE_MIN_LENGTH).max(MESSAGE_MAX_LENGTH),
  customer: z.string().trim().max(CUSTOMER_MAX_LENGTH).optional(),
  channel: z.enum(CHANNELS).default(DEFAULT_CHANNEL),
});

export const ClassifyResponseSchema = z.object({
  id: z.string(),
  processed_at: z.string(),
  input: z.object({
    message: z.string(),
    customer: z.string().optional(),
    channel: z.enum(CHANNELS),
  }),
  result: z.object({
    category: z.enum(CATEGORIES),
    department: z.enum(DEPARTMENTS),
    urgency: z.enum(URGENCIES),
    sentiment: z.enum(SENTIMENTS),
    summary: z.string(),
    keywords: z.array(z.string()),
    confidence: z.number().min(0).max(1),
    rationale: z.string(),
  }),
  meta: z.object({ model: z.string(), latency_ms: z.number() }),
}) satisfies z.ZodType<ClassifyResponse>;

/** Error envelope of the API, forwarded as-is by the n8n error branch. */
export const ErrorResponseSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.array(z.object({ field: z.string(), message: z.string() })).optional(),
  }),
});

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
