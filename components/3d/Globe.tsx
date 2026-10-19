"use client";

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Move, Pause, Play, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import geography from '@/data/world-lines.json';

// Coordinates use a fixed 60°E central meridian so Gujarat and the GCC face the viewer.
// No country outside India and the six GCC markets gets a sourcing connection.
const CENTRAL_MERIDIAN = 60;
const EARTH_RADIUS = 2;
const ROUTE_ORIGIN = { name: 'Ahmedabad, India', lat: 23.0225, lon: 72.5714 };
const destinations = [
  { id: 'uae', name: 'UAE', city: 'Dubai', lat: 25.2048, lon: 55.2708 },
  { id: 'saudi', name: 'Saudi Arabia', city: 'Riyadh', lat: 24.7136, lon: 46.6753 },
  { id: 'oman', name: 'Oman', city: 'Muscat', lat: 23.5880, lon: 58.3829 },
  { id: 'qatar', name: 'Qatar', city: 'Doha', lat: 25.2854, lon: 51.5310 },
  { id: 'bahrain', name: 'Bahrain', city: 'Manama', lat: 26.2235, lon: 50.5876 },
  { id: 'kuwait', name: 'Kuwait', city: 'Kuwait City', lat: 29.3759, lon: 47.9774 },
] as const;
type Market = 'all' | (typeof destinations)[number]['id'];

function toSphere(lat: number, lon: number, radius = EARTH_RADIUS) {
  const phi = THREE.MathUtils.degToRad(lat);
  const lambda = THREE.MathUtils.degToRad(lon - CENTRAL_MERIDIAN);
  return new THREE.Vector3(
    radius * Math.cos(phi) * Math.sin(lambda),
    radius * Math.sin(phi),
    radius * Math.cos(phi) * Math.cos(lambda),
  );
}

// Place line segments ON the sphere. Subdivision prevents long segments from
// cutting through the sphere surface. GSHHS / World Data Bank II via Basemap.
function outlineGeometry(lines: number[][][]) {
  const coords: number[] = [];
  for (const line of lines) {
    for (let index = 1; index < line.length; index++) {
      const [lon0, lat0] = line[index - 1];
      const [lon1, lat1] = line[index];
      if (Math.abs(lon1 - lon0) > 180) continue;
      const count = Math.max(1, Math.ceil(Math.max(Math.abs(lon1 - lon0), Math.abs(lat1 - lat0)) / 2));
      let previous = toSphere(lat0, lon0, EARTH_RADIUS + 0.014);
      for (let k = 1; k <= count; k++) {
        const progress = k / count;
        const next = toSphere(
          lat0 + (lat1 - lat0) * progress,
          lon0 + (lon1 - lon0) * progress,
          EARTH_RADIUS + 0.014,
        );
        coords.push(previous.x, previous.y, previous.z, next.x, next.y, next.z);
        previous = next;
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
  return geometry;
}

function Geography({ minimal }: { minimal: boolean }) {
  const coastline = useMemo(() => outlineGeometry(geography.coasts), []);
  const borders = useMemo(() => minimal ? null : outlineGeometry(geography.borders), [minimal]);
  useEffect(() => () => { coastline.dispose(); borders?.dispose(); }, [coastline, borders]);
  return <>
    <lineSegments geometry={coastline}>
      <lineBasicMaterial color="#6e9cb0" transparent opacity={0.72} depthWrite={false}/>
    </lineSegments>
    {borders && <lineSegments geometry={borders}>
      <lineBasicMaterial color="#54758a" transparent opacity={0.28} depthWrite={false}/>
    </lineSegments>}
  </>;
}

function Marker({ lat, lon, origin = false, active = true }: {
  lat: number; lon: number; origin?: boolean; active?: boolean;
}) {
  const position = useMemo(() => toSphere(lat, lon, EARTH_RADIUS + 0.04), [lat, lon]);
  const quaternion = useMemo(() => new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 0, 1), position.clone().normalize(),
  ), [position]);
  return <group position={position}>
    <mesh>
      <sphereGeometry args={[origin ? 0.07 : 0.044, 14, 12]}/>
      <meshBasicMaterial color={active ? '#f6c98a' : '#8296a9'}/>
    </mesh>
    <mesh quaternion={quaternion}>
      <ringGeometry args={[origin ? 0.105 : 0.07, origin ? 0.119 : 0.084, 32]}/>
      <meshBasicMaterial color="#E4B77A" transparent opacity={active ? .95 : .25} side={THREE.DoubleSide} depthWrite={false}/>
    </mesh>
  </group>;
}

function SourcingRoute({ destination, featured, animated }: {
  destination: typeof destinations[number]; featured: boolean; animated: boolean;
}) {
  const curve = useMemo(() => {
    const start = toSphere(ROUTE_ORIGIN.lat, ROUTE_ORIGIN.lon);
    const end = toSphere(destination.lat, destination.lon);
    const points = Array.from({ length: 71 }, (_, step) => {
      const t = step / 70;
      // Great-circle approximation, elevated to indicate a conceptual connection.
      const elevated = EARTH_RADIUS + .055 + Math.sin(Math.PI * t) * (.28 + (destinations.findIndex(m => m.id === destination.id) % 3) * .045);
      return start.clone().lerp(end, t).normalize().multiplyScalar(elevated);
    });
    return new THREE.CatmullRomCurve3(points);
  }, [destination]);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 80, featured ? .012 : .007, 5, false), [curve, featured]);
  const pulse = useRef<THREE.Mesh>(null);
  useEffect(() => () => tube.dispose(), [tube]);
  useFrame(({ clock }) => {
    if (!pulse.current) return;
    const progress = animated ? ((clock.elapsedTime * (featured ? .11 : .075) + destinations.findIndex(m => m.id === destination.id) / 6) % 1) : .5;
    pulse.current.position.copy(curve.getPointAt(progress));
  });
  return <>
    <mesh geometry={tube}>
      <meshBasicMaterial color={featured ? '#f3bb75' : '#c58b52'} transparent opacity={featured ? 1 : .53} depthWrite={false}/>
    </mesh>
    <mesh ref={pulse}>
      <sphereGeometry args={[featured ? .034 : .024, 10, 10]}/>
      <meshBasicMaterial color={featured ? '#fff0d6' : '#e4b77a'} transparent opacity={animated ? 1 : .65}/>
    </mesh>
  </>;
}

function GlobeEarth({ market, animated, minimal }: { market: Market; animated: boolean; minimal: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }, dt) => {
    if (group.current && animated) {
      // Gentle slow motion keeps India and Gulf visible until the user drags.
      const target = Math.sin(clock.elapsedTime * .27) * .15;
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, target, 1.1, dt);
    }
  });
  return <group ref={group}>
    <mesh>
      <sphereGeometry args={[EARTH_RADIUS, minimal ? 40 : 72, minimal ? 30 : 56]}/>
      <meshStandardMaterial color="#102e49" metalness={0.23} roughness={0.84}/>
    </mesh>
    <mesh>
      <sphereGeometry args={[EARTH_RADIUS + .005, 40, 24]}/>
      <meshBasicMaterial color="#27749a" wireframe transparent opacity={.055} depthWrite={false}/>
    </mesh>
    <Geography minimal={minimal}/>
    <Marker lat={ROUTE_ORIGIN.lat} lon={ROUTE_ORIGIN.lon} origin/>
    {destinations.filter(d => market === 'all' || market === d.id).map(d => <SourcingRoute
      key={d.id} destination={d} featured={market === d.id || d.id === 'uae'} animated={animated}/>) }
    {destinations.map(d => <Marker key={d.id} lat={d.lat} lon={d.lon} active={market === 'all' || market === d.id}/>)}
  </group>;
}

function Scene({ market, animated, minimal, resetSignal }: {
  market: Market; animated: boolean; minimal: boolean; resetSignal: number;
}) {
  const controls = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  useEffect(() => { controls.current?.reset(); }, [resetSignal]);
  return <>
    <ambientLight intensity={1.45}/>
    <directionalLight position={[5, 4, 6]} color="#d8eaf8" intensity={2.3}/>
    <pointLight position={[-3, -2, 4]} color="#c58b52" intensity={12} distance={12}/>
    {!minimal && <Stars radius={38} depth={16} count={390} factor={2} saturation={0} fade speed={0}/>} 
    <GlobeEarth market={market} animated={animated} minimal={minimal}/>
    <OrbitControls ref={controls} enableRotate enableZoom enablePan enableDamping dampingFactor={.07}
      minDistance={4.4} maxDistance={10.5} minPolarAngle={.25} maxPolarAngle={Math.PI - .25}
      zoomSpeed={.65} panSpeed={.45} rotateSpeed={.55}/>
  </>;
}

export default function Globe({ minimal = false, reducedMotion = false }: {
  minimal?: boolean; reducedMotion?: boolean;
}) {
  const [market, setMarket] = useState<Market>('all');
  const [playing, setPlaying] = useState(!reducedMotion);
  const [resetSignal, setResetSignal] = useState(0);
  useEffect(() => setPlaying(!reducedMotion), [reducedMotion]);
  return <div className="globe-ui" aria-label="Interactive 3D Earth showing India to GCC sourcing connections">
    <div className="globe-canvas" aria-label="Drag globe to rotate; mouse wheel or pinch to zoom; right-drag to move">
      <Canvas camera={{ position: [0, .3, 6.85], fov: 44 }} dpr={[1, minimal ? 1.2 : 1.7]}
        gl={{ alpha: true, antialias: !minimal, powerPreference: minimal ? 'low-power' : 'high-performance' }}>
        <Scene market={market} animated={playing} minimal={minimal} resetSignal={resetSignal}/>
      </Canvas>
    </div>
    <div className="globe-toolbar" aria-label="Globe controls">
      <button type="button" onClick={() => setPlaying(prev => !prev)} title={playing ? 'Pause globe animation' : 'Resume globe animation'}
        aria-label={playing ? 'Pause globe animation' : 'Resume globe animation'}>
        {playing ? <Pause size={14}/> : <Play size={14}/>}
      </button>
      <button type="button" onClick={() => { setResetSignal(n => n + 1); setMarket('all'); }} title="Reset globe view"
        aria-label="Reset globe view"><RotateCcw size={14}/></button>
      <span className="globe-instruction"><Move size={13}/> DRAG · ZOOM · MOVE</span>
    </div>
    <div className="globe-market-switcher" aria-label="Choose an India to Gulf sourcing connection">
      <button type="button" aria-pressed={market === 'all'} className={market === 'all' ? 'selected' : ''} onClick={() => setMarket('all')}>All Gulf</button>
      {destinations.map(d => <button type="button" key={d.id} aria-pressed={market === d.id}
        className={market === d.id ? 'selected' : ''} onClick={() => setMarket(d.id)}>{d.name}</button>)}
    </div>
    <p className="globe-caption">Ahmedabad, India ↗ GCC markets · Conceptual sourcing links, not live shipments</p>
  </div>;
}
