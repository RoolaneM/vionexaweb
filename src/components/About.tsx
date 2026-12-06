import { clientsLine, differentiators, mission, rebrand, vision } from '../data/content';

export function About() {
  return (
    <section id="sobre" className="section section--tint">
      <div className="container about">
        <div className="about__intro">
          <h2>Quem somos</h2>
          <p className="about__lead">
            A BUDGETDEVELOP é uma empresa moçambicana de tecnologia. Juntamos numa só equipa o desenvolvimento de software,
            a gestão de servidores e cloud, as redes, a cibersegurança e a integração de pagamentos. Em vez de
            coordenar vários fornecedores, fala com um só.
          </p>
          <p className="muted">{clientsLine}</p>

          <article className="rebrand" aria-labelledby="rebrand-title">
            <span className="rebrand__label">{rebrand.label}</span>
            <h3 id="rebrand-title">{rebrand.title}</h3>
            <div className="rebrand__names" aria-hidden="true">
              <span className="rebrand__old">{rebrand.previousName}</span>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <span className="rebrand__new">{rebrand.newName}</span>
            </div>
            <p>{rebrand.text}</p>
            <p className="rebrand__stat">
              <strong>{rebrand.marketTime}</strong> no mercado
            </p>
          </article>

          <dl className="about__mv">
            <div>
              <dt>Missão</dt>
              <dd>{mission}</dd>
            </div>
            <div>
              <dt>Visão</dt>
              <dd>{vision}</dd>
            </div>
          </dl>
        </div>

        <div className="about__why">
          <h3>Porquê trabalhar connosco</h3>
          <ul className="why">
            {differentiators.map(({ title, text }) => (
              <li key={title}>
                <h4>{title}</h4>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
