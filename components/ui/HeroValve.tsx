import { site } from '@/lib/site';

/**
 * Lightweight animated SVG for the hero: a gate valve cross-section line drawing
 * under a dotted copper route arc. Pure CSS animation, disabled for reduced motion.
 */
export function HeroValve() {
  return (
    <svg
      className="valve-art"
      viewBox="0 0 560 548"
      fill="none"
      role="img"
      aria-label="Illustrative line drawing of a gate valve cross-section under a sourcing route arc from Ahmedabad to your plant"
    >
      <style>{`
        .va-line{stroke:#c9d3de;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
        .va-gold{stroke:#E4B77A;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
        .va-cu{stroke:#C58B52;stroke-width:1.25}
        .va-faint{stroke:rgba(185,197,210,.35);stroke-width:1}
        .va-txt{font-family:var(--mono),monospace;font-size:11px;letter-spacing:.14em;fill:#B9C5D2}
        .va-txt-gold{font-family:var(--mono),monospace;font-size:11px;letter-spacing:.14em;fill:#E4B77A}
      `}</style>

      {/* route arc */}
      <g className="fade">
        <path d="M24 250 Q280 -110 536 250" className="va-faint" />
      </g>
      <path d="M24 250 Q280 -110 536 250" pathLength={1} stroke="#C58B52" strokeWidth={2.5} strokeLinecap="round" className="route route-flow" />
      <circle cx="24" cy="250" r="9" fill="#C58B52" className="pulse" opacity=".4" />
      <circle cx="24" cy="250" r="4" fill="#E4B77A" />
      <circle cx="536" cy="250" r="9" fill="#C58B52" className="pulse" opacity=".4" />
      <circle cx="536" cy="250" r="4" fill="#E4B77A" />
      <g className="fade">
        <text x="24" y="282" className="va-txt-gold">AHMEDABAD</text>
        <text x="24" y="298" className="va-txt">{site.coordinates}</text>
        <text x="536" y="282" textAnchor="end" className="va-txt-gold">YOUR PLANT</text>
      </g>

      {/* centreline */}
      <path d="M20 380H540" className="va-faint fade" strokeDasharray="14 5 3 5" />

      {/* flanges + body */}
      <rect x="40" y="320" width="18" height="120" rx="1" pathLength={1} className="va-line draw" />
      <rect x="502" y="320" width="18" height="120" rx="1" pathLength={1} className="va-line draw" />
      <path
        d="M58 342H140C158 342 166 318 192 310H368C394 318 402 342 420 342H502M58 418H140C160 418 172 462 214 470H346C388 462 400 418 420 418H502"
        pathLength={1}
        className="va-line draw"
      />
      {/* seat rings */}
      <path d="M254 342v12M306 342v12M254 418v-12M306 418v-12" className="va-line fade" />

      {/* bonnet, yoke */}
      <rect x="200" y="298" width="160" height="12" rx="1" pathLength={1} className="va-line draw d2" />
      <path d="M226 298V246H334V298" pathLength={1} className="va-line draw d2" />
      <path d="M246 246L258 168H302L314 246" pathLength={1} className="va-line draw d3" />

      {/* handwheel */}
      <ellipse cx="280" cy="150" rx="86" ry="14" pathLength={1} className="va-line draw d3" />
      <ellipse cx="280" cy="150" rx="14" ry="4" className="va-line fade" />
      <path d="M194 150H266M294 150H366" className="va-faint fade" />

      {/* moving stem + wedge gate */}
      <g className="gate-move">
        <path d="M280 112V320" pathLength={1} className="va-gold draw d4" />
        <path d="M262 320H298L294 446H266Z" pathLength={1} fill="rgba(228,183,122,.08)" className="va-gold draw d4" />
      </g>

      {/* flow arrows */}
      <g className="fade">
        <path d="M78 380h44m-9-6 9 6-9 6" className="va-cu" />
        <path d="M438 380h44m-9-6 9 6-9 6" className="va-cu" />
      </g>

      {/* annotations */}
      <g className="fade">
        <path d="M296 436L430 476" className="va-faint" />
        <circle cx="296" cy="436" r="2.5" fill="#E4B77A" />
        <text x="436" y="480" className="va-txt">WEDGE GATE</text>
        <path d="M40 506H520M40 498v16M520 498v16" className="va-faint" />
        <text x="280" y="528" textAnchor="middle" className="va-txt">FACE TO FACE</text>
        <text x="40" y="546" className="va-txt" opacity=".75">ILLUSTRATIVE · NOT TO SCALE</text>
      </g>
    </svg>
  );
}
