'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { nav, site, waLink, languages } from '@/lib/site';
import { Logo } from '@/components/ui/Logo';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container site-header__inner">
        <Link href="/" className="site-header__logo" aria-label="AbhiSource home">
          <Logo priority />
        </Link>

        <nav className="site-nav" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link href="/rfq" className="btn btn--sm">
            Send RFQ <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          <Link href="/" className="mobile-nav__link">Home</Link>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="mobile-nav__link" aria-current={pathname === item.href ? 'page' : undefined}>
              {item.label}
              <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden />
            </Link>
          ))}
          <Link href="/rfq/status" className="mobile-nav__link">
            Track your RFQ
            <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden />
          </Link>
          <div className="mobile-nav__langs" aria-label="Language">
            {languages.map((l) => (
              <Link key={l.href} href={l.href} hrefLang={l.lang} lang={l.lang} aria-current={pathname === l.href ? 'page' : undefined}>{l.label}</Link>
            ))}
          </div>
          <div className="mobile-nav__foot">
            <Link href="/rfq" className="btn btn--block">Send Your RFQ</Link>
            <a href={waLink()} className="btn btn--ghost btn--block" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} strokeWidth={1.5} aria-hidden /> WhatsApp {site.phone.display}
            </a>
            <a href={site.phone.tel} className="btn btn--ghost btn--block">
              <Phone size={18} strokeWidth={1.5} aria-hidden /> Call {site.phone.display}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
