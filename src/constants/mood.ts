import type { PhaseKey } from '../types/mood';

export const DAY_LABELS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'] as const;

export const PHASES: ReadonlyArray<{
  key: PhaseKey;
  label: string;
  selClass: string;
  cardClass: string;
}> = [
  { key: 'alta', label: 'Alta', selClass: 'humor-btn--alta', cardClass: 'day-card--alta' },
  { key: 'eutimia', label: 'Estável', selClass: 'humor-btn--eutimia', cardClass: 'day-card--eutimia' },
  { key: 'baixa', label: 'Baixa', selClass: 'humor-btn--baixa', cardClass: 'day-card--baixa' },
];

export const STORAGE_KEY = 'humor_data';
