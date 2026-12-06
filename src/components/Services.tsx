import { useEffect, useState } from 'react';
import { ArrowRight, Check, Info, X } from 'lucide-react';
import { services, type ServiceArea } from '../data/content';
import { SectionHeader } from './SectionHeader';

const filters = ['Todos', 'Desenvolvimento', 'Infraestrutura', 'Negócio'] as const;
type Filter = (typeof filters)[number];

export function Services() {
  const [filter, setFilter] = useState<Filter>('Todos');
  const [selected, setSelected] = useState<ServiceArea | null>(null);

  const visible = filter === 'Todos' ? services : services.filter((s) => s.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="servicos" className="section">
      <div className="container">
        <div className="section-top">
          <SectionHeader
            title="Serviços"
            text="Nove áreas, uma só equipa. Abra cada uma para ver o que está incluído."
          />
          <div className="filters" role="group" aria-label="Filtrar serviços">
            {filters.map((f) => (
              <button
                key={f}
                aria-pressed={filter === f}
                className={`chip ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="services">
          {visible.map((s) => (
            <button key={s.id} className="service-card" onClick={() => setSelected(s)}>
              <span className="service-card__media">
                <img src={s.image} alt="" loading="lazy" width={640} height={360} />
              </span>
              <span className="service-card__body">
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <span className="service-card__more">
                  O que está incluído <ArrowRight size={16} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={() => setSelected(null)}>
          <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" aria-label="Fechar" onClick={() => setSelected(null)} autoFocus>
              <X size={22} />
            </button>
            <div className="modal__media">
              <img src={selected.image} alt="" width={640} height={360} />
            </div>
            <h3 id="modal-title">{selected.title}</h3>
            <p className="muted">{selected.summary}</p>
            <ul className="checklist">
              {selected.items.map((i) => (
                <li key={i}><Check size={18} /> <span>{i}</span></li>
              ))}
            </ul>
            {selected.note && (
              <p className="note"><Info size={16} /> {selected.note}</p>
            )}
            <a
              href="#contacto"
              className="btn btn--primary"
              onClick={() => {
                sessionStorage.setItem('budgetdevelop-service', selected.title);
                window.dispatchEvent(new CustomEvent('budgetdevelop:service', { detail: selected.title }));
                setSelected(null);
              }}
            >
              Pedir proposta para este serviço <ArrowRight size={18} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
