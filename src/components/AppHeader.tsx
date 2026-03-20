interface AppHeaderProps {
  onResetWeek: () => void;
}

export function AppHeader({ onResetWeek }: AppHeaderProps) {
  return (
    <div className="app__top">
      <header className="app__header">
        <h1>Registro de Humor Semanal</h1>
        <p>Terapia Cognitivo-Comportamental</p>
      </header>
      <button type="button" className="btn" onClick={onResetWeek}>
        Limpar semana
      </button>
    </div>
  );
}
