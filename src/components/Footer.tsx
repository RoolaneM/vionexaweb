import { MessageCircle, ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { company, services } from '../data/content';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__tag">{company.tagline}</p>
          <p className="footer__small">
            {company.legalName}
            <br />
            {company.address}
          </p>
        </div>
        <div>
          <h4>Serviços</h4>
          <ul>
            {services.slice(0, 5).map((s) => <li key={s.id}><a href="#servicos">{s.title}</a></li>)}
          </ul>
        </div>
        <div>
          <h4>Empresa</h4>
          <ul>
            <li><a href="#sobre">Quem somos</a></li>
            <li><a href="#produtos">Produtos BUDGETDEVELOP</a></li>
            <li><a href="#processo">Como trabalhamos</a></li>
            <li><a href="#faq">Perguntas frequentes</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>
        <div>
          <h4>Contacto</h4>
          <ul>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a></li>
            <li>{company.website}</li>
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>© {year} {company.legalName}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating">
      {show && (
        <a href="#topo" className="floating__btn floating__btn--top" aria-label="Voltar ao topo">
          <ArrowUp size={20} />
        </a>
      )}
      <a
        href={`https://wa.me/${company.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="floating__btn floating__btn--wa"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle size={26} />
      </a>
    </div>
  );
}
