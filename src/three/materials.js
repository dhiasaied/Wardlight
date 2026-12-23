import * as THREE from 'three';

const textures = new Map();
function paint(key, w, h, draw, repeat = [1, 1], srgb = true) {
  const id = `${key}|${repeat}`;
  if (textures.has(id)) return textures.get(id);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  textures.set(id, t);
  return t;
}
const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

const patterns = {
  planks: (rep) => paint('planks', 512, 512, (x, w, h) => {
    const r = seeded(7); const tones = ['#C79A6B', '#BF9060', '#CDA276', '#B98A5B', '#C4966A'];
    for (let i = 0; i < 4; i++) {
      const cut = r() * w;
      for (const [a, b] of [[0, cut], [cut, w - cut]]) { x.fillStyle = tones[Math.floor(r() * 5)]; x.fillRect(a, i * 128, b, 128); }
      for (let g = 0; g < 26; g++) { x.strokeStyle = `rgba(92,58,28,${0.05 + r() * 0.12})`; x.lineWidth = 1 + r() * 2; const y = i * 128 + r() * 128; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w / 3, y + r() * 12 - 6, w / 1.5, y + r() * 12 - 6, w, y); x.stroke(); }
      x.fillStyle = 'rgba(60,36,16,.5)'; x.fillRect(0, i * 128, w, 2); x.fillRect(cut, i * 128, 2, 128);
    }
  }, rep),
  wood: (rep) => paint('wood', 256, 256, (x, w, h) => {
    const r = seeded(21); x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, w, h);
    for (let g = 0; g < 60; g++) { x.strokeStyle = `rgba(90,55,25,${0.04 + r() * 0.12})`; x.lineWidth = 1 + r() * 3; const y = r() * h; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(80, y + r() * 14 - 7, 170, y + r() * 14 - 7, w, y); x.stroke(); }
  }, rep),
  tiles: (rep) => paint('tiles', 256, 256, (x, w, h) => {
    x.fillStyle = '#C7D2D4'; x.fillRect(0, 0, w, h); const r = seeded(3);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 238 + Math.floor(r() * 14); x.fillStyle = `rgb(${v},${v + 1},${v})`; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); }
  }, rep),
  checker: (rep) => paint('checker', 256, 256, (x, w, h) => {
    x.fillStyle = '#E8EEE9'; x.fillRect(0, 0, w, h); x.fillStyle = '#A9CFC0'; x.fillRect(0, 0, 128, 128); x.fillRect(128, 128, 128, 128);
    x.fillStyle = 'rgba(40,60,60,.18)'; for (const a of [0, 128]) { x.fillRect(a, 0, 2, h); x.fillRect(0, a, w, 2); }
  }, rep),
  speckle: (rep) => paint('speckle', 512, 512, (x, w, h) => {
    x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, w, h); const r = seeded(11);
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(40,55,75,${0.05 + r() * 0.16})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
  }, rep),
  weave: (rep) => paint('weave', 128, 128, (x, w, h) => {
    x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.fillStyle = (i + j) % 2 ? '#A8A8A8' : '#5E5E5E'; x.fillRect(i * 8 + 1, j * 8 + 1, 6, 6); }
  }, rep, false),
  slate: (rep) => paint('slate', 256, 256, (x, w, h) => {
    x.fillStyle = '#8D9BB0'; x.fillRect(0, 0, w, h); const r = seeded(5);
    for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { const v = 205 + Math.floor(r() * 45); x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(i * 64 + (j % 2) * 32 + 1.5, j * 32 + 1.5, 61, 29); }
  }, rep),
};

const cache = new Map();
/** Shared materials: same request, same instance. Baking relies on it. */
export function mat(color, { rough = 0.7, metal = 0, map, rep = [1, 1], bump, bumpScale = 1, glow, glowI = 1, opacity, side, env } = {}) {
  const key = [color, rough, metal, map, rep, bump, bumpScale, glow, glowI, opacity, side, env].join('|');
  if (cache.has(key)) return cache.get(key);
  const m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  if (map) m.map = patterns[map](rep);
  if (bump) { m.bumpMap = patterns[bump](rep); m.bumpScale = bumpScale; }
  if (glow) { m.emissive = new THREE.Color(glow); m.emissiveIntensity = glowI; }
  if (opacity !== undefined) { m.transparent = true; m.opacity = opacity; m.depthWrite = false; }
  if (side) m.side = THREE.DoubleSide;
  if (env !== undefined) m.envMapIntensity = env;
  cache.set(key, m);
  return m;
}
export const M = {
  white: () => mat('#F4F6F4', { rough: 0.55 }),
  steel: () => mat('#C9D1D8', { rough: 0.28, metal: 0.85 }),
  chrome: () => mat('#E8EDF1', { rough: 0.12, metal: 1 }),
  dark: () => mat('#28344A', { rough: 0.6 }),
  rubber: () => mat('#1E2430', { rough: 0.9 }),
  oak: () => mat('#C99E6E', { rough: 0.55, map: 'wood' }),
  walnut: () => mat('#7E5538', { rough: 0.5, map: 'wood' }),
  cloth: (c, rep = [6, 6]) => mat(c, { rough: 0.95, bump: 'weave', bumpScale: 0.6, rep }),
  plastic: (c) => mat(c, { rough: 0.38 }),
  leaf: () => mat('#3E7F4F', { rough: 0.8 }),
};
/** Draws text or shapes on a small canvas, for screens, labels and signs. */
export function drawn(key, w, h, draw) { return paint(`drawn-${key}`, w, h, draw); }
export function labelMat(key, w, h, draw, { glow = 0, rough = 0.6 } = {}) {
  const id = `label-${key}-${glow}`;
  if (cache.has(id)) return cache.get(id);
  const map = drawn(key, w, h, draw);
  const m = new THREE.MeshStandardMaterial({ map, roughness: rough });
  if (glow) { m.emissiveMap = map; m.emissive = new THREE.Color('#ffffff'); m.emissiveIntensity = glow; }
  cache.set(id, m);
  return m;
}
