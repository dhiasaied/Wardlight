import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mat, M } from './materials.js';
import { Ball, Box, Cyl, Pill, Ring, Turned } from './kit.jsx';

const PI = Math.PI;
const H = PI / 2;
/**
 * A pose lists joint angles in radians. The figure faces +z with its origin at the pelvis.
 * Negative x on an arm or hip swings it forwards, positive x on a knee bends it.
 */
export const pose = (p = {}) => ({
  at: [0, 0.9, 0], turn: [0, 0, 0], torso: [0, 0, 0], head: [0, 0, 0],
  la: [0.06, 0, 0.12], le: [-0.18, 0, 0], ra: [0.06, 0, -0.12], re: [-0.18, 0, 0],
  lh: [0, 0, 0.03], lk: [0, 0, 0], rh: [0, 0, -0.03], rk: [0, 0, 0], ...p,
});
export const poses = {
  stand: pose(),
  sit: pose({ at: [0, 0.52, 0], torso: [-0.05, 0, 0], lh: [-H, 0, 0.08], lk: [H, 0, 0], rh: [-H, 0, -0.08], rk: [H, 0, 0], la: [-0.55, 0, 0.1], le: [-0.75, 0, 0], ra: [-0.55, 0, -0.1], re: [-0.75, 0, 0] }),
  talk: pose({ at: [0, 0.52, 0], torso: [0.12, 0, 0], lh: [-H, 0, 0.08], lk: [H, 0, 0], rh: [-H, 0, -0.08], rk: [H, 0, 0], la: [-0.7, 0, 0.05], le: [-1.25, 0, 0], ra: [-0.95, 0, -0.35], re: [-1.0, 0, 0], head: [0, 0.1, 0.06] }),
  help: pose({ torso: [0.32, 0, 0], head: [0.15, 0, 0], la: [-0.95, 0, 0.1], le: [-0.55, 0, 0], ra: [-1.05, 0, -0.1], re: [-0.45, 0, 0] }),
  hold: pose({ la: [-0.55, 0, -0.12], le: [-1.15, 0, 0], ra: [-0.55, 0, 0.12], re: [-1.15, 0, 0], head: [0.25, 0, 0] }),
  wave: pose({ ra: [-0.2, 0, -2.5], re: [-0.35, 0, 0.3] }),
  kneelPush: pose({ at: [0, 0.42, 0], torso: [0.62, 0, 0], head: [0.1, 0, 0], lh: [-0.1, 0, 0.12], lk: [1.55, 0, 0], rh: [-0.1, 0, -0.12], rk: [1.55, 0, 0], la: [-1.02, 0, -0.32], le: [-0.03, 0, 0], ra: [-1.02, 0, 0.32], re: [-0.03, 0, 0] }),
  kneel: pose({ at: [0, 0.42, 0], torso: [0.35, 0, 0], head: [0.2, 0, 0], lh: [-0.1, 0, 0.12], lk: [1.55, 0, 0], rh: [-0.1, 0, -0.12], rk: [1.55, 0, 0], la: [-0.85, 0, 0.05], le: [-0.5, 0, 0], ra: [-0.85, 0, -0.05], re: [-0.5, 0, 0] }),
  supine: pose({ at: [0, 0.13, 0], turn: [-H, 0, 0], la: [0, 0, 0.16], ra: [0, 0, -0.16], le: [-0.1, 0, 0], re: [-0.1, 0, 0] }),
};

const JOINTS = ['torso', 'head', 'la', 'le', 'ra', 're', 'lh', 'lk', 'rh', 'rk'];
const damp = THREE.MathUtils.damp;

export function Figure({ pose: target = poses.stand, animated = false, speed = 5, skin = '#D9A27C', tunic = '#2F69B8', legs = '#28344A', shoes = '#F2F4F3', hair = '#3B2A20', style = 'short', glasses, sleeve = 'short', ppe = {}, breathe = false, barefoot = false, mood = 0.5, droop = false, sweat = false, ...p }) {
  const first = useRef(target).current;
  const refs = useRef({});
  const set = (k) => (o) => { refs.current[k] = o; };
  useFrame(({ clock }, dt) => {
    if (!animated) return;
    const r = refs.current; const d = Math.min(dt, 0.05);
    for (let i = 0; i < 3; i++) {
      const ax = 'xyz'[i];
      r.root.position[ax] = damp(r.root.position[ax], target.at[i], speed, d);
      r.root.rotation[ax] = damp(r.root.rotation[ax], target.turn[i], speed, d);
      for (const j of JOINTS) r[j].rotation[ax] = damp(r[j].rotation[ax], target[j][i], speed, d);
    }
    if (breathe) r.chest.scale.z = 0.64 + Math.sin(clock.elapsedTime * 1.7) * 0.018;
  });
  const S = mat(skin, { rough: 0.62 }); const T = M.cloth(tunic); const L = M.cloth(legs); const G = ppe.gloves ? mat('#5D8FE0', { rough: 0.45 }) : S;
  const Hm = mat(hair, { rough: 0.85 }); const long = sleeve === 'long' || ppe.gown; const gown = M.cloth('#9CC7E8');
  const arm = (k, side) => (
    <group ref={set(`${k}a`)} position={[side * 0.185, 0.43, 0]} rotation={first[`${k}a`]}>
      <Pill r={0.052} h={0.2} m={ppe.gown ? gown : T} position={[0, -0.125, 0]} />
      <group ref={set(`${k}e`)} position={[0, -0.27, 0]} rotation={first[`${k}e`]}>
        <Pill r={0.04} h={0.19} m={long ? (ppe.gown ? gown : T) : S} position={[0, -0.11, 0]} />
        <Ball r={0.045} m={G} position={[0, -0.27, 0.006]} scale={[0.72, 1.25, 1]} />
        <Pill r={0.013} h={0.035} m={G} position={[side * -0.026, -0.255, 0.034]} rotation={[-0.5, 0, 0]} />
      </group>
    </group>
  );
  const leg = (k, side) => (
    <group ref={set(`${k}h`)} position={[side * 0.092, -0.02, 0]} rotation={first[`${k}h`]}>
      <Pill r={0.076} h={0.3} m={L} position={[0, -0.19, 0]} />
      <group ref={set(`${k}k`)} position={[0, -0.4, 0]} rotation={first[`${k}k`]}>
        <Pill r={0.056} h={0.3} m={L} position={[0, -0.19, 0]} />
        {barefoot ? <Box s={[0.08, 0.07, 0.2]} r={0.034} m={S} position={[0, -0.41, 0.04]} /> : <Box s={[0.1, 0.085, 0.25]} r={0.04} m={mat(shoes, { rough: 0.6 })} position={[0, -0.43, 0.05]} />}
      </group>
    </group>
  );
  return (
    <group {...p}>
      <group ref={set('root')} position={first.at} rotation={first.turn}>
        <Ball r={0.15} m={L} scale={[1.02, 0.72, 0.68]} position={[0, -0.01, 0]} />
        {leg('l', 1)}{leg('r', -1)}
        <group ref={set('torso')} rotation={first.torso}>
          <group ref={set('chest')} scale={[1, 1, 0.64]}>
            <Turned m={T} pts={[[0, -0.1], [0.176, -0.1], [0.184, -0.07], [0.168, 0.08], [0.165, 0.2], [0.19, 0.34], [0.188, 0.42], [0.15, 0.475], [0.075, 0.5], [0, 0.5]]} />
            {ppe.gown && <Turned m={gown} pts={[[0.25, -0.42], [0.21, -0.1], [0.185, 0.08], [0.19, 0.2], [0.208, 0.34], [0.204, 0.43], [0.16, 0.487], [0.085, 0.512]]} />}
          </group>
          {ppe.apron && <group><Box s={[0.3, 0.42, 0.012]} r={0.005} m={mat('#FDFEFE', { rough: 0.35 })} position={[0, 0.2, 0.135]} /><Box s={[0.4, 0.4, 0.012]} r={0.005} m={mat('#FDFEFE', { rough: 0.35 })} position={[0, -0.2, 0.15]} /></group>}
          <Cyl r={0.05} h={0.1} m={S} position={[0, 0.52, 0]} />
          <group ref={set('head')} position={[0, 0.56, 0]} rotation={first.head}>
            <Ball r={0.112} m={S} position={[0, 0.1, 0.008]} scale={[0.9, 1.1, 0.98]} />
            {[-1, 1].map((s) => (
              <group key={s}>
                <Ball r={0.0125} seg={12} m={mat('#1B2230', { rough: 0.3 })} position={[s * 0.038, 0.112, 0.1005]} />
                <Pill r={0.0045} h={0.024} m={Hm} rotation={[0, 0, H + s * 0.12]} position={[s * 0.038, 0.142, 0.1]} />
                <Ball r={0.022} seg={12} m={S} position={[s * 0.1, 0.095, 0]} scale={[0.5, 1, 0.8]} />
              </group>
            ))}
            <Ball r={0.016} seg={12} m={S} position={[0, 0.085, 0.118]} scale={[0.8, 1.1, 1]} />
            {!ppe.mask && <Ring r={0.026} t={0.0042} arc={PI * 0.7} m={mat('#8E4438', { rough: 0.6 })} rotation={[0.25, 0, PI + PI * 0.15 + (droop ? -0.55 : 0)]} position={[droop ? 0.006 : 0, (mood < 0 ? 0.044 : 0.062) + mood * 0.004, 0.103]} scale={[1, mood < 0 ? mood * 0.7 : 0.3 + mood * 0.6, 1]} />}
            {sweat && [[-0.05, 0.172], [0.012, 0.182], [0.06, 0.165], [-0.075, 0.12], [0.08, 0.1]].map(([x, y], i) => <Ball key={i} r={0.0085} seg={10} castShadow={false} m={mat('#7DB9F0', { rough: 0.05 })} position={[x, y, 0.1 - Math.abs(x) * 0.42]} scale={[1, 1.5, 1]} />)}
            {style !== 'bald' && <Ball r={0.121} cut={0.52} m={Hm} position={[0, 0.112, -0.008]} rotation={[-0.42, 0, 0]} scale={[0.93, 1.08, 1]} />}
            {style === 'bun' && <Ball r={0.05} m={Hm} position={[0, 0.2, -0.085]} />}
            {style === 'bob' && <Ball r={0.125} cut={0.72} m={Hm} position={[0, 0.095, -0.022]} rotation={[-0.75, 0, 0]} scale={[0.98, 1.15, 0.95]} />}
            {(glasses || ppe.goggles) && [-1, 1].map((s) => <Ring key={s} r={ppe.goggles ? 0.034 : 0.026} t={ppe.goggles ? 0.007 : 0.0035} m={ppe.goggles ? mat('#FFC738', { rough: 0.4 }) : M.dark()} position={[s * 0.038, 0.112, 0.118]} />)}
            {ppe.goggles && <Ring r={0.108} t={0.007} m={M.dark()} rotation={[H, 0, 0]} position={[0, 0.112, 0.01]} />}
            {ppe.mask && <Ball r={0.07} m={mat('#F6F9FA', { rough: 0.9 })} position={[0, 0.06, 0.068]} scale={[1, 0.86, 0.85]} />}
          </group>
          {arm('l', 1)}{arm('r', -1)}
        </group>
      </group>
    </group>
  );
}
