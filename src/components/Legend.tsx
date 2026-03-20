export function Legend() {
  return (
    <div className="legend" role="list" aria-label="Legenda das fases">
      <div className="legend__item" role="listitem">
        <span className="legend__dot legend__dot--alta" aria-hidden />
        Fase alta / hipomania
      </div>
      <div className="legend__item" role="listitem">
        <span className="legend__dot legend__dot--eutimia" aria-hidden />
        Eutimia (estável)
      </div>
      <div className="legend__item" role="listitem">
        <span className="legend__dot legend__dot--baixa" aria-hidden />
        Fase baixa / depressão
      </div>
    </div>
  );
}
