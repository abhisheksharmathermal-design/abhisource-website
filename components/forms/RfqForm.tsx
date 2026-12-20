'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { Field, Honeypot, checkFiles } from './Field';
import { rfqSchema, fieldErrors, FILE_RULES, mb } from '@/lib/schemas';
import { rfqCategories, materialOptions, pressureOptions, endOptions, site, waLink } from '@/lib/site';

type Status = 'idle' | 'sending' | 'done';

export function RfqForm({ initialCategory, replacement }: { initialCategory?: string; replacement?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [reference, setReference] = useState('');
  const [tracking, setTracking] = useState(false);
  const [country, setCountry] = useState('India');

  const category = rfqCategories.includes(initialCategory as (typeof rfqCategories)[number]) ? initialCategory : '';
  const isIndia = /^\s*(india|bharat|in)\s*$/i.test(country);

  function collect() {
    const fd = new FormData(formRef.current!);
    const values = Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === 'string')) as Record<string, string>;
    return { fd, values };
  }

  function focusFirstError(errs: Record<string, string>) {
    const first = Object.keys(errs)[0];
    if (first) requestAnimationFrame(() => document.getElementById(`f-${first}`)?.focus());
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError('');
    const { fd, values } = collect();
    const parsed = rfqSchema.safeParse(values);
    const errs = parsed.success ? {} : fieldErrors(parsed.error);
    const file = fd.get('attachment');
    if (file instanceof File && file.size > 0) {
      const fileErr = checkFiles([file], FILE_RULES.rfqExtensions, FILE_RULES.maxFileBytes);
      if (fileErr) errs.attachment = fileErr;
    }
    setErrors(errs);
    if (Object.keys(errs).length) {
      setFormError('Please check the highlighted fields.');
      focusFirstError(errs);
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/inquiries', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields) { setErrors(data.fields); focusFirstError(data.fields); }
        setFormError(data.error || 'Something went wrong. Please try WhatsApp instead.');
        setStatus('idle');
        return;
      }
      setReference(data.reference || '');
      setTracking(Boolean(data.tracking));
      setStatus('done');
      requestAnimationFrame(() => {
        doneRef.current?.focus();
        doneRef.current?.scrollIntoView({ block: 'center' });
      });
    } catch {
      setFormError(`Network error. Please try again, or send the RFQ on WhatsApp ${site.phone.display}.`);
      setStatus('idle');
    }
  }

  function sendOnWhatsApp() {
    const { values: v } = collect();
    const keep = (arr: (string | false | undefined)[]) => arr.filter((l): l is string => Boolean(l));
    const sections = [
      keep([
        'Hello AbhiSource, RFQ:',
        v.category && `Category: ${v.category}`,
        v.material && `Material: ${v.material}`,
        v.size && `Size: ${v.size}`,
        v.pressure && `Pressure class: ${v.pressure}`,
        v.endConnection && `End connection: ${v.endConnection}`,
        v.quantity && `Quantity: ${v.quantity}`,
        (v.city || v.country) && `Delivery: ${[v.city, v.country].filter(Boolean).join(', ')}`,
        v.project && `Project / plant: ${v.project}`,
        v.requiredBy && `Required by: ${v.requiredBy}`,
        v.message && `Notes: ${v.message}`,
      ]),
      keep([[v.name, v.company].filter(Boolean).join(', '), v.gstin && `GSTIN: ${v.gstin}`, v.email, v.phone]),
      ['I will share the datasheet / drawing here.'],
    ].filter((sec) => sec.length);
    window.open(waLink(sections.map((sec) => sec.join('\n')).join('\n\n')), '_blank', 'noopener,noreferrer');
  }

  if (status === 'done') {
    return (
      <div className="card success" role="status" aria-live="polite">
        <CheckCircle2 className="success__icon" size={40} strokeWidth={1.5} aria-hidden />
        <h2 ref={doneRef} tabIndex={-1} className="h3" style={{ fontSize: 34 }}>
          Received — thank you.
        </h2>
        <p className="lead" style={{ marginTop: 12 }}>We&apos;ll review your RFQ and reply by email or WhatsApp.</p>
        {reference && <p className="mono muted" style={{ marginTop: 16 }}>Reference: {reference}</p>}
        {tracking && reference && (
          <p className="muted" style={{ marginTop: 12 }}>
            Keep this reference. You can <Link className="link" href="/rfq/status">track your RFQ</Link> with it and your email address.
          </p>
        )}
        <p className="muted" style={{ marginTop: 16 }}>
          A confirmation has been sent to your email. Forgot a datasheet? Reply to that email, or send it on WhatsApp{' '}
          <a className="link" href={waLink(`Datasheet for RFQ ${reference}`)} target="_blank" rel="noopener noreferrer">{site.phone.display}</a>.
        </p>
        <div className="btn-row" style={{ marginTop: 28 }}>
          <button type="button" className="btn btn--ghost" onClick={() => { setStatus('idle'); setErrors({}); }}>Send another RFQ</button>
          <Link href="/" className="btn btn--ghost">Back to home</Link>
        </div>
      </div>
    );
  }

  const e = errors;
  return (
    <form ref={formRef} className="form card" onSubmit={onSubmit} noValidate encType="multipart/form-data" aria-describedby="rfq-note">
      <input type="hidden" name="kind" value="rfq" />
      <Honeypot />

      {formError && <div className="alert alert--error" role="alert">{formError}</div>}

      <fieldset className="form__group">
        <legend className="form__legend">01 · Your details</legend>
        <div className="form__row">
          <Field name="name" label="Name" required error={e.name}><input className="input" type="text" autoComplete="name" /></Field>
          <Field name="company" label="Company" required error={e.company}><input className="input" type="text" autoComplete="organization" /></Field>
        </div>
        <div className="form__row">
          <Field name="email" label="Email" required error={e.email}><input className="input" type="email" autoComplete="email" inputMode="email" /></Field>
          <Field name="phone" label="Mobile / WhatsApp" required error={e.phone} hint="With country code, e.g. +91 98xxx xxxxx">
            <input className="input" type="tel" autoComplete="tel" inputMode="tel" />
          </Field>
        </div>
        <Field name="gstin" label="GSTIN" error={e.gstin} hint={isIndia ? '15-character GST number, for Indian buyers' : undefined}>
          <input className="input" type="text" maxLength={15} style={{ textTransform: 'uppercase' }} autoComplete="off" />
        </Field>
      </fieldset>

      <fieldset className="form__group">
        <legend className="form__legend">02 · Requirement</legend>
        <div className="form__row">
          <Field name="category" label="Category" required error={e.category}>
            <select className="select" defaultValue={category}>
              <option value="" disabled>Select a category</option>
              {rfqCategories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field name="material" label="Material" error={e.material} hint="e.g. CI, DI, WCB, CF8, CF8M, LCB">
            <input className="input" type="text" list="dl-material" />
          </Field>
        </div>
        <div className="form__row form__row--3">
          <Field name="size" label="Size" error={e.size}><input className="input" type="text" placeholder="e.g. DN 100 / 4 in" /></Field>
          <Field name="pressure" label="Pressure class / rating" error={e.pressure}><input className="input" type="text" list="dl-pressure" /></Field>
          <Field name="endConnection" label="End connection" error={e.endConnection}><input className="input" type="text" list="dl-end" /></Field>
        </div>
        <div className="form__row">
          <Field name="quantity" label="Quantity" required error={e.quantity}><input className="input" type="text" placeholder="e.g. 24 nos" /></Field>
          <Field name="requiredBy" label="Required by" error={e.requiredBy}><input className="input" type="date" /></Field>
        </div>
        <div className="form__row">
          <Field name="city" label="Delivery city" required error={e.city}><input className="input" type="text" autoComplete="address-level2" /></Field>
          <Field name="country" label="Delivery country" required error={e.country}>
            <input className="input" type="text" autoComplete="country-name" defaultValue="India" onChange={(ev) => setCountry(ev.target.value)} />
          </Field>
        </div>
        <Field name="project" label="Project / plant name" error={e.project}><input className="input" type="text" /></Field>
      </fieldset>

      <fieldset className="form__group">
        <legend className="form__legend">03 · Documents &amp; notes</legend>
        <Field name="attachment" label="Datasheet / drawing" error={e.attachment} hint={`PDF, JPG, PNG, DWG or XLSX · max ${mb(FILE_RULES.maxFileBytes)}. Larger drawings: email ${site.email}`}>
          <input className="file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.dwg,.xlsx" />
        </Field>
        <Field name="message" label="Message" error={e.message}>
          <textarea
            className="textarea"
            rows={5}
            defaultValue={replacement ? 'Replacement for an imported / obsolete valve. Old valve make, model and nameplate details: ' : ''}
            placeholder="Service / media, temperature, operation (lever, gear, actuator), documents or inspection needed, anything else."
          />
        </Field>
      </fieldset>

      <datalist id="dl-material">{materialOptions.map((o) => <option key={o} value={o} />)}</datalist>
      <datalist id="dl-pressure">{pressureOptions.map((o) => <option key={o} value={o} />)}</datalist>
      <datalist id="dl-end">{endOptions.map((o) => <option key={o} value={o} />)}</datalist>

      <p id="rfq-note" className="form-note">
        Complete RFQs with datasheets get the fastest response. We aim to reply within 24 working hours.
      </p>

      <div className="form-actions">
        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : <>Send RFQ <Send size={16} strokeWidth={1.5} aria-hidden /></>}
        </button>
        <button type="button" className="btn btn--ghost" onClick={sendOnWhatsApp}>
          <MessageCircle size={17} strokeWidth={1.5} aria-hidden /> Send on WhatsApp instead
        </button>
      </div>
      <p className="small muted">
        By sending, you agree that we share your requirement with suitable partner manufacturers to get quotes. See our{' '}
        <Link className="link" href="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}

/** Reads ?category=...&replacement=1 in the browser so the /rfq page itself stays static. */
export function RfqFormFromParams() {
  const sp = useSearchParams();
  const category = sp.get('category') || undefined;
  const replacement = sp.get('replacement') === '1';
  return <RfqForm key={`${category}-${replacement}`} initialCategory={category} replacement={replacement} />;
}
