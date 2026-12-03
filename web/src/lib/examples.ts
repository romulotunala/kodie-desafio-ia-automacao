import { type ClassifyInput } from '@/types/classify';

export interface ClassifyExample {
  /** Short text for the chip. */
  label: string;
  input: ClassifyInput;
}

/**
 * Curated copy of api/samples/messages.json (items 1, 2, 4, 8, 10 and 12): one per
 * category plus spam. Copied instead of imported because the web Docker build only
 * sees the /web folder.
 */
export const CLASSIFY_EXAMPLES: readonly ClassifyExample[] = [
  {
    label: 'Entrega atrasada (de novo)',
    input: {
      message:
        'Comprei um tênis há 10 dias e ainda não chegou. Já é a segunda vez que isso acontece! Se não resolverem até sexta, vou registrar no Reclame Aqui.',
      customer: 'Maria Souza',
      channel: 'whatsapp',
    },
  },
  {
    label: 'Cobrança duplicada',
    input: {
      message:
        'Fui cobrada duas vezes no cartão pelo mesmo pedido (#5530). Preciso do estorno de uma das cobranças o quanto antes.',
      customer: 'Juliana Prado',
      channel: 'email',
    },
  },
  {
    label: 'Troca de tamanho',
    input: {
      message:
        'A camiseta que recebi veio no tamanho M, mas pedi G. Gostaria de trocar pelo tamanho certo, como faço?',
      customer: 'Fernanda Lima',
      channel: 'email',
    },
  },
  {
    label: 'Prazo de entrega',
    input: {
      message: 'Vocês entregam em Porto Velho? Qual é o prazo médio para Rondônia?',
      customer: 'Lucas Ferreira',
      channel: 'website',
    },
  },
  {
    label: 'Elogio',
    input: {
      message:
        'Quero parabenizar a equipe! A entrega chegou antes do prazo e o atendente do chat foi super atencioso. Com certeza vou comprar de novo.',
      customer: 'Patrícia Rocha',
      channel: 'whatsapp',
    },
  },
  {
    label: 'Spam',
    input: {
      message:
        'PARABÉNS! Você foi selecionado para ganhar um iPhone. Clique no link e informe seus dados para receber o prêmio!!!',
      channel: 'email',
    },
  },
];
