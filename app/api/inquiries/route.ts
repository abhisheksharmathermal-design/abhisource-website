import { NextRequest, NextResponse } from 'next/server';
import { randomBytes, randomUUID } from 'crypto';
import { rfqSchema, partnerSchema, fieldErrors, FILE_RULES, mb, type RfqData, type PartnerData } from '@/lib/schemas';
import { smtpConfigured, sendLead, sendAutoReply, renderTable, type MailAttachment } from '@/lib/mail';
import { site } from '@/lib/site';
import { supabaseAdmin } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* ---------- rate limiting (per server instance, per IP) ---------- */
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) { hits.set(ip, recent); return true; }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return false;
}

/* ---------- attachment checks ---------- */
const MIME: Record<string, string> = {
  pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
  dwg: 'application/acad',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
};
function magicOk(ext: string, b: Uint8Array) {
  const starts = (sig: number[]) => sig.every((x, i) => b[i] === x);
  switch (ext) {
    case 'pdf': return starts([0x25, 0x50, 0x44, 0x46]);
    case 'jpg': case 'jpeg': return starts([0xff, 0xd8, 0xff]);
    case 'png': return starts([0x89, 0x50, 0x4e, 0x47]);
    case 'xlsx': return starts([0x50, 0x4b, 0x03, 0x04]);
    case 'dwg': return starts([0x41, 0x43]); // "AC10xx"
    default: return false;
  }
}

class UserError extends Error {}

async function readFiles(form: FormData, field: string, allowed: string[], maxCount: number): Promise<MailAttachment[]> {
  const files = form.getAll(field).filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > maxCount) throw new UserError(`Please attach at most ${maxCount} file(s).`);
  const out: MailAttachment[] = [];
  for (const file of files) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (!allowed.includes(ext)) throw new UserError(`"${file.name}" is not an allowed file type (${allowed.join(', ').toUpperCase()}).`);
    if (file.size > FILE_RULES.maxFileBytes) throw new UserError(`"${file.name}" is larger than ${mb(FILE_RULES.maxFileBytes)}. Send larger files by email or WhatsApp.`);
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!magicOk(ext, bytes)) throw new UserError(`"${file.name}" does not look like a valid ${ext.toUpperCase()} file.`);
    out.push({
      filename: file.name.replace(/[^\w.\- ]/g, '_').slice(-100) || `attachment.${ext}`,
      content: Buffer.from(bytes),
      contentType: MIME[ext],
    });
  }
  return out;
}

const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status });
const fallbackMsg = `Please send your details by WhatsApp on ${site.phone.display} or email ${site.email}.`;

/* ---------- optional Supabase archive ---------- */
/** Stores the inquiry. Returns true when it was saved, so the buyer can track it on /rfq/status. */
async function archive(reference: string, kind: 'rfq' | 'partner', data: RfqData | PartnerData, fileNames: string[]): Promise<boolean> {
  const supabase = supabaseAdmin();
  if (!supabase) return false;
  try {
    const { websiteTrap: _trap, ...payload } = data;
    void _trap;
    const { error } = await supabase.from('inquiries').insert({
      id: randomUUID(),
      reference,
      status: 'received',
      kind: kind === 'rfq' ? 'buyer' : 'manufacturer',
      contact_name: data.name,
      contact_email: data.email,
      contact_phone: data.phone,
      payload: { ...payload, attachments: fileNames },
      attachment_path: null,
    });
    if (error) { console.error('Supabase archive failed', reference, error.message); return false; }
    return true;
  } catch (e) {
    console.error('Supabase archive exception', reference, e instanceof Error ? e.message : e);
    return false;
  }
}

export async function POST(req: NextRequest) {
  const reference = randomBytes(4).toString('hex').toUpperCase();
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
    if (rateLimited(ip)) return json(429, { error: `Too many submissions from your network in the last hour. ${fallbackMsg}` });

    const length = Number(req.headers.get('content-length') || 0);
    if (length > FILE_RULES.maxTotalBytes + 1024 * 1024) return json(413, { error: `Attachments are too large. Keep the total under ${mb(FILE_RULES.maxTotalBytes)}, and send larger files by email or WhatsApp.` });

    if (!smtpConfigured()) {
      console.error('SMTP is not configured: set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_TO_EMAIL');
      return json(503, { error: `Our form is temporarily unavailable. ${fallbackMsg}` });
    }

    const form = await req.formData();
    const fields = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === 'string'));

    // Honeypot: bots fill the hidden field. Pretend success, send nothing.
    if (typeof fields.websiteTrap === 'string' && fields.websiteTrap.length > 0) {
      return json(200, { ok: true, reference });
    }
    // Filled in under 3 seconds: a script, not a person. Same silent treatment.
    const elapsed = Number(fields.formElapsedMs);
    if (Number.isFinite(elapsed) && elapsed > 0 && elapsed < 3000) {
      return json(200, { ok: true, reference });
    }

    if (fields.kind === 'rfq') {
      const parsed = rfqSchema.safeParse(fields);
      if (!parsed.success) return json(400, { error: 'Please check the highlighted fields.', fields: fieldErrors(parsed.error) });
      const d = parsed.data;
      const files = await readFiles(form, 'attachment', FILE_RULES.rfqExtensions, 1);
      const summary = [d.category, d.size, d.material, `qty ${d.quantity}`].filter(Boolean).join(', ');
      const rows: [string, string][] = [
        ['Reference', reference], ['Name', d.name], ['Company', d.company], ['GSTIN', d.gstin],
        ['Email', d.email], ['Mobile / WhatsApp', d.phone], ['Category', d.category], ['Material', d.material],
        ['Size', d.size], ['Pressure class / rating', d.pressure], ['End connection', d.endConnection],
        ['Quantity', d.quantity], ['Delivery city', d.city], ['Country', d.country], ['Project / plant', d.project],
        ['Required by', d.requiredBy], ['Message', d.message],
        ['Attachment', files.map((f) => f.filename).join(', ') || 'None'],
      ];
      const { text, html } = renderTable(`New RFQ - ${d.category}`, rows, 'Reply to this email to answer the buyer directly. Sent from the AbhiSource website RFQ form.');
      await sendLead({
        subject: `RFQ ${reference} | ${d.category} | ${d.quantity} | ${d.company} | ${d.city}`.replace(/[\r\n]/g, ' ').slice(0, 180),
        replyTo: d.email, text, html, attachments: files,
      });
      const tracking = await archive(reference, 'rfq', d, files.map((f) => f.filename));
      await sendAutoReply({ to: d.email, name: d.name, kind: 'rfq', reference, summary, tracking })
        .catch((e) => console.error('Auto-reply failed', reference, e instanceof Error ? e.message : e));
      return json(201, { ok: true, reference, tracking });
    }

    if (fields.kind === 'partner') {
      const parsed = partnerSchema.safeParse(fields);
      if (!parsed.success) return json(400, { error: 'Please check the highlighted fields.', fields: fieldErrors(parsed.error) });
      const d = parsed.data;
      const photos = await readFiles(form, 'photos', FILE_RULES.partnerExtensions, FILE_RULES.maxPhotos);
      const catalogue = await readFiles(form, 'catalogue', ['pdf', 'jpg', 'jpeg', 'png'], 1);
      const files = [...photos, ...catalogue];
      const total = files.reduce((s, f) => s + f.content.length, 0);
      if (total > FILE_RULES.maxTotalBytes) return json(413, { error: `Attachments are too large. Keep the total under ${mb(FILE_RULES.maxTotalBytes)}, and send larger files by email or WhatsApp.` });
      const rows: [string, string][] = [
        ['Reference', reference], ['Company', d.company], ['Contact person', d.name], ['Email', d.email],
        ['Mobile / WhatsApp', d.phone], ['City', d.city], ['Products', d.products], ['Materials', d.materials],
        ['Size range', d.sizeRange], ['Certifications (as held)', d.certifications], ['Website', d.website],
        ['Message', d.message], ['Attachments', files.map((f) => f.filename).join(', ') || 'None'],
      ];
      const { text, html } = renderTable(`New partner factory application - ${d.company}`, rows, 'Reply to this email to answer the manufacturer directly. Sent from the AbhiSource website partner form.');
      await sendLead({
        subject: `PARTNER ${reference} | ${d.company} | ${d.city}`.replace(/[\r\n]/g, ' ').slice(0, 180),
        replyTo: d.email, text, html, attachments: files,
      });
      await sendAutoReply({ to: d.email, name: d.name, kind: 'partner', reference })
        .catch((e) => console.error('Auto-reply failed', reference, e instanceof Error ? e.message : e));
      await archive(reference, 'partner', d, files.map((f) => f.filename));
      return json(201, { ok: true, reference });
    }

    return json(400, { error: 'Unknown form type.' });
  } catch (e) {
    if (e instanceof UserError) return json(400, { error: e.message });
    console.error('Inquiry failed', reference, e instanceof Error ? `${e.name}: ${e.message}` : e);
    return json(502, { error: `We could not send your form just now. ${fallbackMsg}` });
  }
}
