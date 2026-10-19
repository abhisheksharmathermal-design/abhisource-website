"use client";
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Globe = dynamic(() => import('./Globe'), {
  ssr: false,
  loading: () => <div className="globe-fallback" role="status">Loading interactive India–Gulf globe…</div>,
});

export function GlobeLoader() {
  const [environment, setEnvironment] = useState<{ supported: boolean; minimal: boolean; reducedMotion: boolean } | null>(null);
  useEffect(() => {
    function detect() {
      const canvas = document.createElement('canvas');
      let supported = false;
      try { supported = !!(canvas.getContext('webgl2') || canvas.getContext('webgl')); } catch { supported = false; }
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
      const minimal = !!(memory && memory <= 3) || window.matchMedia('(max-width: 720px)').matches;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || localStorage.getItem('abhisource-reduce-motion') === 'true';
      setEnvironment({ supported, minimal, reducedMotion });
    }
    detect();
    window.addEventListener('abhisource-motion-change', detect);
    return () => window.removeEventListener('abhisource-motion-change', detect);
  }, []);
  if (!environment) return <div className="globe-fallback" role="status">Preparing interactive globe…</div>;
  if (!environment.supported) return <div className="globe-fallback">
    <div className="fallback-sphere" aria-hidden="true"/>
    <p>India ↗ UAE · Saudi Arabia · Oman · Qatar · Bahrain · Kuwait</p>
    <span>3D interaction is unavailable in this browser. Inquiry forms are still accessible.</span>
  </div>;
  return <Globe minimal={environment.minimal} reducedMotion={environment.reducedMotion}/>;
}
