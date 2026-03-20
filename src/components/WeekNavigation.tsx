interface WeekNavigationProps {
  label: string;
  onPrev: () => void;
  onNext: () => void;
}

export function WeekNavigation({ label, onPrev, onNext }: WeekNavigationProps) {
  return (
    <nav className="week-nav" aria-label="Navegação entre semanas">
      <button type="button" className="btn btn--nav" onClick={onPrev} aria-label="Semana anterior">
        ←
      </button>
      <span className="week-nav__label">{label}</span>
      <button type="button" className="btn btn--nav" onClick={onNext} aria-label="Próxima semana">
        →
      </button>
    </nav>
  );
}
