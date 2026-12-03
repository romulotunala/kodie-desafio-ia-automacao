export interface CaseLink {
  href: string;
  label: string;
  /** Cases from later phases show as "em breve" until their screen exists. */
  available: boolean;
}

export const CASE_LINKS: readonly CaseLink[] = [
  { href: '/classify', label: 'Classificação', available: true },
  { href: '/summarize', label: 'Resumo', available: false },
  { href: '/tasks', label: 'Tarefas', available: false },
  { href: '/faq', label: 'FAQ', available: false },
];
