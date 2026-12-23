import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { M, labelMat, mat } from './materials.js';
import { Ball, Blob, Box, Cyl, Flat, Pill, Ring, Tube, Turned } from './kit.jsx';

const PI = Math.PI; const H = PI / 2; const D = PI / 180;
const four = (x, z) => [[x, z], [-x, z], [x, -z], [-x, -z]];

/* The adjustable bed. Head towards -x. `live` is a ref {back, height} in degrees and metres. */
export function Bed({ live, back = 20, height = 0.44, rails = true, sheet = '#F4F7F7', blanket = '#2F69B8', children }) {
  const lift = useRef(); const rest = useRef(); const under = useRef();
  useFrame((_, dt) => {
    if (!live) return;
    const d = Math.min(dt, 0.05);
    lift.current.position.y = THREE.MathUtils.damp(lift.current.position.y, live.current.height, 5, d);
    rest.current.rotation.z = THREE.MathUtils.damp(rest.current.rotation.z, -live.current.back * D, 5, d);
    under.current.scale.y = Math.max(0.3, (lift.current.position.y - 0.12) / 0.3);
  });
  const h = live ? live.current.height : height; const b = live ? live.current.back : back;
  return (
    <group>
      <Blob s={[2.7, 1.6]} />
      {four(0.82, 0.36).map(([x, z]) => <group key={`${x}${z}`} position={[x, 0, z]}><Cyl r={0.06} h={0.03} m={M.rubber()} rotation-x={H} position-y={0.06} /><Box s={[0.05, 0.09, 0.05]} m={M.steel()} position-y={0.12} /></group>)}
      <Box s={[1.8, 0.05, 0.7]} m={M.steel()} position-y={0.17} />
      <group ref={under} position-y={0.17} scale-y={Math.max(0.3, (h - 0.12) / 0.3)}><Box s={[0.12, 0.3, 0.5]} m={M.dark()} position={[-0.4, 0.12, 0]} /><Box s={[0.12, 0.3, 0.5]} m={M.dark()} position={[0.4, 0.12, 0]} /></group>
      <group ref={lift} position-y={h}>
        <Box s={[2.04, 0.06, 0.94]} r={0.025} m={M.white()} />
        <Box s={[0.05, 0.62, 0.98]} r={0.04} m={M.oak()} position={[-1.05, 0.2, 0]} />
        <Box s={[0.05, 0.46, 0.98]} r={0.04} m={M.oak()} position={[1.05, 0.12, 0]} />
        <Box s={[1.14, 0.15, 0.9]} r={0.06} m={M.cloth(sheet)} position={[0.43, 0.11, 0]} />
        <group ref={rest} position={[-0.13, 0.06, 0]} rotation-z={-b * D}>
          <Box s={[0.88, 0.15, 0.9]} r={0.06} m={M.cloth(sheet)} position={[-0.42, 0.05, 0]} />
          <Box s={[0.36, 0.13, 0.62]} r={0.06} m={M.cloth('#FFFFFF')} position={[-0.64, 0.17, 0]} rotation-z={-0.12} />
        </group>
        {blanket && <><Box s={[0.94, 0.22, 0.96]} r={0.1} m={M.cloth(blanket)} position={[0.5, 0.235, 0]} /><Box s={[0.34, 0.36, 0.95]} r={0.14} m={M.cloth(blanket)} position={[0.83, 0.27, 0]} /></>}
        {blanket && <Box s={[0.16, 0.235, 0.968]} r={0.1} m={M.cloth('#FFFFFF')} position={[0.07, 0.235, 0]} />}
        {rails && [-1, 1].map((s) => (
          <group key={s} position={[-0.32, 0.18, s * 0.5]}>
            {[0, 0.13].map((y) => <Cyl key={y} r={0.014} h={0.72} m={M.chrome()} rotation-z={H} position-y={y} />)}
            {[-0.34, 0, 0.34].map((x) => <Cyl key={x} r={0.012} h={0.32} m={M.chrome()} position={[x, 0, 0]} />)}
          </group>
        ))}
        <group position={[0, 0.125, 0]}>{children}</group>
      </group>
    </group>
  );
}
export function OverbedTable({ height = 0.9, children }) {
  return (
    <group>
      <Box s={[0.7, 0.05, 0.07]} m={M.steel()} position={[0, 0.06, 0.25]} /><Box s={[0.07, 0.05, 0.6]} m={M.steel()} position={[-0.3, 0.06, 0]} />
      <Cyl r={0.025} h={height - 0.08} m={M.chrome()} position={[-0.3, height / 2, 0.25]} />
      <Box s={[0.8, 0.035, 0.42]} m={M.oak()} position={[0, height, 0]} />
      <group position-y={height + 0.02}>{children}</group>
    </group>
  );
}
export function Nightstand({ children }) {
  return (<group><Blob s={[0.8, 0.8]} /><Box s={[0.48, 0.52, 0.42]} r={0.03} m={M.oak()} position-y={0.3} />{[0.18, 0.4].map((y) => <group key={y}><Box s={[0.42, 0.19, 0.02]} r={0.01} m={M.white()} position={[0, y, 0.212]} /><Ball r={0.014} m={M.steel()} position={[0, y, 0.232]} /></group>)}<group position-y={0.56}>{children}</group></group>);
}
export function TableLamp({ on = true, color = '#FFC738' }) {
  return (<group><Turned m={M.white()} pts={[[0, 0], [0.08, 0], [0.08, 0.015], [0.03, 0.04], [0.045, 0.1], [0.02, 0.17], [0.012, 0.24]]} /><Turned m={on ? mat('#FFE3A0', { glow: color, glowI: 0.9, side: true }) : mat('#F0E6D2', { side: true })} pts={[[0.13, 0.2], [0.085, 0.38]]} /></group>);
}
export function Wardrobe({ w = 1, h = 2, c = '#DCE6EA' }) {
  return (<group><Blob s={[w * 1.5, 1]} /><Box s={[w, h, 0.5]} r={0.02} m={M.oak()} position-y={h / 2 + 0.04} />{[-1, 1].map((s) => <group key={s}><Box s={[w / 2 - 0.05, h - 0.12, 0.02]} r={0.01} m={mat(c, { rough: 0.6 })} position={[(s * w) / 4, h / 2 + 0.04, 0.255]} /><Cyl r={0.009} h={0.16} m={M.steel()} position={[s * 0.05, h / 2, 0.28]} /></group>)}</group>);
}
export function Armchair({ c = '#1F7F62', seat = 0.44 }) {
  const m = M.cloth(c);
  return (
    <group>
      <Blob s={[1.15, 1.15]} />
      {four(0.28, 0.27).map(([x, z]) => <Cyl key={`${x}${z}`} r={0.016} r2={0.026} h={0.18} m={M.walnut()} position={[x, 0.09, z]} />)}
      <Box s={[0.7, 0.16, 0.66]} r={0.06} m={m} position={[0, 0.25, 0]} /><Box s={[0.54, 0.15, 0.58]} r={0.065} m={m} position={[0, seat - 0.05, 0.04]} />
      <Box s={[0.6, 0.74, 0.17]} r={0.08} m={m} position={[0, 0.72, -0.28]} rotation-x={-0.14} />
      {[-1, 1].map((s) => <Box key={s} s={[0.13, 0.36, 0.62]} r={0.06} m={m} position={[s * 0.33, 0.46, 0]} />)}
    </group>
  );
}
export function Chair({ c = '#E9EEF0' }) {
  return (<group><Blob s={[0.7, 0.7]} />{four(0.19, 0.19).map(([x, z]) => <Cyl key={`${x}${z}`} r={0.014} r2={0.02} h={0.44} m={M.oak()} position={[x, 0.22, z]} />)}<Box s={[0.46, 0.06, 0.44]} r={0.03} m={M.cloth(c)} position-y={0.46} />{[-1, 1].map((s) => <Cyl key={s} r={0.015} h={0.46} m={M.oak()} position={[s * 0.2, 0.68, -0.2]} rotation-x={-0.08} />)}<Box s={[0.46, 0.2, 0.035]} r={0.017} m={M.oak()} position={[0, 0.83, -0.215]} rotation-x={-0.08} /></group>);
}
export function RoundTable({ r = 0.55, h = 0.72, children }) {
  return (<group><Blob s={[r * 2.6, r * 2.6]} /><Turned m={M.oak()} pts={[[0, 0], [r * 0.55, 0], [r * 0.55, 0.025], [0.06, 0.07], [0.045, 0.3], [0.06, h - 0.05], [0.12, h - 0.03]]} /><Cyl r={r} h={0.04} seg={48} m={M.oak()} position-y={h} /><group position-y={h + 0.022}>{children}</group></group>);
}
export function Wheelchair({ c = '#2F69B8', footrests = true }) {
  const s = M.steel();
  return (
    <group>
      <Blob s={[1.1, 1.3]} />
      <Box s={[0.46, 0.05, 0.44]} r={0.024} m={M.cloth(c)} position={[0, 0.48, 0]} />
      <Box s={[0.44, 0.44, 0.035]} r={0.016} m={M.cloth(c)} position={[0, 0.76, -0.23]} rotation-x={-0.1} />
      {[-1, 1].map((k) => (
        <group key={k} position-x={k * 0.25}>
          <Ring r={0.29} t={0.018} m={M.rubber()} rotation-y={H} position={[k * 0.05, 0.31, -0.1]} /><Ring r={0.25} t={0.008} m={M.chrome()} rotation-y={H} position={[k * 0.085, 0.31, -0.1]} />
          <Cyl r={0.03} h={0.06} m={s} rotation-z={H} position={[k * 0.05, 0.31, -0.1]} />
          {[0, 1, 2, 3].map((i) => <Cyl key={i} r={0.004} h={0.56} m={s} rotation-x={(i * PI) / 4} position={[k * 0.05, 0.31, -0.1]} />)}
          <Tube m={s} r={0.013} pts={[[0, 0.98, -0.36], [0, 0.97, -0.27], [0, 0.5, -0.2], [0, 0.3, -0.2]]} /><Tube m={s} r={0.013} pts={[[0, 0.48, -0.2], [0, 0.48, 0.2], [0, 0.44, 0.24], [0, 0.18, 0.36]]} />
          <Pill r={0.018} h={0.07} m={M.rubber()} rotation-x={H} position={[0, 0.98, -0.38]} />
          <Tube m={s} r={0.012} pts={[[0, 0.48, 0.16], [0, 0.7, 0.14], [0, 0.71, -0.2]]} /><Box s={[0.05, 0.03, 0.3]} m={M.rubber()} position={[0, 0.72, -0.03]} />
          <Cyl r={0.07} h={0.03} m={M.rubber()} rotation-z={H} position={[0, 0.07, 0.2]} /><Cyl r={0.01} h={0.3} m={s} position={[0, 0.26, 0.2]} />
          {footrests && <Box s={[0.16, 0.02, 0.15]} m={M.rubber()} position={[k * -0.07, 0.15, 0.42]} />}
        </group>
      ))}
    </group>
  );
}
/* One pane material for the whole house: it follows the sky. */
export const pane = new THREE.MeshStandardMaterial({ color: '#BFDDEB', roughness: 0.25, envMapIntensity: 0.3 });
export function Window({ w = 1.1, h = 1.2 }) {
  return (<group><Box s={[w + 0.14, h + 0.14, 0.05]} r={0.02} m={M.white()} /><Flat s={[w, h]} m={pane} position-z={0.027} /><Box s={[0.035, h, 0.03]} m={M.white()} position-z={0.035} /><Box s={[w, 0.035, 0.03]} m={M.white()} position={[0, h * 0.18, 0.035]} /><Box s={[w + 0.24, 0.04, 0.14]} m={M.white()} position={[0, -h / 2 - 0.08, 0.05]} /></group>);
}
export function Curtain({ w = 0.34, h = 1.6, c = '#D3E3F6' }) {
  return <group>{[0, 1, 2, 3].map((i) => <Cyl key={i} r={w / 7} h={h} seg={14} m={M.cloth(c)} position={[(i - 1.5) * (w / 4.2), 0, (i % 2) * 0.03]} />)}</group>;
}
export function Frame({ w = 0.5, h = 0.4, k = 'a', c = ['#D3E3F6', '#1F7F62', '#FFC738'] }) {
  const m = labelMat(`frame${k}`, 256, 200, (x) => { x.fillStyle = c[0]; x.fillRect(0, 0, 256, 200); x.fillStyle = c[2]; x.beginPath(); x.arc(180, 64, 26, 0, 7); x.fill(); x.fillStyle = c[1]; x.beginPath(); x.moveTo(0, 200); x.lineTo(0, 130); x.quadraticCurveTo(60, 70, 128, 136); x.quadraticCurveTo(190, 100, 256, 150); x.lineTo(256, 200); x.fill(); });
  return <group><Box s={[w, h, 0.03]} r={0.008} m={M.walnut()} /><Flat s={[w - 0.07, h - 0.07]} m={m} position-z={0.017} /></group>;
}
export function Clock() {
  return (<group><Cyl r={0.17} h={0.035} m={M.dark()} rotation-x={H} /><Cyl r={0.15} h={0.04} m={M.white()} rotation-x={H} /><Box s={[0.012, 0.1, 0.006]} m={M.dark()} position={[0, 0.045, 0.024]} /><Box s={[0.012, 0.075, 0.006]} m={M.dark()} position={[0.034, 0.012, 0.024]} rotation-z={-1.2} /></group>);
}
export function Plant({ s = 1, pot = '#B9500F' }) {
  const leaves = [[0, 0.5, 0, 0], [0.12, 0.42, 0.7, 0.6], [-0.13, 0.44, 2.3, 0.6], [0.05, 0.4, 3.6, 0.75], [-0.05, 0.42, 5, 0.7], [0.02, 0.36, 1.5, 0.95], [0, 0.34, 4.3, 1]];
  return (<group scale={s}><Blob s={[0.6, 0.6]} /><Turned m={mat(pot, { rough: 0.8 })} pts={[[0, 0], [0.1, 0], [0.15, 0.24], [0.165, 0.24], [0.165, 0.28], [0.13, 0.28], [0.12, 0.24], [0, 0.24]]} />{leaves.map(([, , ry, t], i) => <group key={i} position-y={0.24} rotation={[0, ry, 0]}><group rotation-z={t}><Cyl r={0.008} h={0.34} m={M.leaf()} position-y={0.17} /><Ball r={0.13} m={i % 2 ? M.leaf() : mat('#2C6440', { rough: 0.8 })} position-y={0.44} scale={[0.62, 1.35, 0.16]} /></group></group>)}</group>);
}
const BOOKS = ['#2F69B8', '#8C3A5E', '#F2EDE2', '#1F7F62', '#FFC738', '#B9500F', '#28344A', '#C42D35'];
export function Bookshelf({ w = 1.1, rows = 4 }) {
  const h = rows * 0.36 + 0.06; let n = 3;
  const rnd = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
  return (
    <group>
      <Blob s={[w * 1.4, 0.8]} /><Box s={[w, h, 0.02]} r={0} m={M.walnut()} position={[0, h / 2, -0.14]} />
      {[-1, 1].map((s) => <Box key={s} s={[0.035, h, 0.3]} r={0.006} m={M.walnut()} position={[(s * w) / 2, h / 2, 0]} />)}
      {Array.from({ length: rows + 1 }, (_, i) => <Box key={i} s={[w, 0.03, 0.3]} r={0.006} m={M.walnut()} position-y={0.03 + i * 0.36} />)}
      {Array.from({ length: rows }, (_, i) => { const out = []; let x = -w / 2 + 0.05; const end = w / 2 - 0.06 - (i % 2) * 0.28; while (x < end) { const t = 0.025 + rnd() * 0.03; const bh = 0.2 + rnd() * 0.09; out.push(<Box key={x} s={[t, bh, 0.2]} r={0.004} m={mat(BOOKS[Math.floor(rnd() * 8)], { rough: 0.8 })} position={[x + t / 2, 0.045 + i * 0.36 + bh / 2, 0.01]} />); x += t + 0.004; } return <group key={i}>{out}</group>; })}
    </group>
  );
}
export function RecordPlayer({ spin }) {
  const disc = useRef();
  useFrame((_, dt) => { if (spin?.current && disc.current) disc.current.rotation.y -= dt * 3.4; });
  return (<group><Box s={[0.5, 0.12, 0.4]} r={0.02} m={M.walnut()} position-y={0.06} /><group ref={disc} position={[-0.05, 0.13, 0]}><Cyl r={0.16} h={0.012} seg={48} m={mat('#171C28', { rough: 0.3 })} /><Cyl r={0.05} h={0.014} m={M.plastic('#C42D35')} /><Box s={[0.05, 0.016, 0.012]} r={0} m={M.white()} position-x={0.03} /></group><Tube m={M.chrome()} r={0.007} pts={[[0.18, 0.13, -0.13], [0.18, 0.18, -0.12], [0.16, 0.17, 0.02], [0.06, 0.145, 0.08]]} /></group>);
}

/* Clinic */
export function VitalsMonitor({ material, stand = true }) {
  return (
    <group>
      {stand && <><Blob s={[0.8, 0.8]} />{[0, 1, 2, 3, 4].map((i) => <group key={i} rotation-y={(i * PI * 2) / 5}><Box s={[0.28, 0.03, 0.04]} m={M.steel()} position={[0.14, 0.08, 0]} /><Ball r={0.035} m={M.rubber()} position={[0.27, 0.035, 0]} /></group>)}<Cyl r={0.018} h={1.1} m={M.chrome()} position-y={0.62} /></>}
      <group position-y={stand ? 1.32 : 0.3}>
        <Box s={[0.62, 0.44, 0.12]} r={0.035} m={M.white()} /><Flat s={[0.54, 0.34]} m={material} position={[0, 0.015, 0.0615]} />
        {[0, 1, 2, 3].map((i) => <Cyl key={i} r={0.011} h={0.01} m={i ? M.steel() : mat('#C42D35')} rotation-x={H} position={[-0.23 + i * 0.05, -0.185, 0.062]} />)}
        <Tube m={M.dark()} r={0.007} pts={[[0.3, -0.1, 0], [0.4, -0.3, 0.05], [0.34, -0.6, 0.12], [0.42, -0.72, 0.1]]} /><Tube m={mat('#2F69B8')} r={0.007} pts={[[-0.3, -0.1, 0], [-0.38, -0.35, 0.05], [-0.33, -0.55, 0.1]]} />
      </group>
    </group>
  );
}
export function ExamCouch({ c = '#8C3A5E' }) {
  return (<group><Blob s={[2.3, 1.1]} />{four(0.75, 0.24).map(([x, z]) => <Cyl key={`${x}${z}`} r={0.022} h={0.6} m={M.chrome()} position={[x, 0.3, z]} />)}<Box s={[1.75, 0.06, 0.62]} m={M.white()} position-y={0.62} /><Box s={[1.2, 0.1, 0.62]} r={0.045} m={mat(c, { rough: 0.5 })} position={[0.28, 0.7, 0]} /><Box s={[0.62, 0.1, 0.62]} r={0.045} m={mat(c, { rough: 0.5 })} position={[-0.58, 0.79, 0]} rotation-z={-0.38} /><Box s={[1.18, 0.006, 0.42]} r={0} m={mat('#FFFFFF')} position={[0.28, 0.754, 0]} /></group>);
}
export function Autoclave({ s = 1 }) {
  return (<group scale={s}><Box s={[0.6, 0.44, 0.52]} r={0.04} m={M.white()} position-y={0.24} /><Cyl r={0.155} h={0.05} seg={40} m={M.steel()} rotation-x={H} position={[-0.09, 0.24, 0.28]} /><Ring r={0.155} t={0.014} m={M.chrome()} position={[-0.09, 0.24, 0.305]} /><Box s={[0.2, 0.035, 0.03]} m={M.dark()} position={[-0.09, 0.24, 0.325]} /><Box s={[0.13, 0.08, 0.01]} r={0.004} m={mat('#13213F', { glow: '#6FD0A8', glowI: 0.35 })} position={[0.19, 0.34, 0.262]} />{[0, 1, 2].map((i) => <Cyl key={i} r={0.014} h={0.014} m={i ? M.steel() : mat('#1F7F62')} rotation-x={H} position={[0.15 + i * 0.045, 0.24, 0.265]} />)}</group>);
}
export function Trolley({ children, c = '#8C3A5E' }) {
  return (<group><Blob s={[1, 0.8]} />{four(0.3, 0.17).map(([x, z]) => <group key={`${x}${z}`} position={[x, 0, z]}><Cyl r={0.012} h={0.84} m={M.chrome()} position-y={0.48} /><Ball r={0.035} m={M.rubber()} position-y={0.035} /></group>)}{[0.86, 0.34].map((y) => <Box key={y} s={[0.68, 0.03, 0.42]} r={0.012} m={M.steel()} position-y={y} />)}<Box s={[0.6, 0.2, 0.36]} r={0.02} m={mat(c, { rough: 0.5 })} position-y={0.72} /><Box s={[0.14, 0.02, 0.02]} m={M.chrome()} position={[0, 0.74, 0.19]} /><group position-y={0.88}>{children}</group></group>);
}
export function Counter({ w = 1.6, c = '#1F7F62', top = '#F4F6F4', children }) {
  const n = Math.round(w / 0.5);
  return (<group><Blob s={[w * 1.2, 1]} /><Box s={[w, 0.8, 0.54]} r={0.015} m={M.white()} position-y={0.46} /><Box s={[w, 0.08, 0.5]} r={0} m={M.dark()} position-y={0.04} />{Array.from({ length: n }, (_, i) => <group key={i} position={[(i - (n - 1) / 2) * (w / n), 0.48, 0.272]}><Box s={[w / n - 0.03, 0.7, 0.02]} r={0.01} m={mat(c, { rough: 0.55 })} /><Box s={[0.14, 0.014, 0.02]} m={M.steel()} position={[0, 0.28, 0.018]} /></group>)}<Box s={[w + 0.04, 0.04, 0.6]} r={0.012} m={mat(top, { rough: 0.35, map: 'speckle' })} position-y={0.88} /><group position-y={0.9}>{children}</group></group>);
}
export function Tap({ s = 1 }) { return (<group scale={s}><Tube m={M.chrome()} r={0.014} pts={[[0, 0, -0.1], [0, 0.22, -0.1], [0, 0.28, -0.04], [0, 0.25, 0.05]]} /><Box s={[0.05, 0.015, 0.02]} m={M.chrome()} position={[0.05, 0.05, -0.1]} /></group>); }
export function Basin({ w = 0.6 }) {
  return (<group><Box s={[w, 0.13, 0.44]} r={0.06} m={mat('#FBFCFC', { rough: 0.18 })} /><Ball r={0.18} m={mat('#DDE5E8', { rough: 0.2 })} position-y={0.062} scale={[1.15, 0.06, 0.75]} /><group position={[0, 0.06, -0.08]}><Tap s={0.75} /></group></group>);
}
export function Fridge() { return (<group><Blob s={[1, 0.9]} /><Box s={[0.66, 1.75, 0.6]} r={0.05} m={mat('#E4EAED', { rough: 0.35, metal: 0.25 })} position-y={0.92} /><Box s={[0.64, 0.012, 0.01]} r={0} m={M.dark()} position={[0, 1.22, 0.3]} />{[1.42, 0.98].map((y) => <Cyl key={y} r={0.012} h={0.26} m={M.chrome()} position={[-0.25, y, 0.33]} />)}</group>); }
export function MealTray() {
  return (<group><Box s={[0.46, 0.022, 0.33]} r={0.01} m={mat('#CBE8DB', { rough: 0.5 })} position-y={0.012} /><Cyl r={0.105} r2={0.12} h={0.016} m={M.white()} position={[-0.05, 0.034, 0.02]} /><Ball r={0.042} m={mat('#F0B64A')} position={[-0.09, 0.05, 0.03]} scale={[1, 0.6, 1]} /><Ball r={0.036} m={mat('#4C8B3F')} position={[-0.02, 0.05, -0.02]} scale={[1.1, 0.6, 1]} /><Box s={[0.07, 0.022, 0.05]} m={mat('#C98563')} position={[-0.02, 0.052, 0.06]} rotation-y={0.4} /><Cyl r={0.032} r2={0.038} h={0.1} m={mat('#BFDDEB', { rough: 0.1, opacity: 0.75 })} position={[0.15, 0.072, -0.08]} /><Cyl r={0.045} r2={0.055} h={0.045} m={mat('#B9500F', { rough: 0.4 })} position={[0.15, 0.046, 0.06]} /><Box s={[0.012, 0.006, 0.17]} r={0} m={M.steel()} position={[-0.195, 0.03, 0.02]} /></group>);
}
export function ShowerChair() { return (<group><Blob s={[0.8, 0.8]} />{four(0.2, 0.18).map(([x, z]) => <group key={`${x}${z}`} position={[x, 0, z]}><Cyl r={0.016} h={0.44} m={M.white()} position-y={0.24} /><Cyl r={0.026} h={0.04} m={M.rubber()} position-y={0.02} /></group>)}<Box s={[0.5, 0.045, 0.42]} r={0.02} m={M.plastic('#8FC7E8')} position-y={0.47} /><Box s={[0.46, 0.24, 0.035]} r={0.016} m={M.plastic('#8FC7E8')} position={[0, 0.74, -0.2]} />{[-1, 1].map((s) => <Tube key={s} m={M.white()} r={0.014} pts={[[s * 0.23, 0.46, -0.2], [s * 0.23, 0.68, -0.2], [s * 0.25, 0.7, 0.1], [s * 0.24, 0.46, 0.17]]} />)}</group>); }
export function GrabRail({ w = 0.6 }) { return (<group><Tube m={M.chrome()} r={0.017} pts={[[-w / 2, 0, 0], [-w / 2, 0, 0.07], [-w / 2 + 0.04, 0, 0.085], [w / 2 - 0.04, 0, 0.085], [w / 2, 0, 0.07], [w / 2, 0, 0]]} />{[-1, 1].map((s) => <Cyl key={s} r={0.036} h={0.012} m={M.chrome()} rotation-x={H} position={[(s * w) / 2, 0, 0.006]} />)}</group>); }

/* First aid */
const cross = (x, w, h, c, bg) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = c; const t = h * 0.2; x.fillRect(w / 2 - t / 2, h * 0.2, t, h * 0.6); x.fillRect(w / 2 - h * 0.3, h / 2 - t / 2, h * 0.6, t); };
export function FirstAidKit() { return (<group><Box s={[0.42, 0.28, 0.16]} r={0.035} m={M.plastic('#1F7F62')} position-y={0.14} /><Flat s={[0.17, 0.17]} m={labelMat('kit', 128, 128, (x) => cross(x, 128, 128, '#FFFFFF', '#1F7F62'))} position={[0, 0.14, 0.0815]} /><Tube m={M.dark()} r={0.013} pts={[[-0.08, 0.27, 0], [-0.07, 0.33, 0], [0.07, 0.33, 0], [0.08, 0.27, 0]]} /></group>); }
export function AED({ open }) {
  const lid = useRef();
  useFrame((_, dt) => { if (open && lid.current) lid.current.rotation.x = THREE.MathUtils.damp(lid.current.rotation.x, open.current ? -1.9 : 0, 5, Math.min(dt, 0.05)); });
  return (
    <group>
      <Box s={[0.36, 0.1, 0.3]} r={0.04} m={M.plastic('#FFC738')} position-y={0.05} /><Box s={[0.3, 0.02, 0.24]} r={0.008} m={M.dark()} position-y={0.1} />
      <Cyl r={0.032} h={0.02} m={mat('#C42D35', { glow: '#C42D35', glowI: 0.5 })} position={[0.08, 0.115, 0.03]} /><Cyl r={0.022} h={0.02} m={mat('#1F7F62', { glow: '#2FBF8E', glowI: 0.5 })} position={[-0.08, 0.115, 0.03]} />
      <group ref={lid} position={[0, 0.112, -0.14]}><Box s={[0.36, 0.05, 0.3]} r={0.024} m={M.plastic('#FFC738')} position={[0, 0.02, 0.14]} /><Flat s={[0.16, 0.16]} m={labelMat('aed', 128, 128, (x) => { x.fillStyle = '#FFC738'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#C42D35'; x.beginPath(); x.moveTo(64, 110); x.bezierCurveTo(-20, 50, 30, 0, 64, 38); x.bezierCurveTo(98, 0, 148, 50, 64, 110); x.fill(); x.fillStyle = '#FFFFFF'; x.beginPath(); x.moveTo(70, 36); x.lineTo(46, 68); x.lineTo(62, 68); x.lineTo(56, 94); x.lineTo(82, 58); x.lineTo(66, 58); x.fill(); })} rotation-x={-H} position={[0, 0.0465, 0.14]} /></group>
    </group>
  );
}
export function WallBox({ k = 'AED', c = '#C42D35' }) { return (<group><Box s={[0.46, 0.5, 0.16]} r={0.03} m={M.plastic(c)} /><Flat s={[0.36, 0.38]} m={labelMat(`wall${k}`, 180, 190, (x) => { x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 180, 190); x.fillStyle = c; x.font = '700 64px "Familjen Grotesk Variable", sans-serif'; x.textAlign = 'center'; x.fillText(k, 90, 118); })} position-z={0.0815} /></group>); }
export function Mat({ s = [2, 0.9], c = '#2F69B8' }) { return <group><Blob s={[s[0] * 1.15, s[1] * 1.3]} /><Box s={[s[0], 0.05, s[1]]} r={0.024} m={mat(c, { rough: 0.75 })} position-y={0.026} /></group>; }

export function Hoist({ c = '#FFC738' }) {
  const m = M.plastic(c);
  return (<group><Blob s={[1.2, 1.3]} />{[-1, 1].map((s) => <group key={s}><Box s={[0.07, 0.06, 1.05]} m={M.white()} position={[s * 0.32, 0.09, 0.1]} rotation-y={s * 0.08} />{[-0.4, 0.58].map((z) => <Ball key={z} r={0.04} m={M.rubber()} position={[s * (0.3 + z * 0.07), 0.04, z]} />)}</group>)}<Box s={[0.6, 0.07, 0.1]} m={M.white()} position={[0, 0.09, -0.4]} /><Box s={[0.08, 1.35, 0.08]} m={M.white()} position={[0, 0.76, -0.4]} /><Box s={[0.075, 0.08, 1.0]} m={m} position={[0, 1.58, 0.03]} rotation-x={-0.24} /><Cyl r={0.022} h={0.75} m={M.steel()} position={[0, 1.24, -0.2]} rotation-x={0.42} /><Tube m={M.steel()} r={0.016} pts={[[-0.24, 1.42, 0.5], [-0.22, 1.5, 0.5], [0, 1.6, 0.5], [0.22, 1.5, 0.5], [0.24, 1.42, 0.5]]} /></group>);
}
export function Tree({ s = 1, c = '#3E7F4F' }) {
  const m = mat(c, { rough: 0.95 }); const m2 = mat('#326A43', { rough: 0.95 });
  return (<group scale={s}><Blob s={[2, 2]} /><Cyl r={0.09} r2={0.05} h={1.2} m={M.walnut()} position-y={0.6} />{[[0, 1.75, 0, 0.62], [0.42, 1.45, 0.1, 0.42], [-0.4, 1.5, 0.15, 0.45], [0.1, 1.4, 0.4, 0.4], [-0.1, 2.15, -0.1, 0.42]].map(([x, y, z, r], i) => <Ball key={i} r={r} seg={18} m={i % 2 ? m2 : m} position={[x, y, z]} scale={[1, 0.92, 1]} />)}</group>);
}
