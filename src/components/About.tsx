import { clientsLine, differentiators, mission, vision } from '../data/content';

export function About() {
  return (
    <section id="sobre" className="section section--tint">
      <div className="container about">
        <div className="about__intro">
          <h2>Quem somos</h2>
          <p className="about__lead">
            A Vionexa é uma empresa moçambicana de tecnologia. Juntamos numa só equipa o desenvolvimento de software,
            a gestão de servidores e cloud, as redes, a cibersegurança e a integração de pagamentos. Em vez de
            coordenar vários fornecedores, fala com um só.
          </p>
          <p className="muted">{clientsLine}</p>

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
