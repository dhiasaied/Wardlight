import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const geos = new Map();
const geo = (key, make) => { if (!geos.has(key)) geos.set(key, make()); return geos.get(key); };
export const boxGeo = (w, h, d, r = 0.02) => geo(`b${[w, h, d, r]}`, () => {
  const m = Math.min(w, h, d);
  return r <= 0 || m < 0.012 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 3, Math.min(r, m * 0.49));
});

export function Box({ s, r, m, ...p }) { return <mesh geometry={boxGeo(...s, r)} material={m} castShadow receiveShadow {...p} />; }
export function Cyl({ r = 0.05, r2, h = 1, seg = 28, open = false, m, ...p }) {
  return <mesh geometry={geo(`c${[r, r2, h, seg, open]}`, () => new THREE.CylinderGeometry(r2 ?? r, r, h, seg, 1, open))} material={m} castShadow receiveShadow {...p} />;
}
export function Ball({ r = 0.1, m, seg = 24, cut, ...p }) {
  return <mesh geometry={geo(`s${[r, seg, cut]}`, () => new THREE.SphereGeometry(r, seg, Math.round(seg * 0.75), 0, Math.PI * 2, 0, cut ? Math.PI * cut : Math.PI))} material={m} castShadow receiveShadow {...p} />;
}
export function Ring({ r = 0.1, t = 0.01, arc = Math.PI * 2, m, ...p }) {
  return <mesh geometry={geo(`t${[r, t, arc]}`, () => new THREE.TorusGeometry(r, t, 10, 40, arc))} material={m} castShadow {...p} />;
}
export function Pill({ r = 0.05, h = 0.2, m, ...p }) {
  return <mesh geometry={geo(`p${[r, h]}`, () => new THREE.CapsuleGeometry(r, h, 6, 18))} material={m} castShadow receiveShadow {...p} />;
}
export function Turned({ pts, m, seg = 36, ...p }) {
  return <mesh geometry={geo(`l${JSON.stringify(pts)}${seg}`, () => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg))} material={m} castShadow receiveShadow {...p} />;
}
export function Tube({ pts, r = 0.015, m, ...p }) {
  return <mesh geometry={geo(`u${JSON.stringify(pts)}${r}`, () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((a) => new THREE.Vector3(...a)), false, 'catmullrom', 0.2), Math.max(12, pts.length * 10), r, 10))} material={m} castShadow receiveShadow {...p} />;
}
export function Flat({ s, m, ...p }) { return <mesh geometry={geo(`f${s}`, () => new THREE.PlaneGeometry(...s))} material={m} receiveShadow {...p} />; }

let blobMat;
/** Soft contact shadow under furniture. */
export function Blob({ s = [1, 1], o = 0.5, ...p }) {
  if (!blobMat) {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 8, 64, 64, 63);
    g.addColorStop(0, 'rgba(12,20,36,.62)'); g.addColorStop(0.55, 'rgba(12,20,36,.34)'); g.addColorStop(1, 'rgba(12,20,36,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    blobMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  }
  return <mesh geometry={geo('blob', () => new THREE.PlaneGeometry(1, 1))} material={blobMat} rotation-x={-Math.PI / 2} position-y={0.006} scale={[s[0], s[1], 1]} {...p} />;
}

/** Merges static children into one mesh per material, so a furnished house stays cheap to draw. */
export function Bake({ children, ...p }) {
  const src = useRef(); const out = useRef();
  useLayoutEffect(() => {
    const root = src.current; const target = out.current;
    root.visible = true; root.updateWorldMatrix(true, true);
    const inv = root.matrixWorld.clone().invert(); const buckets = new Map(); const rel = new THREE.Matrix4();
    root.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      const key = `${o.material.uuid}|${o.castShadow}`;
      if (!buckets.has(key)) buckets.set(key, { m: o.material, cast: o.castShadow, list: [] });
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(n)) g.deleteAttribute(n);
      g.clearGroups();
      g.applyMatrix4(rel.multiplyMatrices(inv, o.matrixWorld));
      buckets.get(key).list.push(g);
    });
    for (const { m, cast, list } of buckets.values()) {
      const mesh = new THREE.Mesh(mergeGeometries(list, false), m);
      mesh.castShadow = cast; mesh.receiveShadow = !m.transparent; target.add(mesh);
      list.forEach((g) => g.dispose());
    }
    root.visible = false;
    return () => { root.visible = true; [...target.children].forEach((c) => { c.geometry.dispose(); target.remove(c); }); };
  }, []);
  return <group {...p}><group ref={src}>{children}</group><group ref={out} /></group>;
}
export const useStable = (make) => useMemo(make, []);
