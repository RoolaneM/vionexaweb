import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/content';
import { SectionHeader } from './SectionHeader';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section section--tint">
      <div className="container faq-layout">
        <SectionHeader title="Perguntas frequentes" text="Não encontra a sua? Escreva-nos pelo WhatsApp ou pelo formulário abaixo." />
        <div className="faq">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <button
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {f.q}
                  <ChevronDown size={20} />
                </button>
                <div id={`faq-${i}`} className="faq__a" role="region" hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
