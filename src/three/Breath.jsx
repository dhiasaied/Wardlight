import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { LabStage } from './Stage.jsx';
import { M, mat } from './materials.js';
import { Ball, Box, Cyl, Ring } from './kit.jsx';
import { isCalm } from '../learning/store.js';

/** A lantern that grows for 4 seconds and shrinks for 6. */
function Lantern({ start }) {
  const g = useRef(); const glow = useRef();
  useFrame(() => { const t = start ? ((Date.now() - start) / 1000) % 10 : 0; const v = !start ? 0 : t < 4 ? t / 4 : 1 - (t - 4) / 6; const e = 0.5 - Math.cos(Math.PI * v) / 2; if (!isCalm()) g.current.scale.setScalar(0.55 + e * 0.6); glow.current.material.emissiveIntensity = 0.25 + e * 1.1; });
  return (<group><Cyl r={0.8} h={0.08} seg={64} m={M.oak()} position-y={0.04} /><Box s={[0.7, 0.06, 0.7]} m={M.dark()} position-y={0.12} /><group ref={g} position-y={0.98}><mesh ref={glow} castShadow><sphereGeometry args={[0.55, 48, 32]} /><meshStandardMaterial color="#FFC738" emissive="#FFB020" emissiveIntensity={0.3} roughness={0.5} /></mesh>{[-0.32, 0, 0.32].map((y) => <Ring key={y} r={Math.sqrt(0.31 - y * y)} t={0.012} m={mat('#E8A800')} rotation-x={Math.PI / 2} position-y={y} />)}</group><Ball r={0.05} m={M.dark()} position-y={0.17} /></group>);
}
export default function Breath({ start }) { return <LabStage colour="#CBE8DB" orbit={false} label="A lantern that grows as you breathe in and shrinks as you breathe out" camera={[0, 1.35, 3.6]} look={[0, 0.9, 0]} width={2.4}><Lantern start={start} /></LabStage>; }
