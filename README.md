# AbhiSource | 3D India–Gulf Globe + Email-First RFQ Website

**Gmail API OAuth option added 19 October 2026.** Full Next.js project, based on the existing Claude-inspired AbhiSource design. This package is source code, not an already deployed or fully production-verified website.

## What changed

- **Real geographic 3D globe** based on world coastlines/borders, displayed with Three.js / React Three Fiber (not a CSS sphere or image).
- **India ↗ Gulf sourcing links only:** Ahmedabad → Dubai (UAE), Riyadh (Saudi Arabia), Muscat (Oman), Doha (Qatar), Manama (Bahrain) and Kuwait City (Kuwait). Connections are **conceptual sourcing relationships**, not live shipment data.
- Desktop mouse **left drag to rotate**, scroll-wheel zoom, right-drag to move/pan; mobile **one-finger rotate**, pinch to zoom/move. Slow ambient movement, pause/resume, reset, market selection buttons.
- Reduced-motion support and WebGL fallback. On mobile devices the renderer is simplified but the 3D globe remains interactive when WebGL works.
- **RFQ email forwarding:** the buyer RFQ, technical details, contact information and optional PDF/image drawing go directly to `abhisource.india@gmail.com` using either Gmail SMTP with a dedicated App Password or Resend, after the selected service is configured. Manufacturer applications and contact messages also go there, with distinguishable email subjects. Buyer email goes into `Reply-To`.
- Success is **only shown when the selected sending server accepts the email** (not proof of actual Gmail inbox delivery). If sending credentials are missing, the form returns a visible error instead of pretending to send.
- Supabase is an **optional private secondary archive**; it is **not required to email enquiries**.

## Preferred launch path: Gmail API + OAuth 2.0 (no App Password)

The user has confirmed Google 2-Step Verification is enabled, but Google App Passwords are unavailable. This version adds a **Gmail API OAuth** method in `app/api/inquiries/route.ts`. It uses Nodemailer locally to create a MIME message (including optional PDF/image attachment), obtains a short-lived Gmail access token via Google's OAuth token endpoint using a **server-only refresh token**, then calls `users.messages.send`. The Gmail sender/recipient is `abhisource.india@gmail.com` and the buyer is placed in `Reply-To`.

**Follow [`GOOGLE_OAUTH_SETUP_HI.md`](./GOOGLE_OAUTH_SETUP_HI.md) in sequence for the Google Cloud, Gmail API, OAuth consent screen, Web application credentials, official Google OAuth Playground, and Vercel private environment configuration.**

```env
MAIL_PROVIDER=gmail_api
GMAIL_ADDRESS=abhisource.india@gmail.com
NOTIFICATION_TO=abhisource.india@gmail.com
GMAIL_OAUTH_CLIENT_ID=
GMAIL_OAUTH_CLIENT_SECRET=
GMAIL_OAUTH_REFRESH_TOKEN=
```

Never put OAuth client secrets or refresh tokens in chat, frontend code, Git, or screenshot. The user's ChatGPT Gmail connector is separate and does not authorize the website.

**Important:** Google OAuth `External + Testing` refresh tokens generally expire after **7 days** for Gmail send scope. Before public launch, review Google verification/publishing requirements and consider transactional email service for reliability. Email is not live until Google Cloud OAuth credentials have been configured and an actual test RFQ is accepted by Gmail API and verified in the inbox.

### Legacy Gmail SMTP (only if App Password becomes available)

Select `MAIL_PROVIDER=gmail` and set `GMAIL_ADDRESS`, `GMAIL_APP_PASSWORD` privately in Vercel. App Passwords are currently unavailable for the user's account, so this is **not** the recommended approach.

## Alternative launch path: Resend email to Gmail

1. Create a **Resend** account at https://resend.com/ . Verify a sending domain **you control** (for example, a future AbhiSource domain) by adding its DNS records. You cannot send FROM arbitrary `@gmail.com` using a verified domain you do not control. For very limited development tests, Resend's testing sender can often send only to your own account address, subject to provider limits.
2. Obtain a Resend API key.
3. Choose `MAIL_PROVIDER=resend`, then copy `.env.example` to `.env.local` (locally) or set these as **server-side environment variables** in Vercel:

   ```env
   MAIL_PROVIDER=resend
   RESEND_API_KEY=re_xxxxx
   NOTIFICATION_FROM=AbhiSource RFQ <rfq@your-verified-domain.com>
   NOTIFICATION_TO=abhisource.india@gmail.com
   ```

4. Do **not** expose `RESEND_API_KEY` in browser/client code or prefix it with `NEXT_PUBLIC_`. Keep `.env.local` out of Git.
5. Complete a buyer RFQ on the website using your **own test buyer details**. Confirm you see a reference number only after provider acceptance. Check the target Gmail Inbox, Spam, subject, Reply-To address, quantity, specifications and attachment. Resend accepting the email does **not** guarantee inbox delivery; verify directly.
6. Set up **Cloudflare Turnstile** and a persistent, cross-instance rate limit/WAF for production. The included local memory limiter/honeypot is only basic protection. Add retention/privacy procedures and file malware scanning for sustained public use.
7. If you want a separate database copy, configure Supabase (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) and apply `supabase/schema.sql` with a private `inquiry-attachments` bucket. Without Supabase, email still works.

### Failure behavior

- Missing Gmail App Password or Resend sending configuration → HTTP 503, no false success message.
- Selected sending provider rejects the message → HTTP 502, visitor prompted to email directly, no false success.
- Gmail SMTP or Resend accepts → HTTP 201 with reference number. Any optional Supabase archive issue is logged server-side; primary notification is already accepted by email provider.
- Actual delivery should be checked in Gmail and provider logs. The code cannot guarantee placement in the inbox.

## Run locally

1. Install Node.js 20.9+.
2. Run `npm install` in this project folder.
3. Copy `.env.example` to `.env.local` and configure email settings; use `NEXT_PUBLIC_SITE_URL=http://localhost:3000`.
4. Run `npm run dev` and open `http://localhost:3000`.
5. Check with `npm run typecheck && npm run build` after installing dependencies.

## Deploy on Vercel

1. Push this source into a **private** Git repository.
2. Import it into Vercel, framework Next.js.
3. Add production environment variables from `.env.example` in Vercel project settings, including your verified public URL.
4. Deploy and test the rotating globe on mobile and desktop and a real inbox RFQ; no deployment has been performed in this package.
5. Before announcing launch, review all manual test cases in `TESTING.md`.

## Make changes

- Globe location list, coordinates and interactivity: `components/3d/Globe.tsx`.
- Globe performance/fallback: `components/3d/GlobeLoader.tsx`.
- World coastline and country border source: `data/world-lines.json` (derived from GSHHS / World Data Bank II geography through Basemap; public geography data).
- Globe styles: `app/globals.css` near the end.
- Buyer and manufacturer fields: `components/forms/InquiryForm.tsx`.
- Server validation, email and attachments: `app/api/inquiries/route.ts`.
- Notification destination: `NOTIFICATION_TO` in server environment, defaults to `abhisource.india@gmail.com`.
- Brand, phone and CTA links: `lib/site.ts`.

**Content guardrails:** AbhiSource is an independent sourcing and communication business, not a manufacturing factory or completed-shipment tracker. Illustrated sourcing arcs are not business records or verified partnerships.
