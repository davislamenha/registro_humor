import { PHASES } from '../constants/mood';
import type { DayEntry, PhaseKey } from '../types/mood';

interface DayCardProps {
  dayLabel: string;
  dayIndex: number;
  entry: DayEntry;
  onSelectPhase: (dayIndex: number, phase: PhaseKey) => void;
  onAdjustSleep: (dayIndex: number, deltaHours: number) => void;
}

function cardClassForPhase(phase: DayEntry['phase']): string {
  if (phase === 'alta') return 'day-card day-card--alta';
  if (phase === 'eutimia') return 'day-card day-card--eutimia';
  if (phase === 'baixa') return 'day-card day-card--baixa';
  return 'day-card';
}

export function DayCard({
  dayLabel,
  dayIndex,
  entry,
  onSelectPhase,
  onAdjustSleep,
}: DayCardProps) {
  return (
    <article className={cardClassForPhase(entry.phase)} role="listitem">
      <div className="day-card__label">{dayLabel}</div>
      <div className="humor-btn-group" role="group" aria-label={`Humor em ${dayLabel}`}>
        {PHASES.map((p) => (
          <button
            key={p.key}
            type="button"
            className={
              entry.phase === p.key ? `humor-btn ${p.selClass}` : 'humor-btn'
            }
            onClick={() => onSelectPhase(dayIndex, p.key)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="sleep-wrap">
        <div className="sleep-row">
          <button
            type="button"
            className="sleep-btn"
            onClick={() => onAdjustSleep(dayIndex, -0.5)}
            aria-label={`Menos meia hora de sono em ${dayLabel}`}
          >
            −
          </button>
          <span className="sleep-val">
            {entry.sleep !== null ? `${entry.sleep}h` : '–'}
          </span>
          <button
            type="button"
            className="sleep-btn"
            onClick={() => onAdjustSleep(dayIndex, 0.5)}
            aria-label={`Mais meia hora de sono em ${dayLabel}`}
          >
            +
          </button>
        </div>
        <div className="sleep-label">horas de sono</div>
      </div>
    </article>
  );
}
