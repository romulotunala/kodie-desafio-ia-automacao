/**
 * Contract of POST /api/v1/classify (case 4.1), mirrored from
 * api/src/modules/classify/classify.constants.ts and classify.schema.ts.
 * Keep both in sync when the API contract changes.
 */

export const CATEGORIES = ['question', 'complaint', 'request', 'compliment', 'other'] as const;
export type Category = (typeof CATEGORIES)[number];

export const DEPARTMENTS = [
  'customer_service',
  'finance',
  'logistics',
  'tech_support',
  'sales',
] as const;
export type Department = (typeof DEPARTMENTS)[number];

export const URGENCIES = ['low', 'medium', 'high'] as const;
export type Urgency = (typeof URGENCIES)[number];

export const SENTIMENTS = ['positive', 'neutral', 'negative'] as const;
export type Sentiment = (typeof SENTIMENTS)[number];

export const CHANNELS = ['email', 'whatsapp', 'website', 'phone', 'other'] as const;
export type Channel = (typeof CHANNELS)[number];
export const DEFAULT_CHANNEL: Channel = 'other';

/** Same limits as the API, so the form rejects what the API would reject. */
export const MESSAGE_MIN_LENGTH = 5;
export const MESSAGE_MAX_LENGTH = 5000;
export const CUSTOMER_MAX_LENGTH = 120;

export interface ClassifyInput {
  message: string;
  customer?: string;
  channel: Channel;
}

export interface Classification {
  category: Category;
  department: Department;
  urgency: Urgency;
  sentiment: Sentiment;
  summary: string;
  keywords: string[];
  confidence: number;
  rationale: string;
}

export interface ClassifyResponse {
  id: string;
  processed_at: string;
  input: ClassifyInput;
  result: Classification;
  meta: { model: string; latency_ms: number };
}
