import { engagementModels, process } from '../data/content';
import { SectionHeader } from './SectionHeader';

export function Process() {
  return (
    <section id="processo" className="section">
      <div className="container">
        <SectionHeader
          title="Como trabalhamos"
          text="Do primeiro contacto ao acompanhamento, sabe sempre em que fase está o seu projecto."
        />
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="models-wrap">
          <h3>Formas de contratar</h3>
          <dl className="models">
            {engagementModels.map((m) => (
              <div key={m.title} className="model">
                <dt>{m.title}</dt>
                <dd>{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
