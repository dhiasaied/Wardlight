import { Component, Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import House, { ROOMS } from './House.jsx';
import { isCalm } from '../learning/store.js';
import { isRtl } from '../i18n/tr.js';

let gl2;
export const hasWebGL = () => { if (gl2 === undefined) { try { gl2 = Boolean(document.createElement('canvas').getContext('webgl2')); } catch { gl2 = false; } } return gl2; };

export class Guard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed || !hasWebGL() ? this.props.fallback : this.props.children; }
}
/** Studio light built from plain panels, so no HDR file has to be downloaded. */
export function Studio({ intensity = 1 }) {
  return (
    <Environment resolution={128} frames={1} environmentIntensity={intensity}>
      <color attach="background" args={['#8FA3BC']} />
      <Lightformer intensity={3} position={[0, 6, 3]} rotation-x={Math.PI / 2} scale={[10, 5, 1]} />
      <Lightformer intensity={2} position={[-6, 2, 4]} rotation-y={Math.PI / 2.6} scale={[4, 5, 1]} color="#EAF3FF" />
      <Lightformer intensity={1.4} position={[6, 2, 3]} rotation-y={-Math.PI / 2.6} scale={[3, 4, 1]} color="#FFE8C4" />
    </Environment>
  );
}

const TAN = Math.tan((32 / 2) * (Math.PI / 180));
const ease = (t) => t * t * (3 - 2 * t);
/** Camera shots. sx, sy move the picture inside the frame, as a share of its size. */
export function shot(name, aspect) {
  const tall = aspect < 0.95;
  if (ROOMS[name]) {
    const r = ROOMS[name]; const left = r.x > 1 || name === 'hall' ? -1 : 1;
    const d = tall ? Math.max(5.2, 2.05 / (TAN * aspect)) : Math.max(6.1, 3.35 / (TAN * aspect));
    return { p: [r.x + left * 0.55, r.y + 1.75, d], l: [r.x, r.y + 1.18, -0.5], sx: 0.2, sy: tall ? -0.2 : 0 };
  }
  const annex = name === 'annex'; const h = annex ? 7 : 8.6; const w = annex ? (tall ? 13 : 18.4) : tall ? 9 : 14.5; const share = tall ? 0.46 : name === 'plain' || annex ? 0.92 : 0.57;
  const d = Math.max(h / 2 / TAN / share, w / 2 / (TAN * aspect) / 0.98);
  const wide = { p: [name === 'dawn' ? 2.5 : -2, 4.6, d], l: [0, annex ? 2.5 : 3.05, 0], sx: 0, sy: name === 'plain' || annex ? 0 : tall ? 0.28 : 0.2 };
  if (name === 'dawn') return { ...wide, sx: tall ? 0 : 0.17, sy: tall ? -0.18 : 0.02, p: [2.5, 4.4, d * (tall ? 1 : 0.92)] };
  return wide;
}

/** Moves through `shots` following rig.current.t, a number from 0 to shots.length - 1. */
function Rig({ shots, rig, sway = 1 }) {
  const { camera, size, pointer } = useThree();
  const now = useMemo(() => ({ p: new THREE.Vector3(), l: new THREE.Vector3(), a: new THREE.Vector3(), t: null, mx: 0, my: 0 }), []);
  const calm = isCalm();
  useFrame((_, dt) => {
    const aspect = size.width / size.height; const d = Math.min(dt, 0.05);
    const want = rig.current.t;
    now.t = now.t === null || calm ? want : THREE.MathUtils.damp(now.t, want, 6, d);
    const i = Math.min(Math.floor(now.t), shots.length - 1); const f = calm ? Math.round(now.t - i) : ease(THREE.MathUtils.clamp((now.t - i - 0.18) / 0.64, 0, 1));
    const A = shot(shots[i], aspect); const B = shot(shots[Math.min(i + 1, shots.length - 1)], aspect);
    now.p.set(...A.p).lerp(now.a.set(...B.p), f); now.l.set(...A.l).lerp(now.a.set(...B.l), f);
    const away = Math.sin(f * Math.PI) * now.a.set(...A.p).distanceTo(new THREE.Vector3(...B.p)) * 0.16; now.p.z += away;
    now.mx = THREE.MathUtils.damp(now.mx, calm ? 0 : pointer.x, 3, d); now.my = THREE.MathUtils.damp(now.my, calm ? 0 : pointer.y, 3, d);
    camera.position.copy(now.p); camera.position.x += now.mx * 0.028 * now.p.z * sway; camera.position.y += now.my * 0.014 * now.p.z * sway;
    camera.lookAt(now.l);
    const mix = (k) => A[k] + (B[k] - A[k]) * f; const side = size.width >= 900 ? (isRtl() ? -1 : 1) : 0;
    camera.setViewOffset(size.width, size.height, -mix('sx') * size.width * side, -mix('sy') * size.height, size.width, size.height);
  });
  return null;
}

/** Lowers the drawing resolution in small steps while the scene runs under 45 frames a second. */
function Sharpness({ min = 0.8 }) {
  const setDpr = useThree((s) => s.setDpr); const gl = useThree((s) => s.gl); const m = useRef({ n: 0, t: 0, skip: 40 }).current;
  useFrame((_, dt) => {
    if (dt > 0.3) { m.n = 0; m.t = 0; return; } // the tab was hidden or the canvas was paused
    if (m.skip > 0) { m.skip -= 1; return; }
    m.n += 1; m.t += dt; if (m.t < 1.2) return;
    const fps = m.n / m.t; const now = gl.getPixelRatio(); m.n = 0; m.t = 0;
    if (fps < 45 && now > min) { setDpr(Math.max(min, now * (fps < 28 ? 0.72 : 0.88))); m.skip = 10; }
  });
  return null;
}

export function HouseCanvas({ live, wing = 'main', shots = [wing === 'annex' ? 'annex' : 'plain'], rig, onRoom, onHover, active = true, label, onReady, sway }) {
  const still = useRef({ t: 0 }); const own = useRef(null);
  return (
    <Canvas ref={own} role="img" aria-label={label} dpr={[1, 1.6]} frameloop={active ? 'always' : 'never'} shadows={{ type: THREE.PCFShadowMap }} camera={{ fov: 32, near: 0.3, far: 80, position: [-2, 4.6, 24] }} gl={{ antialias: true, powerPreference: 'high-performance' }} onCreated={(s) => { s.gl.toneMapping = THREE.NeutralToneMapping; s.gl.toneMappingExposure = 0.95; if (import.meta.env.DEV) window.__house = { live, state: s }; }}>
      <Suspense fallback={null}><Studio /><House live={live} wing={wing} onRoom={onRoom} onHover={onHover} /><Ready onReady={onReady} /></Suspense>
      <Rig shots={shots} rig={rig || still} sway={sway} /><Sharpness />
    </Canvas>
  );
}
function Ready({ onReady }) {
  const n = useRef(0);
  useFrame(() => { n.current += 1; if (n.current === 3) onReady?.(); });
  return null;
}

/** The smaller stage used by the labs. */
export function LabStage({ colour = '#D3E3F6', floor, camera = [0, 1.9, 5.2], look = [0, 0.8, 0], fov = 32, label, children, orbit = true, width = 4.2 }) {
  return (
    <Guard fallback={<p className="lab-flat">3D is not available in this browser. The buttons on this page do the same work.</p>}>
      <Canvas role="img" aria-label={label} dpr={[1, 1.75]} shadows={{ type: THREE.PCFShadowMap }} camera={{ fov, position: camera, near: 0.1, far: 60 }} onCreated={(s) => { s.gl.toneMapping = THREE.NeutralToneMapping; s.gl.toneMappingExposure = 0.92; if (import.meta.env.DEV) window.__lab = s; }}>
        <color attach="background" args={[colour]} />
        <Suspense fallback={null}>
          <Studio intensity={0.55} />
          <hemisphereLight args={['#FFFFFF', '#8D9AA8', 0.75]} />
          <directionalLight position={[3.2, 6, 4.2]} intensity={2.4} color="#FFF4E2" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003} shadow-normalBias={0.02} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-3} />
          <mesh rotation-x={-Math.PI / 2} receiveShadow position-y={-0.002}><circleGeometry args={[30, 64]} /><meshStandardMaterial color={floor || colour} roughness={0.95} envMapIntensity={0.6} /></mesh>
          {children}
        </Suspense>
        <Fit camera={camera} look={look} width={width} />
        {orbit && <OrbitControls makeDefault enablePan={false} enableZoom={false} target={look} minPolarAngle={0.75} maxPolarAngle={1.5} minAzimuthAngle={-0.75} maxAzimuthAngle={0.75} rotateSpeed={0.55} />}
      </Canvas>
    </Guard>
  );
}
/** Steps back on narrow screens until `width` metres fit. */
function Fit({ camera: at, look, width }) {
  const { camera, size } = useThree();
  useEffect(() => {
    const dir = new THREE.Vector3(...at).sub(new THREE.Vector3(...look)); const tan = Math.tan((camera.fov * Math.PI) / 360);
    const need = width / 2 / (tan * (size.width / size.height));
    camera.position.copy(dir.setLength(Math.max(dir.length(), need))).add(new THREE.Vector3(...look)); camera.lookAt(...look); camera.updateProjectionMatrix();
  }, [size.width, size.height, at.join(), look.join()]);
  return null;
}
