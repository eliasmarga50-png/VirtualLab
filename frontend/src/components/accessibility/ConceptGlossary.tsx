import { useI18n } from '../../i18n/I18nContext';
import { ETHIOPIAN_EDUCATIONAL_EXAMPLES } from '../../learning/ethiopianExamples';

interface ConceptItem {
  term: string;
  symbol: string;
  explanation: string;
}

const ELECTRICAL_CONCEPTS: readonly ConceptItem[] = [
  {
    term: 'Voltage (Potential Difference)',
    symbol: 'V (Volts, V)',
    explanation:
      'The electrical push per unit charge provided by a battery or power supply to move charges through a circuit.',
  },
  {
    term: 'Electric Current',
    symbol: 'I (Amperes, A)',
    explanation:
      'The rate at which electric charge flows past a point in the circuit. Measured in series with an ammeter.',
  },
  {
    term: 'Electrical Resistance',
    symbol: 'R (Ohms, Ω)',
    explanation:
      'The opposition of a material or component to current flow. Higher resistance means less current for the same voltage.',
  },
  {
    term: "Ohm's Law",
    symbol: 'V = I × R',
    explanation:
      'For an ohmic conductor at constant temperature, current is directly proportional to voltage and inversely proportional to resistance.',
  },
];

export function ConceptGlossary() {
  const { t } = useI18n();

  return (
    <section className="controls-panel" aria-label={t.conceptsTitle}>
      <h2>{t.conceptsTitle}</h2>
      <div className="equipment-grid">
        {ELECTRICAL_CONCEPTS.map((concept) => (
          <article key={concept.term} className="equipment-card">
            <div className="equipment-card-header">
              <strong>{concept.term}</strong>
              <span className="equipment-symbol">{concept.symbol}</span>
            </div>
            <p>{concept.explanation}</p>
          </article>
        ))}
      </div>

      <h3>Everyday Ethiopian Examples</h3>
      <div className="equipment-grid">
        {ETHIOPIAN_EDUCATIONAL_EXAMPLES.map((example) => (
          <article key={example.id} className="equipment-card">
            <strong>{example.title}</strong>
            <p>{example.scenario}</p>
            <span className="equipment-connection">{example.calculation}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
