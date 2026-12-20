'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';

type GlobeProps = { minimal?: boolean; reducedMotion?: boolean; touch?: boolean };
type Env = GlobeProps & { supported: boolean };

/**
 * Shows a static globe straight away (no layout shift), then loads the 3D globe once the page
 * has finished loading and the browser is idle, so it never delays the headline or the RFQ buttons.
 * On phones and small screens the globe sits below the headline, so it loads only when the visitor
 * scrolls towards it: this saves data and keeps the first screen fast.
 */
export function GlobeLoader() {
  const [env, setEnv] = useState<Env | null>(null);
  const [Globe, setGlobe] = useState<ComponentType<GlobeProps> | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let supported = false;
    try {
      const c = document.createElement('canvas');
      supported = !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch { supported = false; }
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const narrow = window.matchMedia('(max-width: 720px)').matches;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) supported = false;
    setEnv({ supported, minimal: narrow || !!(memory && memory <= 3), touch, reducedMotion });
  }, []);

  useEffect(() => {
    if (!env?.supported) return;
    let cancelled = false;
    const load = () => {
      import('./Globe').then((m) => { if (!cancelled) setGlobe(() => m.default); }).catch(() => {});
    };
    const idle = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(load, { timeout: 2500 });
      else setTimeout(load, 300);
    };
    const whenLoaded = () => {
      if (document.readyState === 'complete') idle();
      else window.addEventListener('load', idle, { once: true });
    };
    let io: IntersectionObserver | null = null;
    if ((env.minimal || env.touch) && box.current && 'IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { io?.disconnect(); whenLoaded(); }
      }, { rootMargin: '0px 0px -30% 0px' });
      io.observe(box.current);
    } else {
      whenLoaded();
    }
    return () => { cancelled = true; io?.disconnect(); window.removeEventListener('load', idle); };
  }, [env]);

  if (Globe && env) return <Globe minimal={env.minimal} reducedMotion={env.reducedMotion} touch={env.touch} />;

  return (
    <div className="globe-ui globe-ui--fallback" ref={box}>
      <div className="globe-canvas">
        <div className="globe-static" aria-hidden />
      </div>
      {env && !env.supported && (
        <p className="globe-note">Ahmedabad, India to the UAE, Saudi Arabia, Oman, Qatar, Bahrain and Kuwait</p>
      )}
    </div>
  );
}
