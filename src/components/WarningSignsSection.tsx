interface WarningSignsSectionProps {
  sinaisAlta: string;
  sinaisBaixa: string;
  onChangeAlta: (value: string) => void;
  onChangeBaixa: (value: string) => void;
}

export function WarningSignsSection({
  sinaisAlta,
  sinaisBaixa,
  onChangeAlta,
  onChangeBaixa,
}: WarningSignsSectionProps) {
  return (
    <section className="card-section">
      <h2 className="card-section__title">Meus sinais de alerta pessoais</h2>
      <div className="sinais-grid">
        <div className="sinais-col sinais-col--alta">
          <label htmlFor="sinais-alta" className="sinais-col__label">
            Quando entro em fase alta, costumo...
          </label>
          <textarea
            id="sinais-alta"
            className="textarea"
            rows={4}
            value={sinaisAlta}
            onChange={(e) => onChangeAlta(e.target.value)}
            placeholder="Ex: dormir menos de 5h, falar muito rápido, fazer planos impulsivos..."
          />
        </div>
        <div className="sinais-col sinais-col--baixa">
          <label htmlFor="sinais-baixa" className="sinais-col__label">
            Quando entro em fase baixa, costumo...
          </label>
          <textarea
            id="sinais-baixa"
            className="textarea"
            rows={4}
            value={sinaisBaixa}
            onChange={(e) => onChangeBaixa(e.target.value)}
            placeholder="Ex: me isolar, chorar sem motivo claro, perder o apetite..."
          />
        </div>
      </div>
    </section>
  );
}
