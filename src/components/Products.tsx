import { ArrowUpRight } from 'lucide-react';
import { products } from '../data/content';
import { SectionHeader } from './SectionHeader';

export function Products() {
  const requestDemo = (name: string) => {
    const label = `Demonstração: ${name}`;
    sessionStorage.setItem('budgetdevelop-service', label);
    window.dispatchEvent(new CustomEvent('budgetdevelop:service', { detail: label }));
  };

  return (
    <section id="produtos" className="section section--dark">
      <div className="container">
        <SectionHeader
          light
          title="Produtos BUDGETDEVELOP"
          text="Sistemas nossos, já em funcionamento. Pode usá-los por licença, por subscrição mensal ou com adaptações à sua organização."
        />
        <ul className="products">
          {products.map((p) => (
            <li key={p.name} className="product">
              <span className="product__sector">{p.sector}</span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <a href="#contacto" className="product__link" onClick={() => requestDemo(p.name)}>
                Pedir demonstração <ArrowUpRight size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
