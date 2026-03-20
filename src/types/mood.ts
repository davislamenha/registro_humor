export type PhaseKey = 'alta' | 'eutimia' | 'baixa';

export interface DayEntry {
  phase: PhaseKey | null;
  sleep: number | null;
}

export interface WeekData {
  days: DayEntry[];
  obs: string;
  sinaisAlta: string;
  sinaisBaixa: string;
}

/** ISO date string (YYYY-MM-DD) for Monday of the week */
export type WeekKey = string;

export type AllWeeksData = Record<WeekKey, WeekData>;

export interface WeekSummary {
  alta: number;
  eutimia: number;
  baixa: number;
  averageSleepHours: number | null;
}
