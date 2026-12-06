import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { company, services } from '../data/content';
import { SectionHeader } from './SectionHeader';

type FormState = { name: string; company: string; email: string; phone: string; service: string; message: string };
const empty: FormState = { name: '', company: '', email: '', phone: '', service: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  // Preenche o serviço quando o utilizador vem do modal de serviços
  useEffect(() => {
    const stored = sessionStorage.getItem('budgetdevelop-service');
    if (stored) setForm((f) => ({ ...f, service: stored }));
    const onService = (e: Event) => setForm((f) => ({ ...f, service: (e as CustomEvent<string>).detail }));
    window.addEventListener('budgetdevelop:service', onService);
    return () => window.removeEventListener('budgetdevelop:service', onService);
  }, []);

  const update = (k: keyof FormState) => (e: { target: { value: string } }) => {
    setForm({ ...form, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = 'Indique o seu nome.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Indique um e-mail válido.';
    if (!form.message.trim()) e.message = 'Descreva brevemente o que precisa.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const body = () => {
    const lines = [`Nome: ${form.name}`];
    if (form.company) lines.push(`Empresa: ${form.company}`);
    lines.push(`E-mail: ${form.email}`);
    if (form.phone) lines.push(`Telefone: ${form.phone}`);
    if (form.service) lines.push(`Serviço: ${form.service}`);
    lines.push('', form.message);
    return lines.join('\n');
  };

  // Sem backend: abre o cliente de e-mail com a mensagem preenchida.
  // Para envio directo, substitua por um fetch para a sua API ou serviço de formulários.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = `Pedido de proposta${form.service ? ': ' + form.service : ''}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body())}`;
    setSent(true);
  };

  const whatsappHref = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    `Olá BUDGETDEVELOP! ${form.service ? `Tenho interesse em: ${form.service}. ` : ''}Gostaria de mais informações.`,
  )}`;

  return (
    <section id="contacto" className="section">
      <div className="container contact">
        <div className="contact__info">
          <SectionHeader
            title="Fale connosco"
            text="Diga-nos o que precisa. Respondemos com uma proposta por escrito, com prazo e orçamento. Se preferir, fale directamente pelo WhatsApp."
          />
          <ul className="contact__list">
            <li><Mail size={20} /> <a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><Phone size={20} /> <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a></li>
            <li><MapPin size={20} /> {company.address}</li>
          </ul>
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn btn--whatsapp">
            <MessageCircle size={20} /> Falar no WhatsApp
          </a>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="form__row">
            <Field label="Nome *" error={errors.name}>
              <input value={form.name} onChange={update('name')} autoComplete="name" />
            </Field>
            <Field label="Empresa">
              <input value={form.company} onChange={update('company')} autoComplete="organization" />
            </Field>
          </div>
          <div className="form__row">
            <Field label="E-mail *" error={errors.email}>
              <input type="email" value={form.email} onChange={update('email')} autoComplete="email" />
            </Field>
            <Field label="Telefone">
              <input type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" placeholder="+258" />
            </Field>
          </div>
          <Field label="Serviço de interesse">
            <select value={form.service} onChange={update('service')}>
              <option value="">Seleccione uma área</option>
              {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
              {form.service && !services.some((s) => s.title === form.service) && !['Produtos BUDGETDEVELOP', 'Outro'].includes(form.service) && (
                <option value={form.service}>{form.service}</option>
              )}
              <option value="Produtos BUDGETDEVELOP">Produtos BUDGETDEVELOP</option>
              <option value="Outro">Outro</option>
            </select>
          </Field>
          <Field label="Mensagem *" error={errors.message}>
            <textarea rows={5} value={form.message} onChange={update('message')} placeholder="Ex.: precisamos de um sistema de facturação com pagamento por M-Pesa." />
          </Field>
          <button type="submit" className="btn btn--primary btn--lg btn--block">
            Enviar pedido <Send size={18} />
          </button>
          {sent && <p className="form__ok">Abrimos o seu programa de e-mail com a mensagem já escrita. Só falta carregar em enviar.</p>}
        </form>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className={`field ${error ? 'field--error' : ''}`}>
      <span>{label}</span>
      {children}
      {error && <small>{error}</small>}
    </label>
  );
}
