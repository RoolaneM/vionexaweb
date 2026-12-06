import { ArrowRight, MessageCircle } from 'lucide-react';
import { company } from '../data/content';

export function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1>Um só parceiro para a tecnologia da sua empresa</h1>
          <p className="hero__lead">
            Desenvolvemos sistemas e aplicações, mantemos os seus servidores, montamos e protegemos a rede do
            escritório e ligamos os seus sistemas ao M-Pesa e ao e-Mola. Equipa em Maputo, suporte em português.
          </p>
          <div className="hero__actions">
            <a href="#contacto" className="btn btn--primary btn--lg">
              Pedir proposta <ArrowRight size={18} />
            </a>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn--ghost btn--lg"
            >
              <MessageCircle size={18} /> Falar no WhatsApp
            </a>
          </div>
        </div>

        <figure className="hero__media">
          <img src="/images/hero.webp" alt="Reunião de trabalho com a equipa" width={1200} height={900} />
        </figure>
      </div>

      <div className="container hero__areas">
        <a href="#servicos">Software e aplicações</a>
        <a href="#servicos">Cloud e alojamento</a>
        <a href="#servicos">Redes e segurança</a>
        <a href="#servicos">Pagamentos M-Pesa e e-Mola</a>
        <a href="#produtos">Produtos BUDGETDEVELOP</a>
      </div>
    </section>
  );
}
