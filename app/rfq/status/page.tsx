import type { Metadata } from 'next';
import { MessageCircle } from 'lucide-react';
import { StatusForm } from '@/components/forms/StatusForm';
import { rfqStatuses } from '@/lib/rfq-status';
import { site, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Track Your RFQ',
  description: 'Check the status of an RFQ sent to AbhiSource using the reference from your confirmation email.',
  alternates: { canonical: '/rfq/status' },
};

export default function RfqStatusPage() {
  return (
    <section className="hero" style={{ paddingBottom: 'var(--section)' }}>
      <div className="container split">
        <div>
          <p className="eyebrow">Track your RFQ</p>
          <h1 className="h1--page display">Where is <span className="accent">my RFQ?</span></h1>
          <p className="lead" style={{ marginTop: 24 }}>
            Enter the reference from your confirmation email and the email address you used. We update the status as your
            RFQ moves along.
          </p>
          <ol className="status-steps" style={{ marginTop: 28 }} aria-label="RFQ stages">
            {rfqStatuses.map((s) => <li key={s.key}><span>{s.label}</span></li>)}
          </ol>
          <p className="muted" style={{ marginTop: 24 }}>
            Prefer to ask?{' '}
            <a className="link" href={waLink('Hello AbhiSource, status of my RFQ please. Reference: ')} target="_blank" rel="noopener noreferrer" style={{ whiteSpace: 'nowrap' }}>
              <MessageCircle size={15} strokeWidth={1.5} aria-hidden style={{ verticalAlign: '-2px', marginRight: 6 }} />WhatsApp {site.phone.display}
            </a>
          </p>
        </div>
        <StatusForm />
      </div>
    </section>
  );
}
