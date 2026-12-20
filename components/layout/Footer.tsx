import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { Mail, MessageCircle, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';
import { nav, site, waLink, resources, rfqTemplate, languages } from '@/lib/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo size="lg" />
            <p className="site-footer__tagline">{site.tagline}</p>
            <p className="muted small" style={{ marginTop: 14, maxWidth: '42ch' }}>
              Industrial valve and casting sourcing from partner manufacturers in India. Factory rates, zero markup.
              AbhiSource is a sourcing desk, not a manufacturer.
            </p>
            <p className="mono muted" style={{ marginTop: 18 }}>Udyam: {site.udyam}</p>
            <p className="small muted" style={{ marginTop: 4 }}>{site.udyamNote}</p>
          </div>

          <div>
            <h2>Quick links</h2>
            <ul>
              <li><Link href="/rfq">Send RFQ</Link></li>
              {nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
              <li><Link href="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h2>Buyer resources</h2>
            <ul>
              {resources.map((r) => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)}
              <li><a href={rfqTemplate.href} download>{rfqTemplate.label}</a></li>
              <li><Link href="/guides">All guides</Link></li>
            </ul>
            <h2 style={{ marginTop: 28 }}>Language</h2>
            <ul className="site-footer__langs">
              {languages.map((l) => <li key={l.href}><Link href={l.href} hrefLang={l.lang} lang={l.lang}>{l.label}</Link></li>)}
            </ul>
          </div>

          <div className="site-footer__contact">
            <h2>Contact</h2>
            <ul>
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} strokeWidth={1.5} aria-hidden />WhatsApp {site.phone.display}</a></li>
              <li><a href={site.phone.tel}><Phone size={17} strokeWidth={1.5} aria-hidden />{site.phone.display}</a></li>
              <li><a href={`mailto:${site.email}`}><Mail size={17} strokeWidth={1.5} aria-hidden />{site.email}</a></li>
              <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} strokeWidth={1.5} aria-hidden />LinkedIn</a></li>
              <li><a href={site.instagram.url} target="_blank" rel="noopener noreferrer"><Instagram size={17} strokeWidth={1.5} aria-hidden />Instagram {site.instagram.handle}</a></li>
              <li><span><MapPin size={17} strokeWidth={1.5} aria-hidden />{site.location}</span></li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} AbhiSource. All rights reserved.</span>
          <span className="mono">{site.coordinates}</span>
        </div>
      </div>
    </footer>
  );
}
