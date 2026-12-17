import {
  IDEAL_PENDULUM_ASSUMPTIONS,
  SMALL_ANGLE_APPROXIMATION_NOTE,
} from '../../physics/pendulum';

export function PendulumEducationalNotes() {
  return (
    <section className="controls-panel" aria-label="Pendulum physics explanations and assumptions">
      <h2>Understanding Simple Pendulum Motion</h2>
      <div className="equipment-grid">
        <article className="equipment-card">
          <strong>Effect of Pendulum Length (L)</strong>
          <p>
            The period is proportional to the square root of the string length (T ∝ √L). Making
            the string 4 times longer doubles the oscillation period, while bob mass does not change
            the ideal period.
          </p>
        </article>

        <article className="equipment-card">
          <strong>Effect of Gravitational Acceleration (g)</strong>
          <p>
            The period is inversely proportional to the square root of gravity (T ∝ 1/√g). Stronger
            gravity pulls the bob back faster, shortening the period; weaker gravity (such as on the
            Moon) makes the pendulum swing more slowly.
          </p>
        </article>

        <article className="equipment-card">
          <strong>Small-Angle Approximation</strong>
          <p>{SMALL_ANGLE_APPROXIMATION_NOTE}</p>
        </article>
      </div>

      <details>
        <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem' }}>
          Ideal Pendulum Assumptions ({IDEAL_PENDULUM_ASSUMPTIONS.length})
        </summary>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
          {IDEAL_PENDULUM_ASSUMPTIONS.map((item) => (
            <li key={item.id}>
              <strong>{item.title}:</strong> {item.description}
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
