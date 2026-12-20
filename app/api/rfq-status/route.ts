import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseAdmin } from '@/lib/supabase';
import { rfqStatuses, REFERENCE_RE } from '@/lib/rfq-status';
import { site } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) { hits.set(ip, recent); return true; }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

const lookupSchema = z.object({
  reference: z.string().trim().transform((v) => v.replace(/^#|\s/g, '').toUpperCase()).pipe(z.string().regex(REFERENCE_RE, 'Enter the 8-character reference from your confirmation email')),
  email: z.string().trim().toLowerCase().pipe(z.email('Enter the email address you used for the RFQ')),
});

const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status });
const notFoundMsg = `We could not find an RFQ with that reference and email. Check both, or WhatsApp your reference to ${site.phone.display}.`;

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
  if (rateLimited(ip)) return json(429, { error: `Too many lookups. Please try again later, or WhatsApp ${site.phone.display}.` });

  const supabase = supabaseAdmin();
  if (!supabase) {
    return json(503, { error: `Online tracking is not active yet. WhatsApp your reference to ${site.phone.display} and we will update you.`, inactive: true });
  }

  const body = await req.json().catch(() => null);
  const parsed = lookupSchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? 'form');
      if (!fields[k]) fields[k] = issue.message;
    }
    return json(400, { error: 'Please check the highlighted fields.', fields });
  }

  const { reference, email } = parsed.data;
  const { data, error } = await supabase
    .from('inquiries')
    .select('reference, status, status_note, created_at, updated_at, contact_email, payload')
    .eq('reference', reference)
    .eq('kind', 'buyer')
    .maybeSingle();

  if (error) {
    console.error('Status lookup failed', reference, error.message);
    return json(502, { error: `Tracking is unavailable just now. WhatsApp your reference to ${site.phone.display}.` });
  }
  if (!data || String(data.contact_email).toLowerCase() !== email) return json(404, { error: notFoundMsg });

  const known = rfqStatuses.some((s) => s.key === data.status);
  const payload = (data.payload || {}) as Record<string, unknown>;
  return json(200, {
    reference: data.reference,
    status: known ? data.status : 'received',
    note: typeof data.status_note === 'string' ? data.status_note : '',
    createdAt: data.created_at,
    updatedAt: data.updated_at || data.created_at,
    summary: [payload.category, payload.quantity].filter((v) => typeof v === 'string' && v).join(' · '),
  });
}
