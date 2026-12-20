import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone, Mail, CheckCircle2, Scale } from 'lucide-react';
import { site, waLink, languages } from '@/lib/site';

export type LangContent = {
  lang: 'hi' | 'gu';
  eyebrow: string;
  title: [string, string];
  lead: string;
  ctaRfq: string;
  ctaWa: string;
  waText: string;
  notMaker: string;
  howTitle: string;
  steps: [string, string][];
  payTitle: string;
  payPoints: string[];
  productsTitle: string;
  products: string[];
  productsNote: string;
  verifiedTitle: string;
  verifiedLead: string;
  checks: [string, string][];
  verifiedNote: string;
  policyTitle: string;
  policy: string[];
  contactTitle: string;
  contactLead: string;
  formNote: string;
  englishLink: string;
  labels: { whatsapp: string; phone: string; email: string; udyam: string };
  udyamNote: string;
};

export function LangHome({ c, fontClass }: { c: LangContent; fontClass: string }) {
  return (
    <div lang={c.lang} className={`i18n ${fontClass}`}>
      <section className="hero" aria-labelledby="l-hero">
        <div className="container" style={{ position: 'relative' }}>
          <nav className="lang-switch" aria-label="Language / भाषा / ભાષા" style={{ marginBottom: 28 }}>
            {languages.map((l) => (
              <Link key={l.href} href={l.href} hrefLang={l.lang} lang={l.lang} aria-current={l.lang === c.lang ? 'page' : undefined}>{l.label}</Link>
            ))}
          </nav>
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 id="l-hero" className="h1--page">{c.title[0]} <span className="accent">{c.title[1]}</span></h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: '46ch' }}>{c.lead}</p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/rfq" className="btn">{c.ctaRfq} <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
            <a href={waLink(c.waText)} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} strokeWidth={1.5} aria-hidden /> {c.ctaWa}
            </a>
          </div>
          <p className="muted" style={{ marginTop: 24 }}>{c.notMaker}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="l-how" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 id="l-how" className="h2" style={{ marginBottom: 40 }}>{c.howTitle}</h2>
          <ol className="steps" role="list">
            {c.steps.map(([t, d], i) => (
              <li className="step" key={t}>
                <div className="step__num">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="h3" style={{ fontSize: 21, marginBottom: 8 }}>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="l-pay">
        <div className="container split">
          <div>
            <h2 id="l-pay" className="h2">{c.payTitle}</h2>
            <ul className="bullets" style={{ marginTop: 24 }}>{c.payPoints.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div>
            <h2 className="h2">{c.productsTitle}</h2>
            <ul className="bullets" style={{ marginTop: 24 }}>{c.products.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="muted small" style={{ marginTop: 16 }}>{c.productsNote}</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="l-ver">
        <div className="container">
          <h2 id="l-ver" className="h2">{c.verifiedTitle}</h2>
          <p className="lead" style={{ marginTop: 16, marginBottom: 32 }}>{c.verifiedLead}</p>
          <ol className="checks checks--4" role="list">
            {c.checks.map(([t, d], i) => (
              <li className="check" key={t}>
                <span className="check__num"><CheckCircle2 size={16} strokeWidth={1.5} aria-hidden />{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <p className="note-box" style={{ marginTop: 24 }}>{c.verifiedNote}</p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="l-pol">
        <div className="container split">
          <div className="card">
            <h2 id="l-pol" className="h3" style={{ marginBottom: 18 }}>{c.policyTitle}</h2>
            <ul className="policy">{c.policy.map((p) => <li key={p}><Scale size={18} strokeWidth={1.5} aria-hidden /><span>{p}</span></li>)}</ul>
          </div>
          <div>
            <h2 className="h2">{c.contactTitle}</h2>
            <p className="lead" style={{ marginTop: 16 }}>{c.contactLead}</p>
            <dl className="kv" style={{ marginTop: 28 }}>
              <div><dt>{c.labels.whatsapp}</dt><dd><a href={waLink(c.waText)} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><MessageCircle size={16} strokeWidth={1.5} aria-hidden /><span lang="en">{site.phone.display}</span></a></dd></div>
              <div><dt>{c.labels.phone}</dt><dd><a href={site.phone.tel} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><Phone size={16} strokeWidth={1.5} aria-hidden /><span lang="en">{site.phone.display}</span></a></dd></div>
              <div><dt>{c.labels.email}</dt><dd><a href={`mailto:${site.email}`} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><Mail size={16} strokeWidth={1.5} aria-hidden /><span lang="en">{site.email}</span></a></dd></div>
              <div><dt>{c.labels.udyam}</dt><dd><span className="mono" lang="en">{site.udyam}</span><br /><span className="small muted">{c.udyamNote}</span></dd></div>
            </dl>
            <p className="muted small" style={{ marginTop: 20 }}>{c.formNote}</p>
            <div className="btn-row" style={{ marginTop: 20 }}>
              <Link href="/rfq" className="btn">{c.ctaRfq} <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
              <Link href="/" className="btn btn--ghost" hrefLang="en" lang="en">{c.englishLink}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
