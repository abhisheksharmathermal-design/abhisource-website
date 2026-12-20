import { CheckCircle2 } from 'lucide-react';
import { verificationChecks } from '@/lib/site';

/** The four checks behind the word "verified". Owner-confirmed list lives in lib/site.ts. */
export function VerifiedChecklist({ compact = false }: { compact?: boolean }) {
  return (
    <div className="stack" style={{ ['--stack' as string]: '24px' }}>
      <ol className={`checks${compact ? '' : ' checks--4'}`} role="list">
        {verificationChecks.map((c, i) => (
          <li className="check reveal" data-delay={String(i % 3)} key={c.title}>
            <span className="check__num"><CheckCircle2 size={16} strokeWidth={1.5} aria-hidden />CHECK {String(i + 1).padStart(2, '0')}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </li>
        ))}
      </ol>
      <p className="note-box reveal">
        A factory is called <strong>verified</strong> only after all four checks. Verification is our screening before we
        send it RFQs. It is not a certification and not a guarantee of every order, which is why we also support
        pre-dispatch inspection.
      </p>
    </div>
  );
}
