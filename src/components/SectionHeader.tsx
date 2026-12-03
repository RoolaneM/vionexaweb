type Props = { title: string; text?: string; light?: boolean };

export function SectionHeader({ title, text, light = false }: Props) {
  return (
    <div className={`section-header ${light ? 'section-header--light' : ''}`}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
