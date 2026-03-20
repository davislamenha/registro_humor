interface ObservationsSectionProps {
  value: string;
  onChange: (value: string) => void;
}

export function ObservationsSection({ value, onChange }: ObservationsSectionProps) {
  return (
    <section className="card-section">
      <label htmlFor="week-obs" className="card-section__label">
        Observações da semana (gatilhos, eventos, comportamentos relevantes)
      </label>
      <textarea
        id="week-obs"
        className="textarea"
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ex: dormiu mal na quarta, conflito com familiar na sexta, saiu sozinha no fim de semana..."
      />
    </section>
  );
}
