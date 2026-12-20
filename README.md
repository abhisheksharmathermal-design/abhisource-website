# AbhiSource website

Next.js 15 (App Router, TypeScript) site for **AbhiSource — your outsourced valve purchase desk**.
Valve and casting sourcing from Ahmedabad: one RFQ, up to 3 factory quotes, factory rates, zero markup.

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/rfq` | Send RFQ (form, WhatsApp fallback). `?category=Butterfly` pre-selects a category |
| `/products` | Valves and castings, each with "Request quote" |
| `/how-we-work` | Process timeline, checklists, who pays what |
| `/manufacturers` | Partner factory benefits and application form |
| `/about` | Founder, mission, contact |
| `/privacy` | Privacy policy |

Old URLs `/contact`, `/why-abhisource` and `/gulf-buyers` redirect to the closest new page (`next.config.ts`).

## Brand and images

- `public/brand/emblem.png`: the gold A + globe emblem, cut from the official logo artwork. Used with the
  typeset "AbhiSource" wordmark in the header and footer (`components/ui/Logo.tsx`).
- `public/brand/abhisource-logo-full.jpg`: the full logo artwork (used in search data).
- `app/icon.png`, `app/apple-icon.png`: favicon and phone home-screen icon.
- `public/images/founder-abhishek-sharma.jpg`: founder photo on `/about`.
- `public/images/products/`: product images (AI-generated, marked "Illustrative" on the site).

## Where to change things

- **All contact data, the phone number, links, Udyam number, product list:** `lib/site.ts` (one file).
- Colours, type, spacing, components: `app/globals.css`.
- Form fields and validation (shared by browser and server): `lib/schemas.ts`.
- Email content (lead email and buyer auto-reply): `lib/mail.ts`.
- Form endpoint: `app/api/inquiries/route.ts`.

## Forms and email

Both forms POST to `/api/inquiries`. The route:

1. Rate-limits by IP (6 per hour per server instance) and ignores honeypot submissions.
2. Validates fields with zod and checks attachments (type, size and file signature).
   RFQ: 1 file, PDF/JPG/PNG/DWG/XLSX, max 10 MB. Partner: up to 5 photos + 1 catalogue, 20 MB total.
3. Emails the lead with attachments to `LEAD_TO_EMAIL` via SMTP (Nodemailer), Reply-To set to the sender.
4. Sends an auto-reply to the sender that shows the WhatsApp number.
5. If `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set, also stores the form fields in the
   existing `inquiries` table (attachments stay in email only).

If SMTP variables are missing, the form shows a clear error with the WhatsApp number and email instead of
pretending to succeed. Environment variables are listed in `.env.example`; Hindi setup steps are in
[`SETUP_HI.md`](./SETUP_HI.md).

## Develop and deploy

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build (PORT env var respected)
```

Hostinger: import the GitHub repo as a Node.js app, build command `npm run build`, start command
`npm start`, Node 18.18 or newer (20 LTS recommended). Add the environment variables, then redeploy.

## Owner TODOs

- Product images for the items that still show a line drawing (butterfly, check, knife gate, plug,
  strainer, actuated, and the three castings). Save a 4:3 image in `public/images/products/` and set
  `image:` for that item in `lib/site.ts`. Real photos from partner factories (with permission) are best.
- Live domain for `NEXT_PUBLIC_SITE_URL`.
- SMTP password (Gmail App Password or domain mailbox password).
- Review FAQ answers, the founder story and the "who pays what" table wording.
