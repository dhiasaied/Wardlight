import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const beat = (p) => (p < 0.1 ? Math.sin(p * 31.4) * 0.12 : p < 0.16 ? 0 : p < 0.19 ? -0.14 : p < 0.23 ? 1 : p < 0.27 ? -0.3 : p < 0.42 ? 0 : p < 0.6 ? Math.sin((p - 0.42) * 17.4) * 0.22 : 0);
const FONT = '"Atkinson Hyperlegible Next Variable", sans-serif';

/** A vital signs screen drawn on a canvas, with traces that run at the real rates. */
export function useMonitorMaterial(v = { hr: 72, bp: '128/76', rr: 15, t: 36.5, spo2: 97 }) {
  const { ctx, texture, material } = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 540; c.height = 340;
    const texture = new THREE.CanvasTexture(c); texture.colorSpace = THREE.SRGBColorSpace;
    return { ctx: c.getContext('2d'), texture, material: new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }) };
  }, []);
  useEffect(() => () => { texture.dispose(); material.dispose(); }, [texture, material]);
  const clock = useMemo(() => ({ last: -1 }), []);
  useFrame(({ clock: { elapsedTime: t } }) => {
    if (t - clock.last < 0.05) return;
    clock.last = t;
    const x = ctx; x.fillStyle = '#0E1830'; x.fillRect(0, 0, 540, 340);
    const trace = (y, amp, colour, fn) => { x.strokeStyle = colour; x.lineWidth = 4; x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i <= 330; i += 3) { const yy = y - fn(t * 1 - (330 - i) / 110) * amp; i ? x.lineTo(i + 14, yy) : x.moveTo(14, yy); } x.stroke(); };
    trace(90, 52, '#7BE0AE', (s) => beat((((s * v.hr) / 60) % 1 + 1) % 1));
    trace(188, 28, '#8CC4F5', (s) => Math.max(-0.6, Math.sin(((s * v.hr) / 60) * Math.PI * 2)) );
    trace(292, 24, '#FFC738', (s) => Math.sin(((s * v.rr) / 60) * Math.PI * 2));
    const row = (label, value, unit, y, colour) => { x.fillStyle = colour; x.font = `400 20px ${FONT}`; x.fillText(label, 364, y - 46); x.font = `700 48px ${FONT}`; x.fillText(value, 364, y); x.font = `400 18px ${FONT}`; x.fillText(unit, 372 + x.measureText('').width + String(value).length * 27, y); };
    row('Pulse', v.hr, '/min', 72, '#7BE0AE'); row('Oxygen', v.spo2, '%', 158, '#8CC4F5'); row('Breathing', v.rr, '/min', 244, '#FFC738');
    x.fillStyle = '#FFFFFF'; x.font = `700 28px ${FONT}`; x.fillText(v.bp, 364, 288); x.fillText(`${v.t.toFixed(1)} °C`, 364, 324);
    texture.needsUpdate = true;
  });
  return material;
}
