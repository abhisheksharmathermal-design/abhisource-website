# Acceptance checks before live launch

## Geography and UX
- [ ] On desktop, globe renders coastlines and country boundaries around India / Gulf region.
- [ ] Only Ahmedabad → six GCC destinations are highlighted; no unrelated connections appear.
- [ ] Mouse left drag rotates, scroll wheel zooms, right drag pans.
- [ ] On iOS and Android, one-finger rotation and pinch zoom work.
- [ ] Each destination filter isolates the correct route; “All Gulf” shows six.
- [ ] Pause/resume and reset view controls work; controls remain keyboard accessible.
- [ ] On a WebGL-disabled browser, the static fallback displays and enquiry CTA remains usable.
- [ ] With reduced motion enabled, no automatic globe animation occurs.

## Email/RFQ
- [ ] Without the selected provider's credentials (OAuth/Resend/SMTP), buyer submission shows an error and sends nothing.
- [ ] Missing RFQ required fields, invalid email, oversized attachment and invalid type reject clearly.
- [ ] Test successful buyer RFQ with quantity, product, technical specs and PDF; email arrives at `abhisource.india@gmail.com`.
- [ ] Check email subject contains `BUYER RFQ`; `Reply-To` equals buyer email, attachment opens successfully.
- [ ] Verify manufacturer inquiry and general contact deliver correctly with different email subjects.
- [ ] Resend rejected message does not show success; UI provides a manual contact option.
- [ ] If using Supabase, inspect private table/attachment bucket and ensure unauthenticated reads fail.
- [ ] Test Turnstile challenge and shared abuse rate limiting before public launch.

## Production quality
- [ ] `npm install`, `npm run typecheck` and `npm run build` pass in a network-enabled environment.
- [ ] Test Firefox, Chrome, Safari, Edge; Android and iOS screen sizes.
- [ ] Lighthouse performance/accessibility/SEO; monitor memory usage on low-powered phones.
- [ ] Verified from-domain, API keys stored server-side, secure DNS, SPF/DKIM/DMARC, Gmail inbox check.
- [ ] Privacy notice, retention policy, private RFQ drawing handling and file scanning reviewed.

**Execution status in this artifact:** Static TypeScript/TSX syntax parsing passed. `npm install` and browser-based build/interaction/form/email delivery were **not completed**, because npm registry DNS resolution was unavailable and no user Resend/Supabase credentials were present. No live mail was sent and nothing was deployed.

## Gmail SMTP delivery regression checklist

- With `MAIL_PROVIDER=gmail` and no `GMAIL_APP_PASSWORD`, an RFQ must fail with HTTP 503 and **not** show success.
- Configure Gmail App Password privately in the deployment environment, then submit one genuine test RFQ.
- Confirm message in `abhisource.india@gmail.com`, with subject, buyer details, Reply-To and optional PDF/image attachment.
- With a revoked/incorrect Gmail App Password, RFQ must fail with HTTP 502 and never show a false success state.
- For any public deployment, configure Turnstile and shared rate limiting; included memory-only limiter is insufficient across serverless instances.
- Receiving account was verified through ChatGPT Gmail in October 2026; that is *not* a website SMTP end-to-end delivery test.

## Gmail API OAuth regression checklist

- [ ] `MAIL_PROVIDER=gmail_api` with missing OAuth env vars produces HTTP 503 (no false success).
- [ ] Google project Gmail API enabled and consent scope limited to `gmail.send`.
- [ ] Using OAuth Playground with own client yields offline refresh token (not saved in Git).
- [ ] Wrong/revoked/expired refresh token produces HTTP 502 without false success.
- [ ] Gmail API `users.messages.send` accepts email to `abhisource.india@gmail.com`, and Gmail Inbox/Spam is checked manually.
- [ ] Validate subject, Reply-To, RFQ fields, and uploaded PDF/image.
- [ ] Rotate/revoke OAuth token for incident response without modifying frontend code.
- [ ] Production solution accounts for Google external testing refresh-token expiration (usually 7 days).

**This package has NOT been authenticated or end-to-end tested against a live Gmail API.**
