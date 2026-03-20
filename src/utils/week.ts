import type { WeekData, WeekKey, WeekSummary } from '../types/mood';

/**
 * Segunda-feira da semana com deslocamento, alinhado ao protótipo HTML:
 * mesma aritmética de data local e chave `YYYY-MM-DD` via `toISOString()`.
 */
function getWeekMondayDate(offsetWeeks: number, now: Date = new Date()): Date {
  const day = now.getDay() || 7;
  const mon = new Date(now);
  mon.setDate(now.getDate() - day + 1 + offsetWeeks * 7);
  return mon;
}

export function getWeekKeyForOffset(offsetWeeks: number, now: Date = new Date()): WeekKey {
  const mon = getWeekMondayDate(offsetWeeks, now);
  return mon.toISOString().slice(0, 10);
}

export function getWeekLabel(offsetWeeks: number, now: Date = new Date()): string {
  const mon = getWeekMondayDate(offsetWeeks, now);
  const sun = new Date(mon);
  sun.setDate(mon.getDate() + 6);

  const fmt = (d: Date) =>
    d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

  const tag =
    offsetWeeks === 0
      ? 'Semana atual'
      : offsetWeeks === -1
        ? 'Semana passada'
        : `Semana de ${fmt(mon)}`;

  return `${tag} · ${fmt(mon)} – ${fmt(sun)}`;
}

export function createEmptyWeekData(): WeekData {
  return {
    days: Array.from({ length: 7 }, () => ({ phase: null, sleep: null })),
    obs: '',
    sinaisAlta: '',
    sinaisBaixa: '',
  };
}

export function summarizeWeek(data: WeekData): WeekSummary {
  const counts = { alta: 0, eutimia: 0, baixa: 0 };
  let totalSleep = 0;
  let sleepDays = 0;

  for (const day of data.days) {
    if (day.phase === 'alta') counts.alta++;
    else if (day.phase === 'eutimia') counts.eutimia++;
    else if (day.phase === 'baixa') counts.baixa++;

    if (day.sleep !== null) {
      totalSleep += day.sleep;
      sleepDays++;
    }
  }

  return {
    ...counts,
    averageSleepHours: sleepDays > 0 ? totalSleep / sleepDays : null,
  };
}
