'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut, Move } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Interactive 3D globe for the home hero: Ahmedabad and indicative sourcing links to the six GCC markets.
 * Plain three.js (no React renderer) to keep the bundle small. Loaded only after the page is idle.
 * Coastlines and borders: GSHHS / World Data Bank II (public domain), simplified, served from /data.
 */

// A fixed 60°E central meridian so Gujarat and the Gulf face the viewer.
const CENTRAL_MERIDIAN = 60;
const R = 2;
const ORIGIN = { name: 'Ahmedabad', lat: 23.0225, lon: 72.5714 };
export const destinations = [
  { id: 'uae', name: 'UAE', lat: 25.2048, lon: 55.2708 },
  { id: 'saudi', name: 'Saudi Arabia', lat: 24.7136, lon: 46.6753 },
  { id: 'oman', name: 'Oman', lat: 23.588, lon: 58.3829 },
  { id: 'qatar', name: 'Qatar', lat: 25.2854, lon: 51.531 },
  { id: 'bahrain', name: 'Bahrain', lat: 26.2235, lon: 50.5876 },
  { id: 'kuwait', name: 'Kuwait', lat: 29.3759, lon: 47.9774 },
] as const;
type Market = 'all' | (typeof destinations)[number]['id'];

// Camera looks down from about 22°N so Gujarat and the Gulf sit near the centre of the view.
const CAMERA_HOME = new THREE.Vector3(0, Math.sin(0.38) * 6.3, Math.cos(0.38) * 6.3);
const MIN_DIST = 4.4;
const MAX_DIST = 9.5;

function toSphere(lat: number, lon: number, radius = R) {
  const phi = THREE.MathUtils.degToRad(lat);
  const lambda = THREE.MathUtils.degToRad(lon - CENTRAL_MERIDIAN);
  return new THREE.Vector3(
    radius * Math.cos(phi) * Math.sin(lambda),
    radius * Math.sin(phi),
    radius * Math.cos(phi) * Math.cos(lambda),
  );
}

/** Line segments laid on the sphere; long segments are subdivided so they do not cut through it. */
function outlineGeometry(lines: number[][][]) {
  const coords: number[] = [];
  const r = R + 0.014;
  for (const line of lines) {
    for (let i = 1; i < line.length; i++) {
      const [lon0, lat0] = line[i - 1];
      const [lon1, lat1] = line[i];
      if (Math.abs(lon1 - lon0) > 180) continue;
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(lon1 - lon0), Math.abs(lat1 - lat0)) / 2));
      let prev = toSphere(lat0, lon0, r);
      for (let k = 1; k <= n; k++) {
        const t = k / n;
        const next = toSphere(lat0 + (lat1 - lat0) * t, lon0 + (lon1 - lon0) * t, r);
        coords.push(prev.x, prev.y, prev.z, next.x, next.y, next.z);
        prev = next;
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
  return g;
}

function marker(lat: number, lon: number, origin: boolean) {
  const group = new THREE.Group();
  const pos = toSphere(lat, lon, R + 0.04);
  group.position.copy(pos);
  const dotMat = new THREE.MeshBasicMaterial({ color: '#f6c98a' });
  const dot = new THREE.Mesh(new THREE.SphereGeometry(origin ? 0.07 : 0.044, 14, 12), dotMat);
  const ringMat = new THREE.MeshBasicMaterial({ color: '#E4B77A', transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(origin ? 0.105 : 0.07, origin ? 0.119 : 0.084, 32), ringMat);
  ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize());
  group.add(dot, ring);
  return { group, dotMat, ringMat, ring };
}

export default function Globe({ minimal = false, reducedMotion = false, touch = false }: {
  minimal?: boolean; reducedMotion?: boolean; touch?: boolean;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const api = useRef<{ setMarket: (m: Market) => void; reset: () => void; zoom: (f: number) => void; setPlaying: (p: boolean) => void } | null>(null);
  const [market, setMarket] = useState<Market>('all');
  const [playing, setPlaying] = useState(!reducedMotion);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let disposed = false;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
    camera.position.copy(CAMERA_HOME);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !minimal, powerPreference: minimal ? 'low-power' : 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, minimal ? 1.25 : 1.75));
    renderer.domElement.setAttribute('aria-hidden', 'true');
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight('#ffffff', 1.45));
    const key = new THREE.DirectionalLight('#d8eaf8', 2.3);
    key.position.set(5, 4, 6);
    scene.add(key);
    const warm = new THREE.PointLight('#c58b52', 12, 12);
    warm.position.set(-3, -2, 4);
    scene.add(warm);

    if (!minimal) {
      const n = 390;
      const pts = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const v = new THREE.Vector3().randomDirection().multiplyScalar(22 + Math.random() * 16);
        pts.set([v.x, v.y, v.z], i * 3);
      }
      const sg = new THREE.BufferGeometry();
      sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#b9c5d2', size: 0.09, transparent: true, opacity: 0.6, depthWrite: false })));
    }

    const earth = new THREE.Group();
    scene.add(earth);
    earth.add(new THREE.Mesh(
      new THREE.SphereGeometry(R, minimal ? 40 : 72, minimal ? 30 : 56),
      new THREE.MeshStandardMaterial({ color: '#102e49', metalness: 0.23, roughness: 0.84 }),
    ));
    earth.add(new THREE.Mesh(
      new THREE.SphereGeometry(R + 0.005, 40, 24),
      new THREE.MeshBasicMaterial({ color: '#27749a', wireframe: true, transparent: true, opacity: 0.055, depthWrite: false }),
    ));

    // Outlines arrive after first paint; the sphere and routes are visible meanwhile.
    fetch('/data/world-lines.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((geo: { coasts: number[][][]; borders: number[][][] } | null) => {
        if (!geo || disposed) return;
        earth.add(new THREE.LineSegments(outlineGeometry(geo.coasts),
          new THREE.LineBasicMaterial({ color: '#6e9cb0', transparent: true, opacity: 0.72, depthWrite: false })));
        if (!minimal) earth.add(new THREE.LineSegments(outlineGeometry(geo.borders),
          new THREE.LineBasicMaterial({ color: '#54758a', transparent: true, opacity: 0.28, depthWrite: false })));
        if (!loopRunning) render();
      })
      .catch(() => {});

    const origin = marker(ORIGIN.lat, ORIGIN.lon, true);
    earth.add(origin.group);

    const start = toSphere(ORIGIN.lat, ORIGIN.lon);
    const routes = destinations.map((d, i) => {
      const end = toSphere(d.lat, d.lon);
      const lift = 0.28 + (i % 3) * 0.045;
      const points = Array.from({ length: 71 }, (_, s) => {
        const t = s / 70;
        return start.clone().lerp(end, t).normalize().multiplyScalar(R + 0.055 + Math.sin(Math.PI * t) * lift);
      });
      const curve = new THREE.CatmullRomCurve3(points);
      const thinMat = new THREE.MeshBasicMaterial({ color: '#c58b52', transparent: true, opacity: 0.53, depthWrite: false });
      const boldMat = new THREE.MeshBasicMaterial({ color: '#f3bb75', transparent: true, opacity: 1, depthWrite: false });
      const thin = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.007, 5, false), thinMat);
      const bold = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.012, 5, false), boldMat);
      const pulseMat = new THREE.MeshBasicMaterial({ color: '#e4b77a', transparent: true, opacity: 1 });
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 10), pulseMat);
      const m = marker(d.lat, d.lon, false);
      earth.add(thin, bold, pulse, m.group);
      return { id: d.id, curve, thin, bold, pulse, pulseMat, m, phase: i / destinations.length, featured: false };
    });

    function applyMarket(mk: Market) {
      for (const r of routes) {
        const shown = mk === 'all' || mk === r.id;
        const featured = mk === r.id || (mk === 'all' && r.id === 'uae');
        r.featured = featured;
        r.thin.visible = shown && !featured;
        r.bold.visible = shown && featured;
        r.pulse.visible = shown;
        r.pulse.scale.setScalar(featured ? 0.034 : 0.024);
        r.pulseMat.color.set(featured ? '#fff0d6' : '#e4b77a');
        r.m.dotMat.color.set(shown ? '#f6c98a' : '#8296a9');
        r.m.ringMat.opacity = shown ? 0.95 : 0.25;
      }
    }
    applyMarket('all');

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = false; // page scroll stays free; zoom with the buttons
    controls.rotateSpeed = 0.55;
    controls.minDistance = MIN_DIST;
    controls.maxDistance = MAX_DIST;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI - 0.25;
    if (touch) {
      // On phones the globe must not trap vertical scrolling: view only, no drag.
      controls.enabled = false;
      renderer.domElement.style.touchAction = 'pan-y';
    }
    controls.saveState();

    function resize() {
      if (!el) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (!loopRunning) render();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const clock = new THREE.Clock();
    let animated = !reducedMotion;
    let visible = true;
    let loopRunning = false;
    let frame = 0;
    let zoomTarget: number | null = null;

    function render() {
      for (const r of routes) {
        const t = animated
          ? (clock.elapsedTime * (r.featured ? 0.11 : 0.075) + r.phase) % 1
          : 0.5;
        r.pulse.position.copy(r.curve.getPointAt(t));
      }
      renderer.render(scene, camera);
    }

    function tick() {
      if (disposed || !visible) { loopRunning = false; return; }
      const dt = Math.min(clock.getDelta(), 0.05);
      if (animated) {
        // Gentle sway keeps India and the Gulf in view.
        const target = Math.sin(clock.elapsedTime * 0.27) * 0.15;
        earth.rotation.y = THREE.MathUtils.damp(earth.rotation.y, target, 1.1, dt);
      }
      if (zoomTarget !== null) {
        const d = camera.position.length();
        const next = THREE.MathUtils.damp(d, zoomTarget, 6, dt);
        camera.position.setLength(next);
        if (Math.abs(next - zoomTarget) < 0.01) zoomTarget = null;
      }
      controls.update();
      render();
      if (settleFrames > 0) settleFrames--;
      const settling = zoomTarget !== null || settleFrames > 0;
      if (animated || settling || dragging) frame = requestAnimationFrame(tick);
      else loopRunning = false;
    }
    function startLoop() {
      if (loopRunning || disposed || !visible) return;
      loopRunning = true;
      clock.getDelta();
      frame = requestAnimationFrame(tick);
    }

    let dragging = false;
    let settleFrames = 0;
    controls.addEventListener('start', () => { dragging = true; startLoop(); });
    controls.addEventListener('end', () => { dragging = false; settleFrames = 45; startLoop(); });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) startLoop();
    });
    io.observe(el);
    const onVis = () => { visible = !document.hidden; if (visible) startLoop(); };
    document.addEventListener('visibilitychange', onVis);

    api.current = {
      setMarket: (mk) => { applyMarket(mk); if (!loopRunning) render(); },
      reset: () => {
        zoomTarget = null;
        controls.reset();
        earth.rotation.y = 0;
        applyMarket('all');
        settleFrames = 2;
        startLoop();
      },
      zoom: (f) => {
        const base = zoomTarget ?? camera.position.length();
        zoomTarget = THREE.MathUtils.clamp(base * f, MIN_DIST, MAX_DIST);
        startLoop();
      },
      setPlaying: (p) => { animated = p; if (p) startLoop(); else if (!loopRunning) render(); },
    };

    resize();
    render();
    startLoop();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      controls.dispose();
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose()); else mat?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
      api.current = null;
    };
  }, [minimal, reducedMotion, touch]);

  useEffect(() => { api.current?.setMarket(market); }, [market]);
  useEffect(() => { api.current?.setPlaying(playing); }, [playing]);

  return (
    <div className="globe-ui">
      <div
        ref={mount}
        className={`globe-canvas${touch ? ' globe-canvas--static' : ''}`}
        role="img"
        aria-label="3D globe showing Ahmedabad, India, with indicative sourcing links to the UAE, Saudi Arabia, Oman, Qatar, Bahrain and Kuwait"
      />
      <div className="globe-toolbar">
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause globe animation' : 'Play globe animation'} title={playing ? 'Pause' : 'Play'}>
          {playing ? <Pause size={14} strokeWidth={1.5} aria-hidden /> : <Play size={14} strokeWidth={1.5} aria-hidden />}
        </button>
        <button type="button" onClick={() => api.current?.zoom(0.85)} aria-label="Zoom in" title="Zoom in"><ZoomIn size={14} strokeWidth={1.5} aria-hidden /></button>
        <button type="button" onClick={() => api.current?.zoom(1.18)} aria-label="Zoom out" title="Zoom out"><ZoomOut size={14} strokeWidth={1.5} aria-hidden /></button>
        <button type="button" onClick={() => { setMarket('all'); api.current?.reset(); }} aria-label="Reset globe view" title="Reset view"><RotateCcw size={14} strokeWidth={1.5} aria-hidden /></button>
        {!touch && <span className="globe-instruction" aria-hidden><Move size={12} strokeWidth={1.5} /> Drag to rotate</span>}
      </div>
      <div className="globe-markets" role="group" aria-label="Highlight a sourcing link">
        <button type="button" aria-pressed={market === 'all'} onClick={() => setMarket('all')}>All Gulf</button>
        {destinations.map((d) => (
          <button type="button" key={d.id} aria-pressed={market === d.id} onClick={() => setMarket(d.id)}>{d.name}</button>
        ))}
      </div>
    </div>
  );
}
