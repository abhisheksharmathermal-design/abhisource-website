'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Send } from 'lucide-react';
import { Field, Honeypot, checkFiles } from './Field';
import { partnerSchema, fieldErrors, FILE_RULES, mb } from '@/lib/schemas';
import { site, waLink } from '@/lib/site';

export function PartnerForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [reference, setReference] = useState('');

  function focusFirst(errs: Record<string, string>) {
    const first = Object.keys(errs)[0];
    if (first) requestAnimationFrame(() => document.getElementById(`f-${first}`)?.focus());
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setFormError('');
    const fd = new FormData(formRef.current!);
    const values = Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === 'string'));
    const parsed = partnerSchema.safeParse(values);
    const errs = parsed.success ? {} : fieldErrors(parsed.error);

    const photos = fd.getAll('photos').filter((f): f is File => f instanceof File && f.size > 0);
    const catalogue = fd.getAll('catalogue').filter((f): f is File => f instanceof File && f.size > 0);
    if (photos.length > FILE_RULES.maxPhotos) errs.photos = `Please attach at most ${FILE_RULES.maxPhotos} photos.`;
    const pErr = checkFiles(photos, FILE_RULES.partnerExtensions, FILE_RULES.maxFileBytes);
    if (pErr) errs.photos = pErr;
    const cErr = checkFiles(catalogue, ['pdf', 'jpg', 'jpeg', 'png'], FILE_RULES.maxFileBytes);
    if (cErr) errs.catalogue = cErr;
    const total = [...photos, ...catalogue].reduce((s, f) => s + f.size, 0);
    if (total > FILE_RULES.maxTotalBytes) errs.photos = `All files together must be under ${mb(FILE_RULES.maxTotalBytes)}. Send the rest by email.`;

    setErrors(errs);
    if (Object.keys(errs).length) { setFormError('Please check the highlighted fields.'); focusFirst(errs); return; }

    setStatus('sending');
    try {
      const res = await fetch('/api/inquiries', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields) { setErrors(data.fields); focusFirst(data.fields); }
        setFormError(data.error || 'Something went wrong. Please try WhatsApp instead.');
        setStatus('idle');
        return;
      }
      setReference(data.reference || '');
      setStatus('done');
      requestAnimationFrame(() => { doneRef.current?.focus(); doneRef.current?.scrollIntoView({ block: 'center' }); });
    } catch {
      setFormError(`Network error. Please try again, or WhatsApp ${site.phone.display}.`);
      setStatus('idle');
    }
  }

  if (status === 'done') {
    return (
      <div className="card success" role="status" aria-live="polite">
        <CheckCircle2 className="success__icon" size={40} strokeWidth={1.5} aria-hidden />
        <h2 ref={doneRef} tabIndex={-1} className="h3" style={{ fontSize: 34 }}>Application received — thank you.</h2>
        <p className="lead" style={{ marginTop: 12 }}>We&apos;ll review your products and capabilities and reply by email or WhatsApp.</p>
        {reference && <p className="mono muted" style={{ marginTop: 16 }}>Reference: {reference}</p>}
        <div className="btn-row" style={{ marginTop: 28 }}><Link href="/" className="btn btn--ghost">Back to home</Link></div>
      </div>
    );
  }

  const e = errors;
  return (
    <form ref={formRef} className="form card" onSubmit={onSubmit} noValidate encType="multipart/form-data">
      <input type="hidden" name="kind" value="partner" />
      <Honeypot />
      {formError && <div className="alert alert--error" role="alert">{formError}</div>}

      <fieldset className="form__group">
        <legend className="form__legend">01 · Company</legend>
        <div className="form__row">
          <Field name="company" label="Company" required error={e.company}><input className="input" type="text" autoComplete="organization" /></Field>
          <Field name="name" label="Contact person" required error={e.name}><input className="input" type="text" autoComplete="name" /></Field>
        </div>
        <div className="form__row">
          <Field name="email" label="Email" required error={e.email}><input className="input" type="email" autoComplete="email" inputMode="email" /></Field>
          <Field name="phone" label="Mobile / WhatsApp" required error={e.phone}><input className="input" type="tel" autoComplete="tel" inputMode="tel" /></Field>
        </div>
        <div className="form__row">
          <Field name="city" label="City" required error={e.city}><input className="input" type="text" autoComplete="address-level2" placeholder="e.g. Ahmedabad, Rajkot, Vadodara" /></Field>
          <Field name="website" label="Website" error={e.website}><input className="input" type="text" inputMode="url" autoComplete="url" placeholder="www.example.com" /></Field>
        </div>
      </fieldset>

      <fieldset className="form__group">
        <legend className="form__legend">02 · Capability</legend>
        <Field name="products" label="Products you make" required error={e.products} hint="e.g. CI / DI butterfly valves, cast steel gate valves, valve body castings">
          <textarea className="textarea" rows={3} style={{ minHeight: 96 }} />
        </Field>
        <div className="form__row">
          <Field name="materials" label="Materials" error={e.materials}><input className="input" type="text" placeholder="e.g. CI, DI, WCB, CF8M" /></Field>
          <Field name="sizeRange" label="Size range" error={e.sizeRange}><input className="input" type="text" placeholder="e.g. DN 15 to DN 600" /></Field>
        </div>
        <Field name="certifications" label="Certifications" error={e.certifications} hint="Only what you currently hold, e.g. ISO 9001, API, IBR, CE">
          <input className="input" type="text" />
        </Field>
      </fieldset>

      <fieldset className="form__group">
        <legend className="form__legend">03 · Photos &amp; catalogue</legend>
        <div className="form__row">
          <Field name="photos" label="Plant photos" error={e.photos} hint={`Up to ${FILE_RULES.maxPhotos} JPG / PNG / PDF, max ${mb(FILE_RULES.maxTotalBytes)} for all files together`}>
            <input className="file-input" type="file" multiple accept=".jpg,.jpeg,.png,.pdf" />
          </Field>
          <Field name="catalogue" label="Catalogue" error={e.catalogue} hint={`PDF, JPG or PNG, max ${mb(FILE_RULES.maxFileBytes)}`}>
            <input className="file-input" type="file" accept=".pdf,.jpg,.jpeg,.png" />
          </Field>
        </div>
        <Field name="message" label="Message" error={e.message}><textarea className="textarea" rows={4} /></Field>
      </fieldset>

      <div className="form-actions">
        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : <>Apply as Partner Factory <Send size={16} strokeWidth={1.5} aria-hidden /></>}
        </button>
        <a className="text-link" href={waLink('Hello AbhiSource, we are a manufacturer and would like to become a partner factory.')} target="_blank" rel="noopener noreferrer">
          Or WhatsApp {site.phone.display}
        </a>
      </div>
      <p className="small muted">See our <Link className="link" href="/privacy">privacy policy</Link>.</p>
    </form>
  );
}
