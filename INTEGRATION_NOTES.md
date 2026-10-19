# AbhiSource — Claude UI Integration + Interactive Gulf Globe + RFQ Forwarding

The user-supplied AbhiSource visual design (navy, copper, editorial headings, refined cards and clear enquiry pathways) has been integrated into the Next.js website. It is not a byte-for-byte port of the Claude prototype.

## Updates in this version

1. Upgraded from a stylised sphere to an Earth with coastline and national-boundary outlines, with a fixed 60°E viewing meridian so India and the GCC initially face the viewer.
2. Only six explicitly authored sourcing connections originate from Ahmedabad: UAE (Dubai), Saudi Arabia (Riyadh), Oman (Muscat), Qatar (Doha), Bahrain (Manama) and Kuwait (Kuwait City). These connections are illustrative rather than real trade routes.
3. OrbitControls enables drag-to-rotate, pinch/wheel zoom, and two-finger/right-button pan; added pause/resume, reset view, and an accessible per-market filter.
4. Interactive simplified rendering for mobile and a non-WebGL fallback. Accessibility reduced-motion stops ambient movement without disabling manual globe interaction.
5. Buyer RFQs, manufacturer applications, and contact messages use a Resend-backed email API to send their details to the designated Gmail inbox, with PDF/image attachment support for business forms.
6. Resend email acceptance is now the **required primary action** before success is displayed. Supabase is optional backup storage, not a prerequisite. Missing configuration or provider rejection returns an actual visible error.
7. Strongly recommended public security hardening: Turnstile and shared rate limiting, privacy/retention processes and attachment malware scanning.

## Current verification status

- Source files statically parsed without TypeScript syntax errors.
- Could not access npm registry DNS, so full Next.js build/type checks and real browser interactions have **not** been verified.
- No Resend sender/account credentials were given: actual emails have **not** been sent. Resend acceptance is different from confirmed Gmail delivery.
- No live website deployment performed.

See `README.md` for setup, `TESTING.md` for acceptance checks and `.env.example` for required credentials.
