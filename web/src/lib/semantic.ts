import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  CircleDashed,
  CircleHelp,
  ClipboardList,
  Frown,
  Globe,
  Headset,
  Heart,
  Inbox,
  Mail,
  Meh,
  MessageCircle,
  MessageSquareWarning,
  Minus,
  Phone,
  Smile,
  Truck,
  Wallet,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

import { type Tone } from '@/components/ui/tone';
import {
  CHANNELS,
  type Category,
  type Channel,
  type Department,
  type Sentiment,
  type Urgency,
} from '@/types/classify';

/**
 * Single source of how each API value looks in the UI: Portuguese label, tone and icon.
 * Components never pick colors on their own; they read this map. Typing each map as
 * `Record<ApiValue, …>` makes the compiler flag a new API value left without a label.
 */
export interface SemanticEntry {
  label: string;
  tone: Tone;
  icon: LucideIcon;
}

export const CATEGORY_SEMANTICS = {
  question: { label: 'Dúvida', tone: 'info', icon: CircleHelp },
  complaint: { label: 'Reclamação', tone: 'danger', icon: MessageSquareWarning },
  request: { label: 'Solicitação', tone: 'warning', icon: ClipboardList },
  compliment: { label: 'Elogio', tone: 'success', icon: Heart },
  other: { label: 'Outro', tone: 'neutral', icon: CircleDashed },
} as const satisfies Record<Category, SemanticEntry>;

/** Departments share the accent tone (outline badge); the icon tells them apart. */
export const DEPARTMENT_SEMANTICS = {
  customer_service: { label: 'Atendimento', tone: 'accent', icon: Headset },
  finance: { label: 'Financeiro', tone: 'accent', icon: Wallet },
  logistics: { label: 'Logística', tone: 'accent', icon: Truck },
  tech_support: { label: 'Suporte técnico', tone: 'accent', icon: Wrench },
  sales: { label: 'Comercial', tone: 'accent', icon: Briefcase },
} as const satisfies Record<Department, SemanticEntry>;

export const URGENCY_SEMANTICS = {
  low: { label: 'Baixa', tone: 'neutral', icon: ArrowDown },
  medium: { label: 'Média', tone: 'warning', icon: Minus },
  high: { label: 'Alta', tone: 'danger', icon: ArrowUp },
} as const satisfies Record<Urgency, SemanticEntry>;

export const SENTIMENT_SEMANTICS = {
  positive: { label: 'Positivo', tone: 'success', icon: Smile },
  neutral: { label: 'Neutro', tone: 'neutral', icon: Meh },
  negative: { label: 'Negativo', tone: 'danger', icon: Frown },
} as const satisfies Record<Sentiment, SemanticEntry>;

/** Input channels have no status meaning, so only label and icon. */
export const CHANNEL_SEMANTICS = {
  email: { label: 'E-mail', icon: Mail },
  whatsapp: { label: 'WhatsApp', icon: MessageCircle },
  website: { label: 'Site', icon: Globe },
  phone: { label: 'Telefone', icon: Phone },
  other: { label: 'Outro', icon: Inbox },
} as const satisfies Record<Channel, Omit<SemanticEntry, 'tone'>>;

/** Channel options for selectors (SegmentedControl, Select), in the API order. */
export const CHANNEL_OPTIONS = CHANNELS.map((channel) => ({
  value: channel,
  label: CHANNEL_SEMANTICS[channel].label,
  icon: CHANNEL_SEMANTICS[channel].icon,
}));
