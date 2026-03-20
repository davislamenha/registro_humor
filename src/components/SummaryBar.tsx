import type { WeekSummary } from '../types/mood';

interface SummaryBarProps {
  summary: WeekSummary;
}

export function SummaryBar({ summary }: SummaryBarProps) {
  const sleepText =
    summary.averageSleepHours !== null
      ? `Sono: ${summary.averageSleepHours.toFixed(1)}h`
      : 'Sono: – h';

  return (
    <div className="summary-bar" aria-live="polite">
      <div className="summary-chip summary-chip--alta">Alta: {summary.alta}d</div>
      <div className="summary-chip summary-chip--eutimia">Estável: {summary.eutimia}d</div>
      <div className="summary-chip summary-chip--baixa">Baixa: {summary.baixa}d</div>
      <div className="summary-chip summary-chip--sono">{sleepText}</div>
    </div>
  );
}
