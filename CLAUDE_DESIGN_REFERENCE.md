> **Note (Dec 2026):** the site was repositioned as a valve & casting sourcing desk ("Your outsourced valve purchase desk"). The visual system below still applies; the positioning, page list and copy in this file are superseded by `lib/site.ts` and the pages in `app/`. The 3D globe has been replaced by an SVG hero.

# AbhiSource Design System

**AbhiSource — Industrial Sourcing from India to the Gulf.** An independent, commission-based B2B sourcing and business-development partner founded by Abhishek Sharma (Ahmedabad, Gujarat, India). It helps UAE/Gulf buyers find suitable Indian manufacturers of industrial and electrical products, and helps Indian manufacturers (Rajkot, Jamnagar, Ahmedabad and beyond) explore Gulf opportunities.

AbhiSource is a **sourcing and coordination business** — never describe it as a manufacturer, freight forwarder, customs broker, inspection or certification body, or established trading corporation.

## Sources
- The only source is the written brief ("Master Website Development Prompt", pasted into this project, Oct 2026): brand colours, suggested fonts, page copy, products, contact details. No codebase, Figma, existing website, logo files or photography were supplied.
- Products/surfaces: one — the **marketing + lead-generation website** (Home, About, Products, How We Work, Why AbhiSource, For Gulf Buyers, For Indian Manufacturers, Contact). Two audiences: Gulf buyers (primary CTA "Send Your Requirement") and Indian manufacturers ("Partner With Us" / "Become a Manufacturing Partner").

## Content fundamentals
- **Voice:** calm, precise, consultative — a serious industrial partner, not a startup. Short declarative sentences. Confidence through specificity, never through superlatives.
- **Person:** "we" for AbhiSource, "you/your" for the visitor ("Send Your Requirement", "We research and shortlist manufacturers based on your product and documentation requirements").
- **Casing:** Headlines in Title Case and end with a full stop when they are statements ("Connecting Indian Industry to the Gulf.", "From Requirement to Reliable Coordination."). Buttons in Title Case, verb-first ("Submit Sourcing Requirement", "Apply for Manufacturing Partnership"). Eyebrows uppercase, tracked. Body in sentence case.
- **Honesty rules (hard):** no invented years, buyer counts, exports, turnover, certifications, partnerships, testimonials, client logos, awards, pricing, stock or guarantees. Use hedged, accurate verbs: *research, shortlist, coordinate, support, review where applicable, facilitate*. Mark 3D models/renders "Illustrative". Commission copy: "No advance sourcing-partnership fee. Commission terms are agreed in writing and linked to qualifying orders and receipt of buyer payment." — never a percentage.
- **Vocabulary:** requirement, manufacturer, specification, drawing, documentation, coordination, dispatch, Gulf, UAE, Gujarat. Spell British/Indian English (organised, catalogue).
- **No emoji.** No exclamation marks. Numbers appear only as indices ("01", "STEP 03") and real coordinates/contact data.
- Examples: hero sub "Industrial and electrical sourcing support for Gulf buyers and Indian manufacturers." · card "Shortlisting suppliers according to relevant capability, documents and buyer requirements." · success "Received — thank you. We'll review it and reply by email or WhatsApp."

## Visual foundations
- **Colour:** Deep Navy `#06162B` is the ground for ~90% of the site; Secondary Navy `#102A43` for raised surfaces; Charcoal `#101820` for product studios and alternate panels. Copper `#C58B52` is the single accent (primary buttons, rules, corner marks, progress); Highlight Gold `#E4B77A` for hover, accent type and glows. Text is white / `#D6DEE7` body / Soft Grey `#B9C5D2` muted. Status colours are muted and used only for form feedback. Warm paper `#F5F3EF` exists for rare light sections. Never use multi-colour gradients.
- **Type:** Cormorant Garamond (400 display, 500 card titles, italic gold for one accent phrase per headline) for brand statements and section titles; Manrope for everything functional (body 16/1.65, buttons 600 14 +0.04em, labels 500 13). JetBrains Mono for indices, step numbers, coordinates, badges and captions — the "engineering drawing" annotation layer. Display sizes are fluid (`clamp`).
- **Spacing & layout:** 4px base scale; generous section rhythm `clamp(80px,11vw,160px)`; 1240px container; asymmetric two-column grids (heading left, content right) with sticky left columns on long sections. Sticky glass nav 76px.
- **Backgrounds:** atmospheric radial navy (lighter navy bloom behind the hero globe), copper glow vignettes behind product studios, faint diagonal hatch in empty media placeholders. No photos-as-wallpaper, no patterns, no textures beyond subtle grain-free gradients. Imagery (when supplied) should be cool, real industrial photography — no stock clichés, no AI faces.
- **Motifs:** copper *registration corners* on cards and media frames; 1px hairlines (`rgba(185,197,210,.14)`); dotted copper route arc with glowing endpoints; coordinate annotations (23.02° N · 72.57° E); 28px copper rule in eyebrows; small rotated-square bullets.
- **Corner radii:** near-square — 2px buttons/icon buttons, 4px fields, 8px cards, pill only for tags and the WhatsApp FAB.
- **Cards:** translucent navy glass (`rgba(16,42,67,.55)` + 14px backdrop blur), 1px hairline border, deep soft shadow, two copper corner ticks. Hover: lift 4px, border turns copper, shadow deepens.
- **Borders/shadows:** hairline borders do most of the separating; shadows are dark, soft, low-contrast (`0 20px 48px rgba(2,8,18,.5)`) with a 1px inset top highlight. Copper glow shadow only for featured/primary.
- **Hover:** primary copper → gold + soft copper shadow; secondary outline → copper border + 6% white fill; links/ghost → copper underline draws left-to-right (600ms); trailing arrows nudge 3px. **Press:** 1px translate down, copper darkens to `#A87140`. **Focus:** gold border + 3px gold ring.
- **Motion:** ease-out `cubic-bezier(.22,1,.36,1)`; 160 / 280 / 600 / 1200ms. Slow, deliberate, no bounces. Reveals = fade + 16–24px rise; hero camera moves are cinematic and slow. Always honour `prefers-reduced-motion` and expose a "Reduce motion" switch.
- **Transparency/blur:** only on the scrolled nav, glass cards, dialog overlay and floating controls over 3D scenes.

## Iconography
- **Lucide** line icons (the brief's specified set), loaded from CDN as `lucide-static@0.460.0` SVGs through the `Icon` component (CSS mask, inherits `currentColor`). No icon font, no PNG icons, no emoji, no unicode glyphs as icons (except `·` and `→` in copy/annotations).
- Sizes 14–24px; colour gold `#E4B77A` for feature icons, grey for utility. Feature icons sit bare or in a 44px square hairline/copper-bordered box (never filled circles).
- Common: globe, factory, building-2, clipboard-list, search, layers, messages-square, package-check, handshake, file-text, scan-search, ruler, upload, message-circle (WhatsApp), mail, linkedin, map-pin, zoom-in/out, rotate-ccw.
- Lucide-static ships at stroke 2; production (lucide-react) should use `strokeWidth={1.5}` for a finer look.

## Brand mark
**No logo was supplied.** The brief asks for an original AS monogram; per this system's rules we did not draw one. The interim mark is the typographic `Wordmark` — "Abhi" + copper "Source" in Cormorant Garamond 600 — with an optional "India · Gulf Sourcing" tagline. Replace once an approved SVG monogram exists (add to `assets/`).

## Index
- `styles.css` — entry; imports `tokens/fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `base.css`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `components/` — React primitives (below), one `@dsCard` per folder.
- `ui_kits/website/` — click-through site recreation (see its README).
- `thumbnail.html`, `SKILL.md`.

### Components
- **core:** Icon, Button, IconButton, Badge, Tag, Eyebrow, Wordmark
- **forms:** Field, Input, Textarea, Select, Checkbox, Radio, Switch, FileUpload
- **surfaces:** Card, MediaFrame, Tabs, Dialog, Tooltip, Alert
- **navigation:** SiteNav, SiteFooter, WhatsAppButton
- **sourcing:** SectionHeading, ProductCard, ProcessTimeline, AudienceCard

### Intentional additions
No source component inventory existed, so a standard set was authored, plus brand-specific pieces: `Icon` (Lucide wrapper), `MediaFrame` (honest replaceable image placeholder — founder photo, products), `Eyebrow`/`SectionHeading` (section rhythm), `ProductCard`, `ProcessTimeline`, `AudienceCard`, `WhatsAppButton` (all required by the brief). Toast was folded into `Alert` (inline form feedback is preferred over popups).

## Fonts
Cormorant Garamond, Manrope and JetBrains Mono are loaded from Google Fonts (`tokens/fonts.css`). No font binaries were supplied — swap in self-hosted files for production performance.
