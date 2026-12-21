import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { Mail, MessageCircle, Phone, Download } from 'lucide-react';
import { RfqForm, RfqFormFromParams } from '@/components/forms/RfqForm';
import { site, waLink, rfqTemplate } from '@/lib/site';
import { Breadcrumbs } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Send a Valve RFQ · Get up to 3 Factory Quotes',
  description:
    'Send one valve or casting RFQ. We match partner manufacturers in India and send up to 3 factory quotes side by side. Zero markup, no fee for buyers.',
  alternates: { canonical: '/rfq' },
};

export default function RfqPage() {

  return (
    <>
    <Breadcrumbs trail={[['Send RFQ', '/rfq']]} />
    <section className="hero" style={{ paddingBottom: 'var(--section)' }}>
      <div className="container split">
        <div className="split__sticky">
          <p className="eyebrow">Send RFQ</p>
          <h1 className="h1--page display">One RFQ. <span className="accent">Up to 3 factory quotes.</span></h1>
          <p className="lead" style={{ marginTop: 24 }}>
            Tell us what you need. We match it with suitable partner manufacturers in India and send you comparable
            quotes on one page.
          </p>
          <ul className="bullets" style={{ marginTop: 28 }}>
            <li>You pay the factory rate. No markup, no fee to AbhiSource.</li>
            <li>A datasheet, drawing or nameplate photo gets the fastest, most accurate quotes.</li>
            <li>We aim to reply within 24 working hours.</li>
          </ul>
          <div className="card" style={{ marginTop: 28, padding: 22 }}>
            <p style={{ margin: 0 }}><strong style={{ color: 'var(--text-strong)' }}>Many line items?</strong> Fill in our Excel template and attach it below.</p>
            <div className="btn-row" style={{ marginTop: 14 }}>
              <a href={rfqTemplate.href} download className="btn btn--ghost btn--sm"><Download size={15} strokeWidth={1.5} aria-hidden /> {rfqTemplate.label}</a>
            </div>
            <p className="small muted" style={{ marginTop: 12, marginBottom: 0 }}>
              Old imported valve? See <Link className="link" href="/replacement">replacement sourcing</Link>. Already sent an RFQ?{' '}
              <Link className="link" href="/rfq/status">Track it</Link>.
            </p>
          </div>
          <dl className="kv" style={{ marginTop: 36 }}>
            <div><dt>WhatsApp</dt><dd><a href={waLink()} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><MessageCircle size={16} strokeWidth={1.5} aria-hidden />{site.phone.display}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={site.phone.tel} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><Phone size={16} strokeWidth={1.5} aria-hidden />{site.phone.display}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><Mail size={16} strokeWidth={1.5} aria-hidden />{site.email}</a></dd></div>
          </dl>
        </div>
        <div id="form">
          <Suspense fallback={<RfqForm />}>
            <RfqFormFromParams />
          </Suspense>
        </div>
      </div>
    </section>
    </>
  );
}
