// The eight rooms of the annex. Same measures, light and materials as the main house.
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { M, labelMat, mat } from './materials.js';
import { Bake, Ball, Blob, Box, Cyl, Flat, Pill, Ring, Tube, Turned } from './kit.jsx';
import { Figure, pose, poses } from './Figure.jsx';
import * as F from './furniture.jsx';
import { useMonitorMaterial } from './Monitor.jsx';

const PI = Math.PI; const H = PI / 2;
const back = -1.68;
export const annexLooks = {
  m6: { wall: '#BFDFE6', floor: ['tiles', '#DDEDF0', [5, 4.2]] },
  m7: { wall: '#CFE0B4', floor: ['speckle', '#DCE6C4', [2, 2]] },
  m8: { wall: '#F3DCA6', floor: ['planks', '#FFFFFF', [2, 1.7]] },
  m9: { wall: '#D3CDEB', floor: ['planks', '#E8DCEB', [2, 1.7]] },
  m10: { wall: '#CDD6DF', floor: ['speckle', '#E3E8EA', [2, 2]] },
  m11: { wall: '#F0CCDD', floor: ['planks', '#F4DDE4', [2, 1.7]] },
  m12: { wall: '#F0CDBF', floor: ['planks', '#F0D2AF', [2, 1.7]] },
  m13: { wall: '#C2DAEA', floor: ['speckle', '#E3E8EA', [2, 2]] },
};

export function Toilet() {
  const w = mat('#FBFCFB', { rough: 0.18 });
  return (<group><Blob s={[0.8, 1]} /><Box s={[0.4, 0.36, 0.18]} r={0.03} m={w} position={[0, 0.72, -0.1]} /><Box s={[0.42, 0.03, 0.2]} r={0.012} m={w} position={[0, 0.915, -0.1]} /><Turned m={w} pts={[[0, 0], [0.13, 0], [0.12, 0.12], [0.2, 0.34], [0.215, 0.4], [0, 0.4]]} position={[0, 0, 0.18]} scale={[1, 1, 1.2]} /><Ring r={0.17} t={0.032} m={M.plastic('#0F7387')} rotation-x={H} position={[0, 0.42, 0.18]} scale={[1, 1.2, 0.7]} /></group>);
}
export function Sign({ k, bg, draw, s = [0.4, 0.4] }) { return <Flat s={s} m={labelMat(`sign${k}`, 256, Math.round((256 * s[1]) / s[0]), (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); draw(x, w, h); })} />; }
export const toiletSign = (x) => { x.fillStyle = '#FFFFFF'; x.fillRect(74, 44, 100, 56); x.beginPath(); x.ellipse(128, 138, 66, 34, 0, 0, 7); x.fill(); x.fillRect(104, 160, 48, 52); };
const words = (lines, c = '#13213F', size = 40) => (x, w, h) => { x.fillStyle = c; x.textAlign = 'center'; x.font = `700 ${size}px "Familjen Grotesk Variable", sans-serif`; lines.forEach((t, i) => x.fillText(t, w / 2, h / 2 + size * 0.35 + (i - (lines.length - 1) / 2) * size * 1.2)); };
const Planter = ({ w = 0.9, c = ['#C42D35', '#FFC738', '#F4F6F4'] }) => (<group><Blob s={[w * 1.2, 0.8]} /><Box s={[w, 0.5, 0.42]} r={0.02} m={M.oak()} position-y={0.45} />{[-1, 1].map((s) => <Box key={s} s={[0.06, 0.24, 0.36]} m={M.oak()} position={[s * (w / 2 - 0.08), 0.12, 0]} />)}<Box s={[w - 0.08, 0.02, 0.34]} r={0} m={mat('#5B4030', { rough: 1 })} position-y={0.695} />{Array.from({ length: Math.round(w * 8) }, (_, i) => <group key={i} position={[-w / 2 + 0.1 + i * 0.12, 0.7, (i % 2) * 0.14 - 0.07]}><Ball r={0.055} seg={12} m={M.leaf()} position-y={0.05} /><Ball r={0.038} seg={12} m={mat(c[i % c.length], { rough: 0.9 })} position-y={0.12} /></group>)}</group>);
export function Candle({ position }) { return <group position={position}><Cyl r={0.045} h={0.1} m={mat('#F6EFD8', { rough: 0.5 })} position-y={0.05} /><Ball r={0.016} seg={12} castShadow={false} m={mat('#FFE9B8', { glow: '#FFB02E', glowI: 2.2 })} position-y={0.125} scale={[1, 1.7, 1]} /></group>; }
export const Walker = ({ c = '#C42D35' }) => (<group><Blob s={[0.9, 0.8]} />{[-1, 1].map((s) => <Tube key={s} m={M.plastic(c)} r={0.015} pts={[[s * 0.27, 0.04, 0.26], [s * 0.26, 0.5, 0.16], [s * 0.25, 0.86, 0.02], [s * 0.25, 0.88, -0.12], [s * 0.27, 0.5, -0.2], [s * 0.28, 0.04, -0.26]]} />)}{[0.42, 0.72].map((y) => <Cyl key={y} r={0.013} h={0.52} m={M.plastic(c)} rotation-z={H} position={[0, y, 0.12]} />)}{[-1, 1].map((s) => <Pill key={s} r={0.022} h={0.12} m={M.rubber()} rotation-x={H} position={[s * 0.25, 0.89, -0.06]} />)}</group>);

function Bathroom() {
  const wet = mat('#EEF4F5', { rough: 0.3 });
  return (
    <Bake>
      <Flat s={[4, 1.5]} m={mat('#FFFFFF', { map: 'tiles', rep: [9, 3.4], rough: 0.25 })} position={[0, 0.76, back - 0.01]} />
      <Box s={[1.5, 0.04, 1.4]} r={0.02} m={wet} position={[-1.2, 0.02, -0.98]} /><Box s={[0.03, 1.9, 1.3]} r={0.012} m={mat('#8CC4F5', { rough: 0.06, opacity: 0.3 })} position={[-0.43, 0.98, -1.0]} />
      <group position={[-1.2, 0.04, -0.95]}><F.ShowerChair /></group>
      <Tube m={M.chrome()} r={0.016} pts={[[-1.2, 1.0, back + 0.03], [-1.2, 2.05, back + 0.03], [-1.2, 2.14, back + 0.12], [-1.2, 2.12, back + 0.3]]} /><Cyl r={0.1} h={0.03} m={M.chrome()} position={[-1.2, 2.1, back + 0.32]} rotation-x={0.3} />
      <group position={[-1.72, 1.0, back + 0.01]}><F.GrabRail w={0.45} /></group>
      <group position={[0.35, 0, -1.42]}><Toilet /></group><group position={[0.75, 0.86, back + 0.01]} rotation-z={-0.7}><F.GrabRail w={0.55} /></group>
      <group position={[0.35, 1.62, back + 0.005]}><Sign k="wc" bg="#0F7387" draw={toiletSign} s={[0.36, 0.36]} /></group>
      <group position={[1.42, 0, -1.34]}><Box s={[0.95, 0.62, 0.46]} r={0.02} m={M.oak()} position-y={0.45} /><Blob s={[1.2, 0.8]} /><group position-y={0.83}><F.Basin w={0.72} /></group><Box s={[0.74, 0.92, 0.03]} r={0.014} m={mat('#DCEBF2', { rough: 0.05, metal: 0.6 })} position={[0, 1.6, -0.31]} /></group>
      <group position={[0.55, 0, 0.35]} rotation-y={0.5}><F.Trolley c="#0F7387">{['#FFFFFF', '#CDE8EE', '#FFFFFF'].map((c, i) => <Box key={i} s={[0.36, 0.06, 0.26]} r={0.026} m={M.cloth(c)} position={[0, 0.035 + i * 0.062, 0]} />)}</F.Trolley></group>
      <group position={[-0.7, 0, 0.42]} rotation-y={0.9}><F.Wheelchair c="#0F7387" /><Figure pose={pose({ ...poses.sit, at: [0, 0.6, 0] })} skin="#E3B08C" hair="#E1E4E6" style="bob" tunic="#FFFFFF" legs="#CDE8EE" mood={0.8} /></group>
      <Figure pose={pose({ ...poses.help, torso: [0.2, 0, 0] })} skin="#8E5A3C" hair="#1E1613" style="bun" tunic="#0F7387" position={[0.02, 0, 0.75]} rotation-y={-2.0} />
    </Bake>
  );
}
function Garden() {
  return (
    <Bake>
      <Ring r={1.12} t={0.17} m={mat('#E8E2D2', { rough: 0.95 })} rotation-x={H} position={[0, -0.13, -0.05]} scale={[1.35, 1, 1]} />
      <group position={[0, 0, -0.1]}><F.Tree s={0.86} c="#4F8C3E" /></group>
      <group position={[-1.35, 0, -1.32]}><Planter w={1.1} /></group><group position={[1.35, 0, -1.32]}><Planter w={1.1} c={['#8C3A5E', '#FFC738', '#F4F6F4']} /></group>
      <group position={[0, 0, -1.55]}>{[-0.4, 0.4].map((x) => <Box key={x} s={[0.06, 2.1, 0.06]} m={M.white()} position={[x, 1.05, 0]} />)}<Tube m={M.white()} r={0.03} pts={[[-0.4, 2.05, 0], [-0.25, 2.3, 0], [0.25, 2.3, 0], [0.4, 2.05, 0]]} />{[[-0.4, 1.9], [-0.3, 2.2], [0, 2.32], [0.32, 2.18], [0.42, 1.85], [-0.42, 1.4], [0.42, 1.3]].map(([x, y], i) => <Ball key={i} r={0.1} seg={12} m={i % 3 ? M.leaf() : mat('#E58FB4', { rough: 0.9 })} position={[x, y, 0.04]} />)}</group>
      <group position={[-1.5, 0, 0.35]} rotation-y={0.9}><Box s={[1.1, 0.06, 0.42]} m={M.oak()} position-y={0.46} /><Box s={[1.1, 0.32, 0.05]} m={M.oak()} position={[0, 0.8, -0.2]} rotation-x={-0.12} />{[-0.45, 0.45].map((x) => <Box key={x} s={[0.06, 0.46, 0.38]} m={M.dark()} position={[x, 0.23, 0]} />)}<Blob s={[1.5, 0.9]} /><Figure pose={poses.sit} skin="#D9A27C" hair="#F4F6F4" style="bald" tunic="#F2B233" glasses mood={1} /></group>
      <Figure pose={pose({ torso: [0.05, 0, 0], lh: [-0.3, 0, 0.03], rh: [0.25, 0, -0.03], rk: [0.3, 0, 0], ra: [-0.3, 0, -0.5] })} skin="#E3B08C" hair="#E1E4E6" style="bun" tunic="#8C3A5E" position={[1.18, 0, 0.35]} rotation-y={-0.7} mood={1} />
      <Figure pose={pose({ lh: [0.2, 0, 0.03], rh: [-0.28, 0, -0.03], la: [-0.3, 0, 0.55], head: [0, 0.5, 0] })} skin="#C98F68" hair="#3B2A20" style="short" tunic="#4F7424" position={[0.66, 0, 0.62]} rotation-y={-0.7} mood={1} />
      {[[-1.75, 1.5], [1.78, 1.3]].map(([x, y], i) => <group key={i} position={[x, y, back + 0.06]}>{[0, 1, 2, 3].map((k) => <Ball key={k} r={0.12} seg={12} m={k % 2 ? M.leaf() : mat('#326A43', { rough: 0.95 })} position={[Math.sin(k * 2) * 0.09, k * 0.2 - 0.4, 0]} scale={[1, 1, 0.6]} />)}</group>)}
    </Bake>
  );
}
function Mobility() {
  return (
    <Bake>
      <group position={[-1.18, 0, -0.95]}><F.Bed back={20} height={0.46} rails={false} blanket="#8A5A00" /></group>
      <group position={[0.42, 0, -0.5]} rotation-y={-0.45}><F.Hoist /></group>
      <group position={[1.35, 0, -0.95]} rotation-y={-0.7}><F.Wheelchair c="#8A5A00" /></group>
      <group position={[-0.1, 0, back + 0.1]}>{[0.55, 0.95].map((y) => <group key={y}><Cyl r={0.022} h={1.4} m={M.oak()} rotation-z={H} position={[1.2, y, 0.02]} /></group>)}</group>
      <group position={[1.25, 1.75, back]}><Sign k="back" bg="#FFFFFF" s={[0.9, 0.56]} draw={words(['Bed up, feet apart,', 'back at ease'], '#5C3C00', 23)} /></group>
      <group position={[-1.2, 1.7, back]}><F.Frame k="mob" w={0.5} h={0.38} c={['#F7E3B8', '#8A5A00', '#1F7F62']} /></group>
      <group position={[1.45, 0, 0.55]}><F.Mat s={[0.9, 0.7]} c="#FFC738" /></group><group position={[-1.55, 0, 0.62]} rotation-y={0.4}><Walker /></group>
      <Figure pose={pose({ torso: [0.45, 0, 0], lh: [-0.75, 0, 0.12], lk: [0.75, 0, 0], rh: [-0.5, 0, -0.12], rk: [0.6, 0, 0], at: [0, 0.79, 0], la: [-0.9, 0, 0.1], le: [-0.4, 0, 0], ra: [-0.9, 0, -0.1], re: [-0.4, 0, 0] })} skin="#8E5A3C" hair="#1E1613" style="short" tunic="#8A5A00" position={[-0.72, 0, 0.32]} rotation-y={-2.8} />
      <Figure pose={poses.hold} skin="#E3B08C" hair="#6B3E26" style="bun" tunic="#2F69B8" position={[0.98, 0, 0.18]} rotation-y={-1.4} />
    </Bake>
  );
}
function Quiet() {
  return (
    <Bake>
      <group position={[-0.62, 0, -0.98]}><F.Bed back={32} height={0.46} rails={false} blanket="#5B4B9A"><group rotation-y={H} position={[-0.1, 0, 0]}><Figure pose={pose({ ...poses.supine, torso: [0.56, 0, 0], la: [0, 0, 0.14], ra: [0, 0, -0.14], le: [-0.4, 0, 0], re: [-0.4, 0, 0] })} barefoot skin="#E3C4A8" hair="#F4F6F4" style="bob" tunic="#DED9F2" /></group></F.Bed></group>
      <group position={[0.95, 1.62, back]}><F.Window w={1.15} h={1.1} /><group position={[-0.75, -0.05, 0.08]}><F.Curtain c="#5B4B9A" h={1.55} /></group><group position={[0.75, -0.05, 0.08]}><F.Curtain c="#5B4B9A" h={1.55} /></group></group>
      <group position={[-1.74, 0, 0.0]}><F.Nightstand><F.TableLamp /></F.Nightstand></group>
      <group position={[0.02, 0, 0.12]} rotation-y={-2.6}><F.Armchair c="#5B4B9A" /></group><Figure pose={pose({ ...poses.sit, at: [0, 0.6, 0.02], torso: [0.25, 0, 0], ra: [-0.9, 0, -0.1], re: [-0.5, 0, 0] })} skin="#C98F68" hair="#3B2A20" style="bob" tunic="#46566B" position={[0.02, 0, 0.12]} rotation-y={-2.6} />
      <group position={[1.42, 0, -0.35]}><F.RoundTable r={0.34} h={0.6}><Candle position={[-0.1, 0, 0.08]} /><Candle position={[0.05, 0, 0.14]} /><Turned m={mat('#8CC4F5', { rough: 0.1, opacity: 0.7 })} pts={[[0, 0], [0.05, 0], [0.06, 0.1], [0.04, 0.2]]} position={[0.08, 0, -0.1]} />{[-0.05, 0, 0.06].map((x, i) => <Ball key={i} r={0.045} seg={12} m={mat(['#FFFFFF', '#E58FB4', '#FFFFFF'][i], { rough: 0.9 })} position={[0.08 + x, 0.27 + (i % 2) * 0.04, -0.1]} />)}</F.RoundTable></group>
      <group position={[-1.2, 1.75, back]}><F.Frame k="q1" w={0.44} h={0.36} c={['#DED9F2', '#5B4B9A', '#FFC738']} /></group><group position={[-0.62, 1.66, back]}><F.Frame k="q2" w={0.3} h={0.38} c={['#FBDFC6', '#8C3A5E', '#C42D35']} /></group>
      <Cyl r={0.8} h={0.012} seg={48} m={M.cloth('#F4F7F7', [10, 10])} position={[0.5, 0.008, 0.6]} />
    </Bake>
  );
}
function Staff() {
  return (
    <Bake>
      <group position={[-0.95, 1.62, back]}><Box s={[1.5, 0.95, 0.04]} r={0.015} m={M.walnut()} /><Box s={[1.4, 0.85, 0.045]} r={0.005} m={mat('#D9A866', { rough: 1 })} />{[[-0.5, 0.2, '#FFFFFF'], [-0.18, 0.18, '#FFC738'], [0.16, 0.2, '#D3E3F6'], [0.5, 0.16, '#FFFFFF'], [-0.42, -0.2, '#EFD5E0'], [-0.04, -0.2, '#FFFFFF'], [0.38, -0.2, '#CBE8DB']].map(([x, y, c], i) => <Box key={i} s={[0.24, 0.3, 0.004]} r={0} m={mat(c)} position={[x, y, 0.026]} rotation-z={(i % 3) * 0.05 - 0.05} />)}</group>
      <group position={[0.42, 1.72, back]}><F.Clock /></group><group position={[1.18, 1.62, back + 0.08]}><F.WallBox k="112" /></group>
      {[1.0, 1.36, 1.72].map((x, i) => <group key={x} position={[x, 0, -1.42]}>{null}<Box s={[0.34, 1.1, 0.46]} r={0.012} m={M.plastic(['#46566B', '#5E7086', '#46566B'][i])} position-y={0.56} /><Cyl r={0.014} h={0.05} m={M.chrome()} rotation-x={H} position={[0.1, 0.6, 0.24]} /></group>)}
      <group position={[-0.25, 0, 0.0]}><F.RoundTable r={0.62}><Box s={[0.3, 0.012, 0.2]} m={M.dark()} position={[0.12, 0.008, 0.12]} rotation-y={0.4} /><Box s={[0.3, 0.2, 0.012]} m={M.dark()} position={[0.07, 0.1, 0.02]} rotation={[-0.25, 0.4, 0]} />{[[-0.28, 0.18], [-0.1, -0.3], [0.4, -0.1]].map(([x, z], i) => <Turned key={i} m={mat(['#FFC738', '#F4F6F4', '#C42D35'][i], { side: true })} pts={[[0, 0], [0.034, 0], [0.042, 0.09], [0.036, 0.09], [0.03, 0.01]]} position={[x, 0, z]} />)}</F.RoundTable></group>
      <group position={[-1.18, 0, 0.12]} rotation-y={H - 0.1}><F.Chair c="#D7DEE6" /><Figure pose={poses.talk} skin="#8E5A3C" hair="#1E1613" style="bun" tunic="#46566B" mood={1} /></group>
      <group position={[0.72, 0, 0.1]} rotation-y={-H + 0.15}><F.Chair c="#D7DEE6" /><Figure pose={pose({ ...poses.sit, ra: [-0.8, 0, 0.1], re: [-1.3, 0, 0] })} skin="#E3B08C" hair="#6B3E26" style="short" tunic="#C42D35" mood={1} /></group>
      <Figure pose={pose({ ...poses.hold })} skin="#D9A27C" hair="#8B8F96" style="bob" tunic="#1F7F62" glasses position={[-0.32, 0, -0.98]} rotation-y={0.1} />
      <group position={[1.55, 0, 0.5]}><F.Plant s={1.05} pot="#46566B" /></group>
    </Bake>
  );
}
function Studio() {
  const tile = (k, c, draw) => <Sign k={k} bg={c} draw={draw} s={[0.3, 0.3]} />;
  const face = (up) => (x) => { x.fillStyle = '#FFC738'; x.beginPath(); x.arc(128, 128, 88, 0, 7); x.fill(); x.fillStyle = '#13213F'; for (const e of [96, 160]) { x.beginPath(); x.arc(e, 108, 11, 0, 7); x.fill(); } x.lineWidth = 11; x.strokeStyle = '#13213F'; x.beginPath(); if (up) x.arc(128, 128, 48, 0.3, PI - 0.3); else x.arc(128, 196, 48, PI + 0.4, -0.4); x.stroke(); };
  return (
    <Bake>
      <group position={[-0.75, 1.62, back]}><Box s={[1.62, 0.92, 0.03]} r={0.012} m={M.white()} />{[['f1', '#FFFFFF', face(true)], ['f2', '#FFFFFF', face(false)], ['wc2', '#0F7387', toiletSign], ['cup', '#FFC738', (x) => { x.fillStyle = '#13213F'; x.fillRect(78, 74, 84, 116); x.lineWidth = 14; x.strokeStyle = '#13213F'; x.beginPath(); x.arc(168, 124, 28, -1.4, 1.4); x.stroke(); }], ['yes', '#1F7F62', (x) => { x.lineWidth = 26; x.strokeStyle = '#FFFFFF'; x.beginPath(); x.moveTo(64, 134); x.lineTo(110, 178); x.lineTo(194, 84); x.stroke(); }], ['no', '#C42D35', (x) => { x.lineWidth = 26; x.strokeStyle = '#FFFFFF'; x.beginPath(); x.moveTo(78, 78); x.lineTo(178, 178); x.moveTo(178, 78); x.lineTo(78, 178); x.stroke(); }], ['bed2', '#5B4B9A', (x) => { x.fillStyle = '#FFFFFF'; x.fillRect(48, 128, 160, 32); x.fillRect(48, 92, 14, 98); x.fillRect(194, 128, 14, 62); x.fillRect(70, 104, 44, 22); }], ['sun', '#8CC4F5', (x) => { x.fillStyle = '#FFC738'; x.beginPath(); x.arc(128, 128, 56, 0, 7); x.fill(); }]].map(([k, c, d], i) => <group key={k} position={[-0.58 + (i % 4) * 0.387, i < 4 ? 0.21 : -0.21, 0.018]}>{tile(k, c, d)}</group>)}</group>
      <group position={[1.12, 1.62, back]}><F.Window w={1.0} h={1.1} /></group>
      <group position={[0.1, 0, 0.05]}><F.RoundTable r={0.58}>{[['#C42D35', -0.2, 0.1], ['#FFC738', -0.05, 0.22], ['#2F69B8', 0.12, 0.12], ['#1F7F62', 0.24, -0.08]].map(([c, x, z], i) => <Box key={i} s={[0.09, 0.09, 0.09]} r={0.012} m={M.plastic(c)} position={[x, 0.046, z]} rotation-y={i * 0.5} />)}<Box s={[0.3, 0.004, 0.22]} r={0} m={M.white()} position={[-0.12, 0.003, -0.18]} rotation-y={0.2} /></F.RoundTable></group>
      <group position={[-0.8, 0, 0.12]} rotation-y={H}><F.Chair c="#F6D6E6" /><Figure pose={pose({ ...poses.sit, ra: [-1.0, 0, -0.1], re: [-0.7, 0, 0] })} skin="#D9A27C" hair="#6B3E26" style="short" tunic="#F2B233" mood={1} /><group position={[0, 1.16, 0]}><Ring r={0.13} t={0.012} arc={PI} m={M.dark()} />{[-1, 1].map((s) => <Cyl key={s} r={0.045} h={0.03} m={M.plastic('#A83F78')} rotation-z={H} position={[s * 0.115, 0, 0]} />)}</group></group>
      <group position={[1.02, 0, 0.12]} rotation-y={-H}><F.Chair c="#F6D6E6" /><Figure pose={poses.talk} skin="#8E5A3C" hair="#1E1613" style="bun" tunic="#A83F78" mood={1} /></group>
      <group position={[-1.62, 0, -1.05]}><Turned m={M.cloth('#2F69B8')} pts={[[0, 0], [0.36, 0], [0.42, 0.16], [0.34, 0.36], [0.16, 0.5], [0, 0.52]]} /><Blob s={[1.1, 1.1]} /></group>
      <group position={[1.65, 0, -1.2]}>{[0, 1, 2].map((i) => <Cyl key={i} r={0.03} h={1.5 - i * 0.25} m={mat(['#8CC4F5', '#E58FB4', '#FFC738'][i], { glow: ['#8CC4F5', '#E58FB4', '#FFC738'][i], glowI: 0.7 })} position={[(i - 1) * 0.12, 0.85 - i * 0.12, 0]} />)}<Cyl r={0.24} h={0.1} m={M.white()} position-y={0.05} /><Blob s={[0.8, 0.8]} /></group>
    </Bake>
  );
}
function Flat12() {
  return (
    <Bake>
      <group position={[-1.12, 0, -1.4]}><F.Counter w={1.55} c="#A6452B"><group position={[-0.4, 0, 0]}><Box s={[0.42, 0.012, 0.34]} m={M.steel()} position-y={0.004} /><F.Tap /></group><group position={[0.3, 0, 0]}><Turned m={M.steel()} pts={[[0, 0], [0.09, 0], [0.1, 0.1], [0.05, 0.16], [0, 0.17]]} /></group></F.Counter></group><Box s={[1.5, 0.5, 0.3]} r={0.015} m={mat('#A6452B', { rough: 0.55 })} position={[-1.12, 2.02, -1.53]} />
      <group position={[0.7, 0, -1.62]}><Box s={[0.94, 2.1, 0.06]} m={M.white()} position-y={1.05} /><Box s={[0.82, 2.0, 0.07]} m={mat('#C99E6E', { rough: 0.5, map: 'wood' })} position-y={1.0} /><Ball r={0.03} seg={12} m={M.chrome()} position={[0.32, 1.0, 0.06]} /></group>
      <group position={[1.6, 0, -1.35]}><Box s={[0.55, 0.8, 0.36]} m={M.oak()} position-y={0.42} /><Blob s={[0.8, 0.6]} /><group position-y={0.82}><F.TableLamp /></group></group>
      <group position={[-0.5, 0, 0.2]} rotation-y={0.75}><F.Armchair c="#A6452B" /><Figure pose={pose({ ...poses.talk, at: [0, 0.6, 0.02] })} skin="#E3B08C" hair="#E1E4E6" style="bun" tunic="#8FA9C4" glasses mood={1} /></group>
      <Figure pose={pose({ ...poses.wave, ra: [-0.2, 0, -2.3] })} skin="#C98F68" hair="#3B2A20" style="bob" tunic="#A6452B" position={[0.72, 0, -0.95]} rotation-y={-0.5} mood={1} />
      <group position={[1.02, 0.32, -0.62]}><Box s={[0.34, 0.24, 0.16]} r={0.04} m={M.dark()} position-y={-0.2} /><Tube m={M.dark()} r={0.012} pts={[[-0.08, -0.08, 0], [-0.07, 0.0, 0], [0.07, 0.0, 0], [0.08, -0.08, 0]]} /></group>
      <group position={[0.35, 0, 0.55]}><F.RoundTable r={0.3} h={0.5}><Turned m={mat('#FFC738', { side: true })} pts={[[0, 0], [0.034, 0], [0.042, 0.09], [0.036, 0.09], [0.03, 0.01]]} /><Box s={[0.2, 0.02, 0.15]} m={mat('#1F7F62')} position={[0.05, 0.01, -0.14]} rotation-y={0.3} /></F.RoundTable></group>
      <group position={[-0.02, 1.75, back]}><F.Frame k="h12" w={0.3} h={0.36} /></group><group position={[1.72, 0, 0.55]} rotation-y={-0.4}><Walker c="#2F69B8" /></group>
    </Bake>
  );
}
function Observation({ live }) {
  const screen = useMonitorMaterial();
  return (
    <>
      <Bake>
        <group position={[-1.25, 0, -1.4]}><F.Counter w={1.35} c="#1B6A9C"><Box s={[0.3, 0.22, 0.02]} m={M.dark()} position={[-0.3, 0.13, 0]} /><group position={[0.25, 0, 0]}><F.MealTray /></group></F.Counter></group>
        <group position={[-1.2, 1.72, back]}><Sign k="fast" bg="#FFFFFF" s={[1.2, 0.62]} draw={words(['Face, arm, speech', '112'], '#104666', 28)} /></group>
        <group position={[0.35, 1.62, back]}><Sign k="body" bg="#CFE5F3" s={[0.56, 0.92]} draw={(x, w, h) => { x.fillStyle = '#1B6A9C'; x.beginPath(); x.arc(w / 2, h * 0.16, 30, 0, 7); x.fill(); x.fillRect(w / 2 - 36, h * 0.26, 72, h * 0.3); x.fillRect(w / 2 - 34, h * 0.55, 28, h * 0.36); x.fillRect(w / 2 + 6, h * 0.55, 28, h * 0.36); x.fillRect(w / 2 - 66, h * 0.27, 22, h * 0.28); x.fillRect(w / 2 + 44, h * 0.27, 22, h * 0.28); x.fillStyle = '#C42D35'; x.beginPath(); x.arc(w / 2 + 12, h * 0.35, 13, 0, 7); x.fill(); }} /></group>
        <group position={[-0.35, 0, 0.0]} rotation-y={0.3}><F.Armchair c="#1B6A9C" /><Figure pose={pose({ ...poses.sit, at: [0, 0.6, 0.02], la: [-0.7, 0, 0.35], le: [-0.3, 0, 0] })} skin="#D9A27C" hair="#D9DDE0" style="short" tunic="#CFE5F3" /><Cyl r={0.062} h={0.12} m={mat('#1B6A9C')} position={[0.3, 1.0, 0.13]} rotation={[-0.7, 0, 0.3]} /></group>
        <Figure pose={pose({ ...poses.help, torso: [0.22, 0, 0] })} skin="#8E5A3C" hair="#1E1613" style="bob" tunic="#1B6A9C" position={[0.38, 0, 0.42]} rotation-y={-1.9} />
        <group position={[1.45, 0, -0.2]}><Box s={[0.46, 0.06, 0.46]} r={0.02} m={M.white()} position-y={0.05} /><Cyl r={0.02} h={1.1} m={M.chrome()} position={[0, 0.6, -0.2]} /><Box s={[0.26, 0.16, 0.04]} r={0.015} m={M.dark()} position={[0, 1.18, -0.18]} rotation-x={-0.3} /><Blob s={[0.7, 0.7]} /></group>
        <group position={[1.6, 0, -1.3]}><F.Plant s={1.0} pot="#1B6A9C" /></group>
      </Bake>
      <group position={[0.95, 0, -0.95]} rotation-y={-0.25}><F.VitalsMonitor material={screen} /></group>
    </>
  );
}
export const annexRooms = { m6: Bathroom, m7: Garden, m8: Mobility, m9: Quiet, m10: Staff, m11: Studio, m12: Flat12, m13: Observation };
