export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: React.ReactNode; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="hero" style={{ paddingBottom: 'clamp(48px, 6vw, 88px)' }}>
      <div className="container" style={{ position: 'relative' }}>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1--page display" style={{ maxWidth: '18ch' }}>{title}</h1>
        {lead && <p className="lead" style={{ marginTop: 24 }}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}
