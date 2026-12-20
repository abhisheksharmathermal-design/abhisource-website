'use client';

import { cloneElement, isValidElement, useEffect, useRef } from 'react';

type FieldProps = {
  name: string;
  label: string;
  required?: boolean;
  hint?: React.ReactNode;
  error?: string;
  children: React.ReactElement<Record<string, unknown>>;
};

/** Label + control + hint + error, wired with ids and aria attributes. */
export function Field({ name, label, required, hint, error, children }: FieldProps) {
  const id = `f-${name}`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(' ') || undefined;
  const control = isValidElement(children)
    ? cloneElement(children, {
        id,
        name,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
        required,
      })
    : children;
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required ? <span className="req" aria-hidden>*</span> : <span className="hint"> (optional)</span>}
      </label>
      {control}
      {hint && <span id={hintId} className="hint">{hint}</span>}
      {error && <span id={errId} className="field__error">{error}</span>}
    </div>
  );
}

/**
 * Spam traps: a hidden field people never fill, and the time spent on the form
 * (bots submit within a second or two). The server pretends success and sends nothing.
 */
export function Honeypot() {
  const elapsedRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const input = elapsedRef.current;
    const form = input?.form;
    if (!input || !form) return;
    const started = Date.now();
    const stamp = () => { input.value = String(Date.now() - started); };
    form.addEventListener('submit', stamp, true);
    return () => form.removeEventListener('submit', stamp, true);
  }, []);
  return (
    <div className="trap" aria-hidden>
      <label htmlFor="websiteTrap">Leave this field empty</label>
      <input id="websiteTrap" name="websiteTrap" type="text" tabIndex={-1} autoComplete="off" />
      <input ref={elapsedRef} type="hidden" name="formElapsedMs" defaultValue="" />
    </div>
  );
}

export function checkFiles(files: File[], allowed: string[], maxBytes: number): string | null {
  for (const f of files) {
    const ext = (f.name.split('.').pop() || '').toLowerCase();
    if (!allowed.includes(ext)) return `"${f.name}" is not an allowed type. Use ${allowed.join(', ').toUpperCase()}.`;
    if (f.size > maxBytes) return `"${f.name}" is larger than ${Math.round(maxBytes / 1024 / 1024)} MB.`;
  }
  return null;
}
