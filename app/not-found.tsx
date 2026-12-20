import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="hero" style={{ paddingBottom: 'var(--section)' }}>
      <div className="container" style={{ position: 'relative' }}>
        <p className="eyebrow">404</p>
        <h1 className="h1--page display">Page <span className="accent">not found.</span></h1>
        <p className="lead" style={{ marginTop: 20 }}>The page you are looking for has moved or does not exist.</p>
        <div className="btn-row" style={{ marginTop: 32 }}>
          <Link href="/" className="btn">Go to home</Link>
          <Link href="/rfq" className="btn btn--ghost">Send RFQ</Link>
        </div>
      </div>
    </section>
  );
}
