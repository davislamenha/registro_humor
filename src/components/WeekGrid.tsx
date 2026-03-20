import { DAY_LABELS } from '../constants/mood';
import type { DayEntry, PhaseKey } from '../types/mood';
import { DayCard } from './DayCard';

interface WeekGridProps {
  days: DayEntry[];
  onSelectPhase: (dayIndex: number, phase: PhaseKey) => void;
  onAdjustSleep: (dayIndex: number, deltaHours: number) => void;
}

export function WeekGrid({ days, onSelectPhase, onAdjustSleep }: WeekGridProps) {
  return (
    <div className="week-grid" role="list">
      {DAY_LABELS.map((label, i) => (
        <DayCard
          key={label}
          dayLabel={label}
          dayIndex={i}
          entry={days[i]}
          onSelectPhase={onSelectPhase}
          onAdjustSleep={onAdjustSleep}
        />
      ))}
    </div>
  );
}
