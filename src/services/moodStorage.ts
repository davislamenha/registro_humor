import { STORAGE_KEY } from '../constants/mood';
import type { AllWeeksData, DayEntry, WeekData } from '../types/mood';
import { createEmptyWeekData } from '../utils/week';

function isPhaseKey(v: unknown): v is NonNullable<DayEntry['phase']> {
  return v === 'alta' || v === 'eutimia' || v === 'baixa';
}

function normalizeDay(raw: unknown): DayEntry {
  if (!raw || typeof raw !== 'object') return { phase: null, sleep: null };
  const o = raw as Record<string, unknown>;
  const phase = o.phase;
  const sleep = o.sleep;

  let normalizedPhase: DayEntry['phase'] = null;
  if (phase === null || phase === undefined) normalizedPhase = null;
  else if (isPhaseKey(phase)) normalizedPhase = phase;

  let normalizedSleep: number | null = null;
  if (typeof sleep === 'number' && Number.isFinite(sleep)) {
    normalizedSleep = Math.min(24, Math.max(0, sleep));
  } else if (sleep === null) {
    normalizedSleep = null;
  }

  return { phase: normalizedPhase, sleep: normalizedSleep };
}

function normalizeWeekData(raw: unknown): WeekData {
  const empty = createEmptyWeekData();
  if (!raw || typeof raw !== 'object') return empty;

  const o = raw as Record<string, unknown>;
  const days = o.days;

  if (!Array.isArray(days) || days.length !== 7) {
    return empty;
  }

  return {
    days: days.map((d) => normalizeDay(d)),
    obs: typeof o.obs === 'string' ? o.obs : '',
    sinaisAlta: typeof o.sinaisAlta === 'string' ? o.sinaisAlta : '',
    sinaisBaixa: typeof o.sinaisBaixa === 'string' ? o.sinaisBaixa : '',
  };
}

export function loadAllWeeks(): AllWeeksData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};

    const result: AllWeeksData = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(key)) {
        result[key] = normalizeWeekData(value);
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveAllWeeks(data: AllWeeksData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // QuotaExceededError or private mode — silent fail
  }
}
