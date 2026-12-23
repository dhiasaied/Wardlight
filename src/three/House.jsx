import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { M, labelMat, mat } from './materials.js';
import { Bake, Ball, Blob, Box, Cyl, Flat, Ring, Tube, Turned } from './kit.jsx';
import { Figure, pose, poses } from './Figure.jsx';
import * as F from './furniture.jsx';
import { useMonitorMaterial } from './Monitor.jsx';
import { annexLooks, annexRooms } from './Annex.jsx';

const PI = Math.PI; const H = PI / 2;
const W = 4; const HT = 2.6; const DP = 3.4; const T = 0.16;
export const ROOMS = {
  m1: { x: -(W + T), y: HT + T }, m3: { x: 0, y: HT + T }, m4: { x: W + T, y: HT + T },
  m2: { x: -(W + T), y: 0 }, hall: { x: 0, y: 0 }, m5: { x: W + T, y: 0 },
  // The annex is a second building, drawn on its own: four rooms on each floor.
  ...Object.fromEntries(['m9', 'm10', 'm11', 'm13', 'm6', 'm7', 'm8', 'm12'].map((id, i) => [id, { x: ((i % 4) - 1.5) * (W + T), y: i < 4 ? HT + T : 0 }])),
};
const WINGS = { main: ['m1', 'm3', 'm4', 'm2', 'hall', 'm5'], annex: Object.keys(annexRooms) };
const looks = {
  ...annexLooks,
  m1: { wall: '#BCD2EC', floor: ['planks', '#FFFFFF', [2, 1.7]] },
  m2: { wall: '#C9E4D6', floor: ['checker', '#FFFFFF', [4, 3.4]] },
  m3: { wall: '#E9CBD8', floor: ['speckle', '#E6E3E8', [2, 2]] },
  m4: { wall: '#F6CFA9', floor: ['planks', '#F0D2AF', [2, 1.7]] },
  m5: { wall: '#F2C2BF', floor: ['speckle', '#E3E8EA', [2, 2]] },
  hall: { wall: '#F4E3B0', floor: ['tiles', '#EFE9DA', [3, 2.6]] },
};
export const inBed = (back) => pose({ ...poses.supine, torso: [(back * PI) / 180, 0, 0], head: [Math.min(0.15, back / 300), 0, 0], la: [0, 0, 0.14], ra: [0, 0, -0.14], le: [-0.4, 0, 0], re: [-0.4, 0, 0] });

function Shell({ id }) {
  const { wall, floor: [map, c, rep] } = looks[id]; const m = mat(wall, { rough: 0.9 });
  return (
    <group>
      <Flat s={[W, DP]} m={mat(c, { map, rep, rough: map === 'planks' ? 0.5 : 0.6 })} rotation-x={-H} position-y={0.002} />
      <Flat s={[W, HT]} m={m} position={[0, HT / 2, -DP / 2 + 0.002]} />
      <Flat s={[DP, HT]} m={m} rotation-y={H} position={[-W / 2 + 0.002, HT / 2, 0]} /><Flat s={[DP, HT]} m={m} rotation-y={-H} position={[W / 2 - 0.002, HT / 2, 0]} />
      <Flat s={[W, DP]} m={mat('#F7F8F5', { rough: 0.95 })} rotation-x={H} position-y={HT - 0.002} />
      <Box s={[W, 0.1, 0.02]} r={0} m={M.white()} position={[0, 0.05, -DP / 2 + 0.012]} />
      {[-1, 1].map((s) => <Box key={s} s={[0.02, 0.1, DP]} r={0} m={M.white()} position={[s * (W / 2 - 0.012), 0.05, 0]} />)}
    </group>
  );
}

function Bedroom({ live }) {
  const back = live.bed;
  const [p, setP] = useState(() => inBed(back.current.back)); const seen = useRef(back.current.back);
  useFrame(() => { if (seen.current !== back.current.back) { seen.current = back.current.back; setP(inBed(back.current.back)); } });
  return (
    <>
      <Bake>
        <group position={[-1.68, 0, 0.08]}><F.Nightstand><F.TableLamp /></F.Nightstand></group>
        <group position={[0.45, 1.62, -1.68]}><F.Window w={1.15} h={1.1} /><group position={[-0.75, -0.05, 0.08]}><F.Curtain c="#2F69B8" h={1.55} /></group><group position={[0.75, -0.05, 0.08]}><F.Curtain c="#2F69B8" h={1.55} /></group></group>
        <group position={[-1.35, 1.72, -1.68]}><F.Frame k="b1" w={0.42} h={0.34} /></group><group position={[-0.86, 1.62, -1.68]}><F.Frame k="b2" w={0.3} h={0.38} c={['#FBDFC6', '#8C3A5E', '#C42D35']} /></group>
        <group position={[1.52, 0, -1.4]}><F.Wardrobe w={0.86} h={1.95} /></group>
        <group position={[1.4, 0, 0.35]} rotation-y={-0.95}><F.Armchair c="#F2B233" /></group>
        <Cyl r={0.75} h={0.012} seg={48} m={M.cloth('#F4F7F7', [10, 10])} position={[0.3, 0.008, 0.75]} /><Ring r={0.7} t={0.012} m={mat('#2F69B8')} rotation-x={H} position={[0.3, 0.014, 0.75]} />
        <Figure pose={poses.hold} skin="#8E5A3C" hair="#1E1613" style="bun" tunic="#2F69B8" position={[0.72, 0, 0.02]} rotation-y={-2.0} />
        <Box s={[0.24, 0.32, 0.015]} r={0.005} m={M.white()} position={[0.42, 1.12, -0.12]} rotation={[-0.5, -2.0, 0]} />
      </Bake>
      <group position={[-0.5, 0, -1.0]}>
        <F.Bed live={back}><group rotation-y={H} position={[-0.1, 0, 0]}><Figure pose={p} animated breathe barefoot skin="#E3B08C" hair="#E1E4E6" style="bob" tunic="#D3E3F6" /></group></F.Bed>
      </group>
    </>
  );
}
function Kitchen() {
  return (
    <Bake>
      <Flat s={[W, 0.7]} m={mat('#FFFFFF', { map: 'tiles', rep: [8, 1.4], rough: 0.25 })} position={[0, 1.25, -1.694]} />
      <group position={[-0.62, 0, -1.4]}><F.Counter w={2.4}><group position={[-0.5, 0, 0]}><Box s={[0.5, 0.012, 0.36]} m={M.steel()} position-y={0.004} /><F.Tap /></group>
        <group position={[0.4, 0.02, 0]}><Cyl r={0.13} h={0.17} m={M.steel()} position-y={0.085} /><Cyl r={0.135} h={0.015} m={M.steel()} position-y={0.178} /><Ball r={0.018} m={M.dark()} position-y={0.2} /></group>
        {[0, 1, 2].map((i) => <Turned key={i} m={M.plastic(['#FFC738', '#F4F6F4', '#C42D35'][i])} pts={[[0, 0], [0.045, 0], [0.05, 0.1 + i * 0.02], [0.04, 0.13 + i * 0.02], [0, 0.13 + i * 0.02]]} position={[0.82 + i * 0.13, 0, -0.1]} />)}</F.Counter></group>
      {[-1.25, -0.05].map((x) => <Box key={x} s={[1.1, 0.62, 0.34]} r={0.015} m={mat('#1F7F62', { rough: 0.55 })} position={[x, 2.02, -1.52]} />)}
      <group position={[1.4, 0, -1.34]}><F.Fridge /></group>
      <group position={[0.35, 0, 0.12]}><F.RoundTable r={0.6}><group position={[-0.24, 0, 0.05]} rotation-y={-H}><F.MealTray /></group><Cyl r={0.05} h={0.13} m={mat('#BFDDEB', { rough: 0.1, opacity: 0.7 })} position={[0.22, 0.065, -0.18]} /><Turned m={mat('#FFFFFF')} pts={[[0, 0], [0.04, 0], [0.055, 0.08], [0.03, 0.16]]} position={[0.1, 0, 0.3]} /></F.RoundTable></group>
      <group position={[-0.62, 0, 0.18]} rotation-y={H}><F.Chair c="#CBE8DB" /><Figure pose={pose({ ...poses.sit, ra: [-0.8, 0, 0.1], re: [-1.3, 0, 0] })} skin="#D9A27C" hair="#C9CDD1" style="short" tunic="#8FA9C4" glasses /></group>
      <group position={[1.25, 0, 0.35]} rotation-y={-H - 0.25}><F.Chair c="#CBE8DB" /><Figure pose={poses.talk} skin="#C98F68" hair="#3B2A20" style="bob" tunic="#1F7F62" /></group>
    </Bake>
  );
}
function Clinic() {
  const screen = useMonitorMaterial();
  return (
    <>
      <Bake>
        <group position={[-1.02, 0, -1.4]}><F.Counter w={1.8} c="#8C3A5E"><group position={[-0.5, 0, 0]}><F.Autoclave s={0.85} /></group><group position={[0.38, 0.03, 0.02]}><F.Basin w={0.52} /></group></F.Counter></group>
        <Box s={[1.7, 0.03, 0.26]} m={M.oak()} position={[-1.02, 1.72, -1.56]} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Cyl key={i} r={0.05} h={0.16 + (i % 3) * 0.03} m={i % 2 ? mat('#8CC4F5', { rough: 0.15, opacity: 0.8 }) : M.plastic(['#F4F6F4', '#FFC738', '#1F7F62'][i % 3])} position={[-1.72 + i * 0.26, 1.83, -1.56]} />)}
        <group position={[0.92, 0, -1.05]}><F.ExamCouch /></group>
        <group position={[0.9, 1.7, -1.68]}><Box s={[0.6, 0.8, 0.02]} m={M.white()} /><Flat s={[0.54, 0.74]} position-z={0.012} m={labelMat('eyes', 270, 370, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 270, 370); x.fillStyle = '#13213F'; x.textAlign = 'center'; ['C', 'A R', 'E H O', 'M E L I'].forEach((t, i) => { x.font = `700 ${110 - i * 24}px sans-serif`; x.fillText(t, 135, 100 + i * 78 - i * i * 3); }); })} /></group>
        <group position={[-1.3, 0, 0.42]} rotation-y={0.5}><F.Trolley><Cyl r={0.05} h={0.14} m={M.plastic('#F2B233')} position={[-0.18, 0.07, 0]} /><Box s={[0.2, 0.03, 0.14]} m={M.white()} position={[0.12, 0.015, 0]} /></F.Trolley></group>
        <Figure pose={poses.hold} skin="#E3B08C" hair="#6B3E26" style="short" tunic="#8C3A5E" position={[-0.45, 0, 0.1]} rotation-y={0.45} />
        <Box s={[0.24, 0.32, 0.015]} r={0.005} m={M.oak()} position={[-0.33, 1.12, 0.36]} rotation={[-0.6, 0.45, 0]} />
        <group position={[1.78, 0, -0.1]}><F.Plant s={0.9} pot="#8C3A5E" /></group>
      </Bake>
      <group position={[0.28, 0, 0.1 - 0.42]} rotation-y={0.15}><F.VitalsMonitor material={screen} /></group>
    </>
  );
}
function Lounge({ live }) {
  return (
    <>
      <Bake>
        <group position={[-1.32, 0, -1.5]}><F.Bookshelf w={1.15} rows={5} /></group>
        <group position={[0.18, 1.62, -1.68]}><F.Window w={1} h={1.1} /><group position={[-0.66, -0.05, 0.08]}><F.Curtain c="#B9500F" h={1.55} /></group><group position={[0.66, -0.05, 0.08]}><F.Curtain c="#B9500F" h={1.55} /></group></group>
        <Cyl r={1.15} h={0.012} seg={56} m={M.cloth('#8C3A5E', [12, 12])} position={[-0.05, 0.008, 0.2]} /><Ring r={1.02} t={0.014} m={mat('#FFC738')} rotation-x={H} position={[-0.05, 0.016, 0.2]} />
        <group position={[-0.05, 0, 0.3]}><F.RoundTable r={0.42} h={0.6}>{[-0.12, 0.02, 0.15].map((x, i) => <Box key={x} s={[0.09, 0.004, 0.13]} r={0} m={mat(i % 2 ? '#C42D35' : '#F9FAF8')} position={[x, 0.003, (i - 1) * 0.08]} rotation-y={i * 0.5} />)}<Turned m={M.white()} pts={[[0, 0], [0.03, 0], [0.04, 0.07], [0.036, 0.07], [0.028, 0.01]]} position={[-0.25, 0, 0.12]} /></F.RoundTable></group>
        <group position={[-1.05, 0, 0.18]} rotation-y={1.25}><F.Armchair c="#1F7F62" /><Figure pose={pose({ ...poses.talk, at: [0, 0.6, 0.02] })} skin="#E3B08C" hair="#E1E4E6" style="bun" glasses tunic="#8C3A5E" legs="#46566B" mood={1} /></group>
        <group position={[0.98, 0, 0.1]} rotation-y={-1.25}><F.Armchair c="#2F69B8" /><Figure pose={pose({ ...poses.sit, at: [0, 0.6, 0.02], torso: [0.05, 0, 0] })} skin="#8E5A3C" hair="#C9CDD1" style="short" tunic="#F2B233" mood={1} /></group>
        <group position={[1.5, 0, -1.4]}><Box s={[0.8, 0.55, 0.42]} r={0.02} m={M.oak()} position-y={0.31} /><Blob s={[1.1, 0.8]} /></group>
        <group position={[1.62, 1.75, -1.68]}><F.Frame k="l1" w={0.5} h={0.4} c={['#EFD5E0', '#B9500F', '#FFC738']} /></group>
        <group position={[-1.72, 0, 1.15]}><F.Plant s={1.05} /></group>
      </Bake>
      <group position={[1.5, 0.59, -1.4]}><F.RecordPlayer spin={live.spin} /></group>
    </>
  );
}
function FirstAid({ live }) {
  const arms = useRef();
  useFrame(({ clock }) => { if (arms.current) arms.current.position.y = live.pulse.current ? -0.028 * (0.5 - 0.5 * Math.cos(clock.elapsedTime * Math.PI * 2 * (110 / 60))) : 0; });
  return (
    <>
      <Bake>
        <group position={[0.1, 0, 0.1]}><F.Mat s={[2.2, 0.95]} /><group position={[0.05, 0.06, 0.05]} rotation-y={H}><Figure pose={pose({ ...poses.supine, at: [0, 0.11, 0] })} skin="#D9A27C" hair="#46566B" tunic="#F4F6F4" legs="#46566B" /></group></group>
        <group position={[-0.95, 1.5, -1.6]}><F.WallBox /></group>
        <group position={[0.05, 1.65, -1.69]}><Flat s={[0.86, 0.62]} m={labelMat('112', 430, 310, (x) => { x.fillStyle = '#C42D35'; x.fillRect(0, 0, 430, 310); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 170px "Familjen Grotesk Variable", sans-serif'; x.fillText('112', 215, 190); x.font = '400 38px "Atkinson Hyperlegible Next Variable", sans-serif'; x.fillText('Protect, alert, assist', 215, 256); })} /></group>
        <group position={[1.35, 0, -1.05]} rotation-y={-0.6}><F.Wheelchair c="#C42D35" /></group>
        <group position={[-1.55, 0, -1.38]}><Box s={[0.7, 0.8, 0.45]} r={0.02} m={M.white()} position-y={0.42} /><group position-y={0.82}><F.FirstAidKit /></group><Blob s={[1, 0.8]} /></group>
      </Bake>
      <group position={[-0.62, 0.06, 0.82]}><F.AED open={live.aed} /></group>
      <group ref={arms}><Figure pose={poses.kneelPush} position={[-0.2, 0.05, -0.36]} skin="#C98F68" hair="#3B2A20" style="short" tunic="#C42D35" /></group>
    </>
  );
}
function Hall({ live }) {
  const door = useRef();
  useFrame((_, dt) => { door.current.position.x = THREE.MathUtils.damp(door.current.position.x, live.door.current ? 1.55 : 0.98, 3, Math.min(dt, 0.05)); });
  const g = mat('#BFDDEB', { rough: 0.08, opacity: 0.45 });
  return (
    <>
      <Bake>
        <Box s={[1.36, 2.15, 0.06]} m={M.dark()} position={[0.7, 1.08, -1.68]} /><Box s={[1.2, 2.05, 0.07]} m={mat('#C9D8E2')} position={[0.7, 1.03, -1.675]} /><group position={[0.42, 1.03, -1.62]}><Box s={[0.6, 2.05, 0.03]} m={g} /></group>
        <group position={[-1.05, 0, -0.75]} rotation-y={0.2}><Box s={[1.35, 1.0, 0.42]} r={0.03} m={M.oak()} position-y={0.5} /><Box s={[1.45, 0.05, 0.55]} r={0.02} m={M.white()} position-y={1.03} /><Blob s={[1.8, 1]} /><group position={[0.45, 1.055, 0]}><F.TableLamp /></group><Box s={[0.3, 0.22, 0.02]} m={M.dark()} position={[-0.2, 1.2, 0]} rotation-x={-0.15} /></group>
        <Figure pose={poses.wave} skin="#C98F68" hair="#1E1613" style="bob" tunic="#F2B233" position={[-1.0, 0, -1.25]} rotation-y={0.2} mood={1} />
        <group position={[-0.75, 2.0, -1.68]}><F.Clock /></group>
        <group position={[1.62, 0, 0.35]}><F.Plant s={1.1} pot="#2F69B8" /></group>
        <Flat s={[1.3, 0.8]} m={M.cloth('#46566B', [14, 8])} rotation-x={-H} position={[0.35, 0.008, 1.05]} />
      </Bake>
      <group ref={door} position={[0.98, 1.03, -1.62]}><Box s={[0.6, 2.05, 0.03]} m={g} /><Cyl r={0.012} h={0.4} m={M.chrome()} position={[-0.24, 0, 0.04]} /></group>
    </>
  );
}

function Outside({ annex }) {
  const cols = annex ? 4 : 3;
  const slope = Math.atan2(1.45, 2.25); const len = Math.hypot(1.45, 2.25) + 0.12; const top = 2 * HT + 2 * T; const full = cols * W + (cols + 1) * T;
  const gable = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-DP / 2 - 0.08, 0); s.lineTo(DP / 2, 0); s.lineTo(0, 1.32); const g = new THREE.ExtrudeGeometry(s, { depth: T, bevelEnabled: false }); g.deleteAttribute('uv'); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; }, []);
  const white = mat('#F7F8F5', { rough: 0.85 });
  return (
    <Bake>
      {Array.from({ length: cols + 1 }, (_, i) => i - cols / 2).map((i) => <Box key={i} s={[T, top, DP]} r={0} m={white} position={[i * (W + T), top / 2 - T / 2, 0]} />)}
      {[0, 1, 2].map((i) => <Box key={i} s={[full, T, DP + (i ? 0 : 0.3)]} r={0} m={white} position={[0, i * (HT + T) - T / 2, 0]} />)}
      <Box s={[full, top, 0.1]} r={0} m={white} position={[0, top / 2 - T / 2, -DP / 2 - 0.05]} />
      {!annex && <>
      {[-1, 1].map((s) => <mesh key={s} geometry={gable} material={white} castShadow rotation-y={-H} position={[s * (full / 2 - T / 2) + T / 2, top - T, 0]} />)}
      {[-1, 1].map((s) => <Box key={s} s={[full + 0.5, 0.09, len + 0.3]} r={0.02} m={mat('#46618C', { map: 'slate', rep: [9, 2], rough: 0.7 })} position={[0, top - T + 0.72, s * 1.02]} rotation-x={s * slope} />)}
      <Box s={[full + 0.52, 0.09, 0.16]} m={M.dark()} position={[0, top + 1.32, 0]} />
      <Box s={[full + 0.5, 0.08, 0.1]} m={M.white()} position={[0, top - T - 0.02, 2.22]} />
      <group position={[-3.9, top + 1.1, -0.5]}><Box s={[0.5, 1.1, 0.5]} m={mat('#B9500F', { rough: 0.9 })} /><Box s={[0.6, 0.08, 0.6]} m={M.white()} position-y={0.56} /></group>
      </>}
      {annex && <>
        <Box s={[full + 0.4, 0.14, DP + 0.5]} r={0.02} m={M.white()} position={[0, top + 0.03, 0]} />
        <Box s={[full - 0.2, 0.05, DP]} r={0} m={mat('#6FA083', { rough: 1 })} position={[0, top + 0.12, 0]} />
        {[-6.6, -5.1, 5.1, 6.6].map((x, i) => <group key={x} position={[x, top + 0.14, -0.2]} rotation-x={-0.5}><Box s={[1.3, 0.05, 1.5]} r={0.01} m={mat('#22406F', { rough: 0.25, metal: 0.4 })} position-y={0.4} />{[-0.32, 0, 0.32].map((k) => <Box key={k} s={[0.015, 0.055, 1.48]} r={0} m={M.steel()} position={[k, 0.402, 0]} />)}</group>)}
        {[-3, -1.8, -0.6, 0.6, 1.8, 3].map((x, i) => <Ball key={x} r={0.34 + (i % 2) * 0.1} seg={18} m={mat(i % 2 ? '#326A43' : '#4B8C56', { rough: 0.95 })} position={[x, top + 0.36, 0.5 - (i % 3) * 0.5]} />)}
      </>}
      {/* garden */}
      <Cyl r={40} h={0.1} seg={80} m={mat('#6FA083', { rough: 1 })} position={[0, -0.32, 0]} />
      <Box s={[2.2, 0.06, 7]} r={0} m={mat('#E8E2D2', { rough: 0.95 })} position={[0, -0.26, 5.1]} />
      {!annex && <Box s={[1.5, 0.06, 1.9]} r={0} m={mat('#E8E2D2', { rough: 0.95 })} position={[0, -0.14, 2.6]} rotation-x={0.1} />}
      {!annex && [-1, 1].map((s) => <Tube key={s} m={M.dark()} r={0.02} pts={[[s * 0.8, -0.2, 3.5], [s * 0.8, 0.6, 3.5], [s * 0.8, 0.75, 3.3], [s * 0.8, 0.88, 1.9], [s * 0.8, 0, 1.85]]} />)}
      {[-1, 1].map((s) => <group key={s} position-x={annex ? s * 1.6 : 0}><Box s={[4.4, 0.55, 0.5]} r={0.2} m={mat('#2C6440', { rough: 1 })} position={[s * 4.4, annex ? -0.2 : 0, 2.6]} />{[2.6, 3.6, 4.7, 5.8].map((x, i) => <Ball key={x} r={0.09} seg={12} m={mat(['#FFC738', '#F4F6F4', '#C42D35', '#FFC738'][i], { rough: 0.9 })} position={[s * x, annex ? 0.08 : 0.28, 2.72]} />)}</group>)}
      <group position={[annex ? -10.4 : -8.6, -0.27, -0.6]}><F.Tree s={1.75} /></group><group position={[annex ? -12 : -10.8, -0.27, 1.6]}><F.Tree s={1.2} c="#4B8C56" /></group>
      <group position={[annex ? 10.5 : 8.7, -0.27, -0.4]}><F.Tree s={1.6} c="#4B8C56" /></group><group position={[11.2, -0.27, 0.8]}><F.Tree s={2} /></group><group position={[-13.5, -0.27, -3]}><F.Tree s={2.3} /></group><group position={[14.5, -0.27, -4]}><F.Tree s={2.4} c="#4B8C56" /></group>
      {[-1, 1].map((s) => <group key={s} position={[s * (annex ? 9.4 : 2.1), -0.27, annex ? 2.4 : 5]}><Cyl r={0.035} h={2.2} m={M.dark()} position-y={1.1} /><Ball r={0.15} m={mat('#FFE9B8', { glow: '#FFC738', glowI: 0.9 })} position-y={2.3} /></group>)}
      <group visible={!annex} position={[annex ? -11.5 : -7.4, -0.27, 3.6]} rotation-y={0.5}><Box s={[1.6, 0.06, 0.45]} m={M.oak()} position-y={0.48} /><Box s={[1.6, 0.34, 0.05]} m={M.oak()} position={[0, 0.82, -0.22]} rotation-x={-0.15} />{[-0.65, 0.65].map((x) => <Box key={x} s={[0.06, 0.48, 0.42]} m={M.dark()} position={[x, 0.24, 0]} />)}<Blob s={[2.2, 1]} /></group>
    </Bake>
  );
}

function Pendant({ m }) {
  return (<group position={[0, HT, 0.25]}><Cyl castShadow={false} r={0.006} h={0.4} m={M.dark()} position-y={-0.2} /><Turned castShadow={false} m={m} pts={[[0.05, -0.38], [0.12, -0.42], [0.24, -0.6], [0.235, -0.6]]} /><Ball castShadow={false} r={0.07} m={m} position-y={-0.55} /></group>);
}

/** What the scene reads every frame. Pages change it, the house follows. */
export const createHouse = (lit = {}) => ({
  lit: { ...Object.fromEntries(Object.keys(ROOMS).map((id) => [id, 0])), hall: 1, lantern: 0, ...lit }, day: 0, focus: null,
  bed: { current: { back: 25, height: 0.44 } }, spin: { current: true }, pulse: { current: true }, aed: { current: false }, door: { current: false },
});
const NIGHT = new THREE.Color('#1B2F57'); const DAY = new THREE.Color('#BFDDEB');

export default function House({ live, wing = 'main', onRoom, onHover }) {
  const ids = WINGS[wing]; const annex = wing === 'annex';
  const { scene, gl } = useThree();
  const lights = useRef({}); const sun = useRef(); const hemi = useRef(); const spot = useRef(); const beam = useRef(); const bg = useMemo(() => NIGHT.clone(), []);
  const glow = useMemo(() => Object.fromEntries([...ids, 'lantern'].map((id) => [id, new THREE.MeshStandardMaterial({ color: '#FFF1CF', emissive: '#FFC04A', emissiveIntensity: 0, side: THREE.DoubleSide, roughness: 0.5 })])), []);
  const s = useRef({ day: live.day, focus: null, frames: 0 });
  useEffect(() => {
    scene.background = bg; scene.fog = new THREE.Fog(bg, 24, 44);
    gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true;
    return () => { gl.shadowMap.autoUpdate = true; Object.values(glow).forEach((m) => m.dispose()); };
  }, []);
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); const k = s.current;
    k.day = THREE.MathUtils.damp(k.day, live.day, 4, d);
    bg.lerpColors(NIGHT, DAY, k.day); scene.fog.color.copy(bg); F.pane.color.copy(bg);
    scene.environmentIntensity = 0.1 + k.day * 0.5;
    sun.current.intensity = 0.45 + k.day * 2.4; hemi.current.intensity = 0.46 + k.day * 0.75;
    sun.current.color.set(k.day > 0.5 ? '#FFF3DC' : '#A9C0EE');
    for (const id of ids) {
      const now = lights.current[id].userData; now.v = THREE.MathUtils.damp(now.v ?? live.lit[id], live.lit[id], 5, d);
      lights.current[id].intensity = now.v * (7 - k.day * 3); glow[id].emissiveIntensity = now.v * 1.5;
    }
    glow.lantern.emissiveIntensity = THREE.MathUtils.damp(glow.lantern.emissiveIntensity, live.lit.lantern * 2.2, 4, d);
    beam.current.intensity = glow.lantern.emissiveIntensity * 5;
    // One shadow-casting lamp follows the room in view.
    const want = k.focus === live.focus && live.focus ? 16 * live.lit[live.focus] : 0;
    spot.current.intensity = THREE.MathUtils.damp(spot.current.intensity, want, 7, d);
    if (k.focus !== live.focus && spot.current.intensity < 0.4) {
      k.focus = live.focus; const r = ROOMS[k.focus];
      if (r) { spot.current.position.set(r.x + 0.5, r.y + HT - 0.12, 1.0); spot.current.target.position.set(r.x - 0.05, r.y, -0.45); spot.current.target.updateMatrixWorld(); k.frames = 0; }
    }
    if (k.frames < 4) { k.frames += 1; gl.shadowMap.needsUpdate = true; }
  });
  return (
    <group>
      <hemisphereLight ref={hemi} args={['#C9DCF5', '#5A6A62', 0.5]} />
      <directionalLight ref={sun} position={[7, 13, 12]} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.03} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={10} shadow-camera-bottom={-8} shadow-camera-far={36} />
      <spotLight ref={spot} castShadow intensity={0} angle={1.12} penumbra={0.6} distance={6} decay={1.1} color="#FFE2B0" shadow-mapSize={[1024, 1024]} shadow-bias={-0.0008} shadow-normalBias={0.02} />
      <Outside annex={wing === 'annex'} />
      {ids.map((id) => {
        const r = ROOMS[id]; const Room = annexRooms[id];
        return (
          <group key={id} position={[r.x, r.y, 0]}>
            <Bake><Shell id={id} /></Bake>
            <Pendant m={glow[id]} />
            <pointLight ref={(o) => { lights.current[id] = o; }} position={[0, HT - 0.72, 0.35]} color="#FFD795" distance={3.7} decay={1.1} intensity={0} />
            {Room && <Room live={live} />}{id === 'm1' && <Bedroom live={live} />}{id === 'm2' && <Kitchen />}{id === 'm3' && <Clinic />}{id === 'm4' && <Lounge live={live} />}{id === 'm5' && <FirstAid live={live} />}{id === 'hall' && <Hall live={live} />}
            {onRoom && <mesh position={[0, HT / 2, 0.6]} visible={false} onClick={(e) => { e.stopPropagation(); if (e.delta < 6) onRoom(id); }} onPointerOver={(e) => { e.stopPropagation(); onHover?.(id); }} onPointerOut={() => onHover?.(null)}><boxGeometry args={[W, HT, DP - 1.1]} /></mesh>}
          </group>
        );
      })}
      <group position={[0, 2 * HT + 2 * T + (annex ? 0.3 : 1.42), annex ? -0.4 : 0]} scale={annex ? 0.7 : 1} visible={!annex}>
        <Box s={[1.3, 0.3, 1.3]} m={M.white()} position-y={-0.1} /><mesh material={glow.lantern} position-y={0.42}><cylinderGeometry args={[0.46, 0.46, 0.74, 8]} /></mesh>
        {Array.from({ length: 8 }, (_, i) => <Cyl key={i} r={0.03} h={0.76} m={M.white()} position={[Math.sin((i * PI) / 4 + PI / 8) * 0.48, 0.42, Math.cos((i * PI) / 4 + PI / 8) * 0.48]} />)}
        <Cyl r={0.7} r2={0.04} h={0.5} seg={8} m={mat('#46618C', { rough: 0.7 })} position-y={1.05} rotation-y={PI / 8} /><Ball r={0.07} m={mat('#FFC738', { rough: 0.3 })} position-y={1.34} />
        <pointLight ref={beam} position={[0, 0.7, 1.4]} color="#FFC04A" distance={9} decay={1.2} intensity={0} />
      </group>
    </group>
  );
}
