'use client';

import { useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Field } from './Field';
import { rfqStatuses, type RfqStatusKey } from '@/lib/rfq-status';
import { waLink } from '@/lib/site';

type Result = { reference: string; status: RfqStatusKey; note: string; createdAt: string; updatedAt: string; summary: string };

const fmt = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export function StatusForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [inactive, setInactive] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(formRef.current!);
    const reference = String(fd.get('reference') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const errs: Record<string, string> = {};
    if (!reference) errs.reference = 'Enter your RFQ reference';
    if (!email) errs.email = 'Enter your email address';
    setErrors(errs);
    setFormError('');
    setResult(null);
    if (Object.keys(errs).length) return;
    setBusy(true);
    try {
      const res = await fetch('/api/rfq-status', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ reference, email }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields) setErrors(data.fields);
        setInactive(Boolean(data.inactive));
        setFormError(data.error || 'Something went wrong. Please WhatsApp your reference instead.');
      } else {
        setResult(data as Result);
      }
    } catch {
      setFormError('Network error. Please try again, or WhatsApp your reference.');
    } finally {
      setBusy(false);
    }
  }

  const currentIndex = result ? rfqStatuses.findIndex((s) => s.key === result.status) : -1;
  const current = currentIndex >= 0 ? rfqStatuses[currentIndex] : null;

  return (
    <div className="stack" style={{ ['--stack' as string]: '24px' }}>
      <form ref={formRef} className="form card" onSubmit={onSubmit} noValidate>
        {formError && (
          <div className={`alert ${inactive ? 'alert--warn' : 'alert--error'}`} role="alert">
            {formError}{' '}
            {inactive && <a className="link" href={waLink('Hello AbhiSource, status of my RFQ please. Reference: ')} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>}
          </div>
        )}
        <div className="form__row">
          <Field name="reference" label="RFQ reference" required error={errors.reference} hint="8 characters, from your confirmation email">
            <input className="input mono" type="text" maxLength={12} autoComplete="off" spellCheck={false} style={{ textTransform: 'uppercase' }} />
          </Field>
          <Field name="email" label="Email used for the RFQ" required error={errors.email}>
            <input className="input" type="email" autoComplete="email" inputMode="email" />
          </Field>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn" disabled={busy}>
            {busy ? 'Checking…' : <>Check status <Search size={16} strokeWidth={1.5} aria-hidden /></>}
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {result && current && (
          <div className="card">
            <p className="eyebrow">Reference {result.reference}</p>
            <h2 className="h3" style={{ fontSize: 30 }}>{current.label}</h2>
            <p className="lead" style={{ marginTop: 8 }}>{current.text}</p>
            {result.note && <p className="note-box" style={{ marginTop: 16 }}>{result.note}</p>}
            <p className="small muted" style={{ marginTop: 16 }}>
              {result.summary && <>{result.summary} · </>}Received {fmt(result.createdAt)} · Last updated {fmt(result.updatedAt)}
            </p>
            <ol className="status-steps" style={{ marginTop: 20 }}>
              {rfqStatuses.map((s, i) => (
                <li key={s.key} className={i < currentIndex ? 'is-done' : i === currentIndex ? 'is-current' : undefined} aria-current={i === currentIndex ? 'step' : undefined}>
                  <span>{s.label}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
