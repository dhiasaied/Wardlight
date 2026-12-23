import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { M, labelMat, mat } from '../materials.js';
import { Ball, Blob, Box, Cyl, Flat, Pill, Ring, Tube, Turned } from '../kit.jsx';
import { Figure, pose, poses } from '../Figure.jsx';
import * as F from '../furniture.jsx';
import { Toilet, Walker } from '../Annex.jsx';

const PI = Math.PI; const H = PI / 2;
/** Eases its children to a new position and rotation whenever they change. */
export function Glide({ at = [0, 0, 0], turn = [0, 0, 0], scale = 1, speed = 4.5, children, ...p }) {
  const g = useRef(); const start = useRef({ at, turn, scale }).current;
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); const o = g.current;
    ['x', 'y', 'z'].forEach((k, i) => { o.position[k] = THREE.MathUtils.damp(o.position[k], at[i], speed, d); o.rotation[k] = THREE.MathUtils.damp(o.rotation[k], turn[i], speed, d); });
    o.scale.setScalar(THREE.MathUtils.damp(o.scale.x, scale, speed, d)); o.visible = o.scale.x > 0.02;
  });
  return <group ref={g} position={start.at} rotation={start.turn} scale={start.scale} {...p}>{children}</group>;
}
export function RoomBox({ w = 5, h = 2.7, d = 3.2, wall = '#BCD2EC', floor = 'planks', tone = '#FFFFFF', rep = [2.5, 1.6] }) {
  return (<group><Box s={[w, 0.12, d]} r={0} m={M.white()} position={[0, -0.061, 0]} /><Flat s={[w, d]} m={mat(tone, { map: floor, rep, rough: 0.6 })} rotation-x={-H} position-y={0.002} /><Box s={[w, h, 0.12]} r={0} m={mat(wall, { rough: 0.9 })} position={[0, h / 2, -d / 2 - 0.06]} /><Box s={[w, 0.11, 0.03]} r={0} m={M.white()} position={[0, 0.055, -d / 2 + 0.015]} /></group>);
}
function Spot({ id, pick, children, ...p }) {
  return <group {...p} onClick={(e) => { e.stopPropagation(); if (e.delta < 6) pick(id); }} onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>{children}</group>;
}
const Puddle = () => <group>{[[0, 0, 0.3], [0.26, 0.06, 0.18], [-0.2, 0.12, 0.2]].map(([x, z, r], i) => <Cyl key={i} r={r} h={0.008} seg={36} castShadow={false} m={mat('#8CC4F5', { rough: 0.04, opacity: 0.62 })} position={[x, 0.008 + i * 0.002, z]} />)}</group>;

export const hazardScenes = {
  bedroom: ({ fixed, pick }) => {
    const live = useRef({ back: 15, height: 0.74 }); const ok = (k) => fixed.includes(k);
    useEffect(() => { live.current.height = ok('height') ? 0.38 : 0.74; }, [fixed]);
    return (
      <group>
        <RoomBox />
        <Spot id="height" pick={pick} position={[-0.75, 0, -0.95]}><F.Bed live={live} rails={false} blanket="#2F69B8">
          <Spot id="bell" pick={pick}>{ok('bell') && <group position={[-0.62, 0.22, 0.3]}><Bell /></group>}</Spot></F.Bed></Spot>
        <Spot id="bell" pick={pick}><Glide at={[-1.55, 0.03, 0.2]} scale={ok('bell') ? 0 : 1}><Bell /><Tube m={M.white()} r={0.008} pts={[[0, 0.02, -0.08], [-0.1, 0.01, -0.3], [0.05, 0.01, -0.6], [-0.1, 0.3, -1.6]]} /></Glide></Spot>
        <Spot id="rug" pick={pick}><Glide at={ok('rug') ? [2.2, 0.09, -1.3] : [0.05, 0, 0.35]} turn={[0, ok('rug') ? H : -0.12, 0]}>{ok('rug') ? <Cyl r={0.09} h={0.8} m={M.cloth('#C42D35')} rotation-z={H} /> : <group><Box s={[1.25, 0.018, 0.75]} r={0.008} m={M.cloth('#C42D35', [12, 8])} position-y={0.012} /><Box s={[0.12, 0.02, 0.75]} r={0.008} m={M.cloth('#F4F7F7')} position={[0.52, 0.014, 0]} /><Box s={[0.12, 0.02, 0.75]} r={0.008} m={M.cloth('#F4F7F7')} position={[-0.52, 0.014, 0]} /><Box s={[0.26, 0.02, 0.3]} r={0.008} m={M.cloth('#C42D35')} position={[0.55, 0.055, 0.24]} rotation-z={0.38} /></group>}</Glide></Spot>
        <Spot id="puddle" pick={pick}><Glide at={[1.05, 0, 0.85]} scale={ok('puddle') ? 0 : 1}><Puddle /></Glide></Spot>
        <group position={[-2.1, 0, -1.2]}><F.Nightstand><F.TableLamp /></F.Nightstand></group>
        <Spot id="cable" pick={pick}><Tube key={String(ok('cable'))} m={mat('#13213F')} r={0.016} pts={ok('cable') ? [[-1.95, 0.55, -1.42], [-1.8, 0.03, -1.52], [0, 0.03, -1.55], [2.3, 0.2, -1.56]] : [[-1.95, 0.55, -1.0], [-1.8, 0.02, -0.4], [-0.9, 0.02, 0.8], [0.6, 0.02, 1.15], [1.9, 0.02, 0.3], [2.3, 0.2, -1.5]]} /></Spot>
        <Spot id="chair" pick={pick} position={[1.75, 0, -0.75]} rotation-y={-0.8}><F.Armchair c="#F2B233" /></Spot>
        <Spot id="photo" pick={pick} position={[-1.3, 1.75, -1.58]}><F.Frame k="h1" w={0.55} h={0.44} /></Spot>
        <group position={[0.75, 1.65, -1.6]}><F.Window w={1.1} h={1.05} /></group>
      </group>
    );
  },
  bathroom: ({ fixed, pick }) => {
    const ok = (k) => fixed.includes(k); const steam = useRef();
    useFrame(({ clock }) => { if (steam.current) steam.current.children.forEach((c, i) => { const t = (clock.elapsedTime * 0.4 + i / 5) % 1; c.position.set(Math.sin(i * 2 + t * 3) * 0.12, t * 0.9, 0); c.scale.setScalar(0.5 + t); }); });
    return (
      <group>
        <RoomBox wall="#C9E4D6" floor="tiles" rep={[5, 3.2]} tone="#E3EEF0" />
        <Flat s={[5, 1.5]} m={mat('#FFFFFF', { map: 'tiles', rep: [10, 3], rough: 0.25 })} position={[0, 0.76, -1.598]} />
        <Box s={[1.9, 0.05, 1.5]} r={0.02} m={mat('#EEF4F5', { rough: 0.3 })} position={[0.95, 0.025, -0.82]} />
        <Box s={[0.03, 1.9, 1.3]} r={0.012} m={mat('#8CC4F5', { rough: 0.06, opacity: 0.32 })} position={[1.95, 0.98, -0.9]} />
        <Spot id="stool" pick={pick} position={[0.85, 0.05, -0.85]}><F.ShowerChair /></Spot>
        <Spot id="rail" pick={pick} position={[1.45, 1.0, -1.59]}><F.GrabRail w={0.7} /></Spot>
        <Spot id="water" pick={pick} position={[0.35, 0, -1.56]}>
          <Tube m={M.chrome()} r={0.016} pts={[[0, 1.05, 0.03], [0, 2.05, 0.03], [0, 2.15, 0.12], [0.18, 2.13, 0.3]]} /><Cyl r={0.1} h={0.03} m={M.chrome()} position={[0.2, 2.1, 0.33]} rotation={[0.35, 0, -0.2]} /><Box s={[0.36, 0.09, 0.08]} r={0.03} m={M.chrome()} position={[0, 1.02, 0.05]} />
          <Box s={[0.38, 0.22, 0.05]} r={0.02} m={M.dark()} position={[0, 1.32, 0.04]} /><Flat s={[0.32, 0.16]} position={[0, 1.32, 0.067]} m={labelMat(ok('water') ? 't37' : 't48', 256, 128, (x) => { x.fillStyle = ok('water') ? '#1F7F62' : '#C42D35'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 84px sans-serif'; x.fillText(ok('water') ? '37 °C' : '48 °C', 128, 94); }, { glow: 0.5 })} />
          {!ok('water') && <group ref={steam} position={[0.25, 1.1, 0.4]}>{[0, 1, 2, 3, 4].map((i) => <Ball key={i} r={0.07} castShadow={false} m={mat('#FFFFFF', { opacity: 0.3, rough: 1 })} />)}</group>}
        </Spot>
        <Spot id="puddle" pick={pick}><Glide at={[-0.35, 0, 0.45]} scale={ok('puddle') ? 0 : 1.15}><Puddle /></Glide></Spot>
        <group position={[-1.5, 0, -1.32]}><Box s={[1.3, 0.62, 0.48]} r={0.02} m={M.oak()} position-y={0.45} /><Blob s={[1.6, 0.9]} /><group position-y={0.83}><F.Basin w={0.9} /></group><Box s={[1.0, 0.9, 0.03]} r={0.014} m={mat('#DCEBF2', { rough: 0.05, metal: 0.6 })} position={[0, 1.6, -0.24]} /></group>
        <Spot id="dryer" pick={pick}><Glide at={ok('dryer') ? [-2.3, 1.45, -1.45] : [-1.02, 0.86, -1.12]} turn={ok('dryer') ? [0, 0, -1.4] : [0, 0.5, 0]}><Cyl r={0.05} h={0.22} m={M.plastic('#8C3A5E')} rotation-z={H} position={[0, 0.1, 0]} /><Ball r={0.062} m={M.plastic('#8C3A5E')} position={[0.09, 0.1, 0]} /><Pill r={0.024} h={0.12} m={M.plastic('#8C3A5E')} position={[0.07, 0.02, 0]} rotation-z={0.2} />{!ok('dryer') && <Tube m={M.dark()} r={0.008} pts={[[0.06, -0.03, 0], [0.18, 0, -0.1], [0.3, 0.2, -0.3], [0.28, 0.4, -0.42]]} />}</Glide></Spot>
        <Spot id="towelfar" pick={pick}>{ok('towelfar') ? <group position={[-0.35, 1.25, -1.5]}><Cyl r={0.012} h={0.7} m={M.chrome()} rotation-z={H} /><Box s={[0.45, 0.62, 0.05]} r={0.024} m={M.cloth('#FFFFFF')} position-y={-0.28} /><Box s={[0.45, 0.07, 0.055]} r={0.024} m={M.cloth('#1F7F62')} position-y={-0.45} /></group> : <group><group position={[-0.35, 1.25, -1.5]}><Cyl r={0.012} h={0.7} m={M.chrome()} rotation-z={H} /></group><group position={[1.35, 0.03, 0.85]}>{[[0, 0.04, 0, 0.17], [0.16, 0.05, 0.06, 0.14], [-0.14, 0.04, 0.05, 0.15], [0.02, 0.1, -0.04, 0.12]].map(([x, y, z, r], i) => <Ball key={i} r={r} seg={12} m={M.cloth(i % 2 ? '#CBE8DB' : '#F2F2EA')} position={[x, y, z]} scale={[1.2, 0.5, 1]} rotation-y={i} />)}</group></group>}</Spot>
      </group>
    );
  },
  lounge: ({ fixed, pick }) => {
    const ok = (k) => fixed.includes(k); const waves = useRef();
    useFrame(({ clock }) => { if (waves.current) waves.current.children.forEach((c, i) => { const t = (clock.elapsedTime * 1.1 + i / 3) % 1; c.scale.setScalar(0.5 + t * 1.6); c.position.z = t * 0.25; c.visible = t < 0.9; }); });
    const seats = ok('chairs') ? [[-0.72, 0, 0.12, 1.3], [0.98, 0, 0.12, -1.3], [0.14, 0, -0.62, 0]] : [[-0.95, 0, -1.2, 0], [-0.12, 0, -1.2, 0], [0.71, 0, -1.2, 0]];
    const big = ok('cards');
    return (
      <group>
        <RoomBox wall="#F6CFA9" tone="#F0D2AF" />
        <Cyl r={1.25} h={0.012} seg={56} m={M.cloth('#8C3A5E', [12, 12])} position={[0.13, 0.008, 0.25]} />
        <Spot id="cards" pick={pick} position={[0.13, 0, 0.3]}><F.RoundTable r={0.48} h={0.64}>{[-1, 0, 1, 2].map((i) => <Glide key={i} at={[(i - 0.5) * (big ? 0.2 : 0.09), big ? 0.09 : 0.004, 0.08]} turn={[big ? -0.35 : -H, 0, 0]} scale={big ? 1 : 0.3}><Box s={[0.17, 0.24, 0.006]} r={0.003} m={mat('#FFFFFF')} /><Flat s={[0.15, 0.22]} position-z={0.0045} m={labelMat(`card${i}`, 90, 132, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 90, 132); x.fillStyle = i % 2 ? '#C42D35' : '#13213F'; x.font = '700 92px sans-serif'; x.textAlign = 'center'; x.fillText(['7', 'K', '3', 'A'][i + 1], 45, 100); })} /></Glide>)}</F.RoundTable></Spot>
        <Spot id="chairs" pick={pick}>{seats.map((s, i) => <Glide key={i} at={s.slice(0, 3)} turn={[0, s[3], 0]} speed={3}><F.Armchair c={['#1F7F62', '#2F69B8', '#1F7F62'][i]} /></Glide>)}</Spot>
        <Spot id="tv" pick={pick} position={[-1.95, 0, -0.5]} rotation-y={0.65}><Box s={[1.1, 0.42, 0.36]} r={0.02} m={M.oak()} position-y={0.22} /><Blob s={[1.4, 0.8]} /><Box s={[1.05, 0.64, 0.05]} r={0.02} m={M.rubber()} position-y={0.82} /><Flat s={[0.98, 0.56]} position={[0, 0.82, 0.027]} m={ok('tv') ? mat('#131A28', { rough: 0.1 }) : labelMat('tv', 200, 120, (x) => { ['#C42D35', '#FFC738', '#1F7F62', '#2F69B8', '#F4F6F4'].forEach((c, i) => { x.fillStyle = c; x.fillRect(i * 40, 0, 40, 120); }); x.fillStyle = '#13213F'; x.beginPath(); x.arc(100, 60, 34, 0, 7); x.fill(); }, { glow: 0.8 })} />{!ok('tv') && <group ref={waves} position={[0, 0.82, 0.08]}>{[0, 1, 2].map((i) => <Ring key={i} r={0.36} t={0.012} castShadow={false} m={mat('#C42D35', { glow: '#C42D35', glowI: 0.4 })} />)}</group>}</Spot>
        <Spot id="notice" pick={pick}><Glide at={[1.0, ok('notice') ? 1.22 : 2.2, -1.57]}><Box s={[0.95, 0.66, 0.04]} r={0.015} m={M.walnut()} /><Box s={[0.86, 0.57, 0.045]} r={0.005} m={mat('#D9A866', { rough: 1 })} />{[[-0.25, 0.08, '#fff'], [0.05, -0.05, '#FFC738'], [0.28, 0.1, '#D3E3F6']].map(([x, y, c], i) => <Box key={i} s={[0.2, 0.26, 0.004]} r={0} m={mat(c)} position={[x, y, 0.026]} rotation-z={i * 0.06 - 0.05} />)}</Glide></Spot>
        <Spot id="books" pick={pick} position={[2.0, 0, -1.3]}><F.Bookshelf w={0.8} rows={5} /></Spot>
        <Spot id="plant" pick={pick} position={[2.1, 0, 0.6]}><F.Plant s={1.2} pot="#1F7F62" /></Spot>
        <group position={[-0.7, 1.75, -1.58]}><F.Frame k="g1" w={0.6} h={0.44} c={['#EFD5E0', '#B9500F', '#FFC738']} /></group>
      </group>
    );
  },
  quiet: ({ fixed, pick }) => {
    const ok = (k) => fixed.includes(k); const ring = useRef(); const lamp = ok('light');
    useFrame(({ clock }) => { if (ring.current) ring.current.rotation.z = ok('phone') ? 0 : Math.sin(clock.elapsedTime * 40) * 0.08 * (Math.sin(clock.elapsedTime * 3) > 0); });
    return (
      <group>
        <RoomBox wall="#D3CDEB" tone="#E8DCEB" />
        <group position={[-0.5, 0, -0.95]}><F.Bed back={30} height={0.46} rails={false} blanket="#5B4B9A"><group rotation-y={H} position={[-0.1, 0, 0]}><Figure breathe animated barefoot pose={pose({ ...poses.supine, torso: [0.52, 0, 0], le: [-0.4, 0, 0], re: [-0.4, 0, 0] })} skin="#E3C4A8" hair="#F4F6F4" style="bob" tunic="#DED9F2" /></group></F.Bed></group>
        <Spot id="light" pick={pick} position={[-1.95, 0, -0.75]}><Cyl r={0.2} h={0.03} m={M.white()} position-y={0.015} /><Cyl r={0.016} h={1.7} m={M.chrome()} position-y={0.85} /><Glide at={[0.12, 1.7, 0]} turn={[0, 0, lamp ? 2.6 : -0.7]}><Turned m={mat(lamp ? '#F6E6C2' : '#FFF6DC', { glow: '#FFC04A', glowI: lamp ? 0.25 : 1.8, side: true })} pts={[[0.17, -0.1], [0.05, 0.12]]} /></Glide>{!lamp && <pointLight position={[0.5, 1.6, 0.4]} intensity={4} color="#FFF1CF" distance={3} />}</Spot>
        <Spot id="phone" pick={pick} position={[-1.72, 0, 0.1]}><F.Nightstand /><group ref={ring} position={[0, 0.58, 0.05]}><Box s={[0.24, 0.07, 0.2]} r={0.03} m={M.plastic(ok('phone') ? '#46566B' : '#C42D35')} position-y={0.04} /><Pill r={0.026} h={0.17} m={M.plastic(ok('phone') ? '#46566B' : '#C42D35')} rotation-z={H} position={[0, 0.1, 0]} /></group></Spot>
        <Spot id="water" pick={pick}><Glide at={ok('water') ? [0.42, 0.58, -0.32] : [2.0, 0.86, -1.3]}><Box s={[0.32, 0.02, 0.22]} m={M.steel()} /><Cyl r={0.04} h={0.12} m={mat('#8CC4F5', { rough: 0.1, opacity: 0.7 })} position={[-0.08, 0.07, 0]} />{[0, 1, 2].map((i) => <group key={i} position={[0.04 + i * 0.035, 0.025, 0.02]} rotation-z={H * 0.98}><Cyl r={0.004} h={0.14} m={M.white()} /><Ball r={0.013} seg={10} m={mat('#E58FB4')} position-y={0.07} /></group>)}</Glide>{ok('water') && <group position={[0.42, 0, -0.32]}><Cyl r={0.02} h={0.56} m={M.chrome()} position-y={0.28} /><Cyl r={0.2} h={0.025} m={M.oak()} position-y={0.56} /><Cyl r={0.17} h={0.02} m={M.dark()} position-y={0.01} /></group>}</Spot>
        <group position={[2.0, 0, -1.3]}><Box s={[0.7, 0.82, 0.44]} m={M.oak()} position-y={0.42} /><Blob s={[1, 0.8]} /></group>
        <Spot id="chair" pick={pick}><Glide at={ok('chair') ? [-0.35, 0, 0.32] : [1.95, 0, 0.75]} turn={[0, ok('chair') ? PI : -1.0, 0]} speed={3}><F.Armchair c="#5B4B9A" /></Glide></Spot>
        <Spot id="photo" pick={pick} position={[0.45, 1.6, -1.58]}><F.Frame k="qz" w={0.5} h={0.4} c={['#FBDFC6', '#8C3A5E', '#C42D35']} /></Spot>
        <Spot id="flowers" pick={pick} position={[1.12, 0, -1.2]}><F.RoundTable r={0.26} h={0.62}><Turned m={mat('#8CC4F5', { rough: 0.1, opacity: 0.8 })} pts={[[0, 0], [0.06, 0], [0.07, 0.12], [0.045, 0.22]]} />{[0, 1, 2, 3, 4].map((i) => <Ball key={i} r={0.055} seg={12} m={mat(['#FFFFFF', '#E58FB4', '#FFC738', '#E58FB4', '#FFFFFF'][i], { rough: 0.9 })} position={[Math.cos(i * 1.3) * 0.08, 0.3 + (i % 2) * 0.05, Math.sin(i * 1.3) * 0.07]} />)}</F.RoundTable></Spot>
      </group>
    );
  },
  flat: ({ fixed, pick }) => {
    const ok = (k) => fixed.includes(k); const cup = (x, c) => <Turned key={x} m={mat(c, { side: true })} pts={[[0, 0], [0.04, 0], [0.05, 0.1], [0.044, 0.1], [0.036, 0.01]]} position={[x, 0, 0]} />;
    return (
      <group>
        <RoomBox wall="#F0CDBF" tone="#F0D2AF" />
        <group position={[-1.85, 0, 0]}><Flat s={[1.3, 3.18]} rotation-x={-H} position={[0, 0.006, 0]} m={mat('#DDEDF0', { map: 'tiles', rep: [2, 5] })} /><Box s={[0.09, 2.0, 1.5]} r={0} m={M.white()} position={[0.66, 1.0, -0.85]} /><group position={[-0.05, 0, -1.3]}><Toilet /></group>
          <Spot id="rail" pick={pick} position={[-0.05, 0, -1.3]}><Glide at={[0.4, 0.78, 0.12]} scale={ok('rail') ? 1 : 0}><group rotation-y={H}><F.GrabRail w={0.55} /></group></Glide><Glide at={[-0.42, 0.78, 0.12]} scale={ok('rail') ? 1 : 0}><group rotation-y={H}><F.GrabRail w={0.55} /></group><Cyl r={0.018} h={0.78} m={M.chrome()} position={[0.04, -0.39, 0.26]} /></Glide>{!ok('rail') && <Box s={[0.9, 0.9, 0.7]} r={0} m={mat('#FFFFFF', { opacity: 0 })} position={[0, 0.5, 0.1]} />}</Spot></group>
        <Spot id="light" pick={pick} position={[-1.12, 0.32, 0.1]}><Box s={[0.05, 0.16, 0.12]} r={0.02} m={M.white()} />{ok('light') ? <><Ball r={0.05} m={mat('#FFE9B8', { glow: '#FFC04A', glowI: 2 })} position-x={0.03} scale={[0.5, 1, 1]} /><pointLight position={[0.35, 0.15, 0.3]} intensity={2.4} distance={2.4} color="#FFD795" /></> : <Ball r={0.05} m={M.dark()} position-x={0.03} scale={[0.5, 1, 1]} />}</Spot>
        <Spot id="rug" pick={pick}><Glide at={ok('rug') ? [2.25, 0.62, -1.3] : [-0.25, 0, 0.62]} turn={[0, ok('rug') ? 0 : 0.2, ok('rug') ? H : 0]}>{ok('rug') ? <Cyl r={0.09} h={1.1} m={M.cloth('#A6452B')} rotation-z={H} /> : <group><Box s={[1.15, 0.018, 0.7]} r={0.008} m={M.cloth('#A6452B', [12, 8])} position-y={0.012} /><Box s={[0.24, 0.02, 0.26]} r={0.008} m={M.cloth('#A6452B')} position={[-0.5, 0.05, 0.22]} rotation-z={-0.4} /></group>}</Glide></Spot>
        <Spot id="table" pick={pick}><Glide at={ok('table') ? [1.0, 0, -1.2] : [0.62, 0, 0.35]} speed={3}><F.RoundTable r={0.38} h={0.42} /></Glide></Spot>
        <Spot id="armchair" pick={pick} position={[1.72, 0, 0.1]} rotation-y={-0.9}><F.Armchair c="#1F7F62" /></Spot>
        <group position={[0.1, 0, -1.4]}><Box s={[1.0, 0.86, 0.4]} m={M.oak()} position-y={0.43} /><Blob s={[1.3, 0.7]} />{[1.35, 2.05].map((y) => <Box key={y} s={[0.95, 0.03, 0.22]} m={M.oak()} position={[0, y, -0.08]} />)}</group>
        <Spot id="shelf" pick={pick}><Glide at={ok('shelf') ? [0.1, 0.865, -1.35] : [0.1, 2.07, -1.46]}>{[[-0.24, '#FFC738'], [-0.08, '#C42D35'], [0.08, '#2F69B8'], [0.24, '#F4F6F4']].map(([x, c]) => cup(x, c))}</Glide></Spot>
        <Spot id="cable" pick={pick}><Tube key={String(ok('cable'))} m={mat('#13213F')} r={0.017} pts={ok('cable') ? [[0.65, 0.5, -1.5], [0.75, 0.04, -1.55], [1.5, 0.04, -1.56], [2.35, 0.25, -1.56]] : [[0.65, 0.5, -1.45], [0.6, 0.02, -0.9], [-0.5, 0.02, -0.35], [0.1, 0.02, 1.15], [1.3, 0.02, 0.95], [2.35, 0.25, -0.4]]} /></Spot>
        <Spot id="photos" pick={pick} position={[1.45, 1.7, -1.58]}><F.Frame k="al1" w={0.4} h={0.5} /><group position={[0.5, 0.05, 0]}><F.Frame k="al2" w={0.34} h={0.3} c={['#FBDFC6', '#8C3A5E', '#C42D35']} /></group></Spot>
        <group position={[-0.55, 0, 1.15]} rotation-y={0.5} scale={0.95}><Walker c="#C42D35" /></group>
      </group>
    );
  },
};
const Bell = () => <group><Box s={[0.08, 0.035, 0.16]} r={0.016} m={M.white()} /><Cyl r={0.026} h={0.02} m={mat('#C42D35', { rough: 0.3 })} position={[0, 0.022, 0.03]} /></group>;

/* Lying along x with the head to the left, face up. Rolling to x = 0 faces the viewer. */
const lying = (extra) => pose({ ...poses.supine, at: [0, 0.12, 0], turn: [-H, 0, H], ...extra });
const carer = { skin: '#C98F68', hair: '#3B2A20', style: 'bun', tunic: '#2F69B8' };

export const sequenceScenes = {
  hoist: { camera: [0.2, 2.0, 5.2], look: [0.1, 0.8, 0], width: 3.9, Scene: ({ step }) => {
    const live = useRef({ back: 10, height: 0.5 }); useEffect(() => { live.current.back = step >= 3 && step < 5 ? 30 : 10; live.current.height = step >= 3 ? 0.36 : 0.5; }, [step]);
    const hang = { torso: [0.35, 0, 0], head: [-0.1, 0, 0], lh: [-1.25, 0, 0.1], lk: [1.0, 0, 0], rh: [-1.25, 0, -0.1], rk: [1.0, 0, 0], la: [-0.5, 0, -0.35], le: [-1.2, 0, 0], ra: [-0.5, 0, 0.35], re: [-1.2, 0, 0] };
    const lady = [lying({ at: [-0.6, 0.74, -0.7] }), lying({ at: [-0.6, 0.74, -0.7], head: [0, 0.4, 0] }), lying({ at: [-0.6, 0.76, -0.7] }), lying({ at: [-0.6, 0.6, -0.7], torso: [0.5, 0, 0] }), pose({ ...hang, at: [-0.5, 0.95, -0.55], turn: [-0.25, 0.9, 0] }), pose({ ...hang, at: [0.55, 1.0, -0.1], turn: [-0.15, 0.1, 0] }), pose({ ...poses.sit, at: [0.95, 0.6, -0.15], turn: [0, -0.2, 0] })][step];
    const up = step >= 4 && step < 6; const sling = step >= 2 && step < 6; const hp = step < 3 ? [2.35, 0, -1.0] : step < 5 ? [-0.5, 0, -0.45] : step === 5 ? [0.55, 0, -0.05] : [2.3, 0, -1.0];
    const at = lady.at;
    return (<group rotation-y={0.55}><group position={[-0.5, 0, -0.75]}><F.Bed live={live} rails={false} /></group><Glide at={step < 5 ? [1.7, 0, 0.55] : [0.95, 0, -0.12]} turn={[0, step < 5 ? -0.9 : -0.2, 0]}><F.Wheelchair c="#8A5A00" footrests={step === 6} /></Glide>
      <Glide at={hp} turn={[0, step >= 3 && step < 5 ? -0.5 : 0.2, 0]} speed={2.6}><group position-z={-0.5}><F.Hoist /></group></Glide>
      <Glide at={sling ? [at[0], at[1] + (up ? 0.12 : -0.05), at[2]] : [-0.6, 0.6, -0.7]} scale={sling ? 1 : 0}>{up ? <><Turned m={M.cloth('#1F7F62')} pts={[[0, -0.24], [0.2, -0.2], [0.28, -0.04], [0.3, 0.12]]} />{[[-0.24, 0.1, 0.12], [0.24, 0.1, 0.12], [-0.2, 0.1, -0.15], [0.2, 0.1, -0.15]].map(([x, y, z], i) => <Tube key={i} m={M.dark()} r={0.011} pts={[[x, y, z], [x * 0.9, y + 0.25, z * 0.6], [x * 0.7, y + 0.42, z * 0.2]]} />)}</> : <Box s={[0.95, 0.025, 0.6]} r={0.01} m={M.cloth('#1F7F62')} />}</Glide>
      <Figure animated speed={2.8} breathe pose={lady} skin="#E3B08C" hair="#E1E4E6" style="bob" tunic="#D3E3F6" legs="#8FA9C4" barefoot={step < 5} />
      <Figure animated speed={3} pose={pose({ ...(step ? poses.help : poses.hold), at: [[-0.5, 0.9, 0.15], [-0.5, 0.9, 0.1], [-0.7, 0.9, 0.08], [-1.05, 0.9, 0.05], [-1.2, 0.9, 0.0], [-0.15, 0.9, 0.35], [0.1, 0.9, 0.15]][step], turn: [0, step < 5 ? PI : 2.0, 0] })} {...carer} tunic="#8A5A00" />
      <Figure animated speed={3} pose={pose({ ...(step >= 3 ? poses.help : poses.stand), at: [[1.3, 0.9, -0.5], [0.9, 0.9, -0.55], [0.35, 0.9, 0.12], [0.15, 0.9, 0.25], [0.2, 0.9, 0.35], [1.35, 0.9, 0.55], [1.75, 0.9, 0.4]][step], turn: [0, step < 5 ? -2.4 : -2.5, 0] })} skin="#8E5A3C" hair="#1E1613" style="short" tunic="#2F69B8" /></group>);
  } },
  transfer: { camera: [0.2, 2.15, 5.3], look: [0.1, 0.7, 0], width: 3.9, Scene: ({ step }) => {
    const live = useRef({ back: 35, height: 0.32 });
    useEffect(() => { live.current.back = step < 3 ? 35 : 15; }, [step]);
    const sitP = { lh: [-H, 0, 0.08], lk: [H, 0, 0], rh: [-H, 0, -0.08], rk: [H, 0, 0] };
    const man = [
      lying({ at: [-0.55, 0.62, -0.75], torso: [0.6, 0, 0] }), lying({ at: [-0.55, 0.62, -0.75], torso: [0.6, 0, 0], head: [0, -0.5, 0] }), lying({ at: [-0.55, 0.62, -0.75], torso: [0.6, 0, 0] }),
      pose({ ...sitP, at: [-0.35, 0.6, -0.28], la: [0.1, 0, 0.35], ra: [0.1, 0, -0.35], le: [-0.15, 0, 0], re: [-0.15, 0, 0] }),
      pose({ at: [-0.35, 0.9, 0.12], torso: [0.1, 0, 0], la: [-1.0, 0, 0.1], le: [-0.5, 0, 0], ra: [-1.0, 0, -0.1], re: [-0.5, 0, 0] }),
      pose({ at: [0.62, 0.9, 0.3], turn: [0, -0.35, 0], la: [-1.0, 0, 0.1], le: [-0.5, 0, 0], ra: [-1.0, 0, -0.1], re: [-0.5, 0, 0] }),
      pose({ ...poses.sit, at: [0.78, 0.6, -0.12], turn: [0, -0.35, 0] }),
    ][step];
    const c = [
      pose({ at: [0.35, 0.9, 0.35], turn: [0, -2.4, 0] }), pose({ ...poses.talk, lh: [0, 0, 0.03], lk: [0, 0, 0], rh: [0, 0, -0.03], rk: [0, 0, 0], at: [0.2, 0.9, 0.2], turn: [0, -2.3, 0] }), pose({ ...poses.help, at: [1.2, 0.9, 0.75], turn: [0, -2.6, 0] }),
      pose({ ...poses.help, at: [-0.3, 0.9, 0.5], turn: [0, -PI, 0] }), pose({ ...poses.help, torso: [0.12, 0, 0], at: [-0.33, 0.9, 0.62], turn: [0, -PI, 0] }), pose({ ...poses.help, torso: [0.12, 0, 0], at: [0.42, 0.9, 0.76], turn: [0, -PI - 0.35, 0] }), pose({ ...poses.help, torso: [0.4, 0, 0], at: [0.5, 0.9, 0.7], turn: [0, -PI - 0.35, 0] }),
    ][step];
    return (<group rotation-y={0.85}><group position={[-0.45, 0, -0.75]}><F.Bed live={live} rails={false} blanket={step < 3 ? '#8FB6DE' : null} /></group><Glide at={step < 2 ? [2.7, 0, 0.2] : [0.78, 0, -0.1]} turn={[0, step < 2 ? -1.2 : -0.35, 0]}><F.Wheelchair c="#1F7F62" footrests={step === 6} /></Glide><Figure animated speed={3.2} pose={man} hair="#C9CDD1" skin="#E3B08C" tunic="#D3E3F6" /><Figure animated speed={3.2} pose={c} {...carer} /></group>);
  } },
  ppe: { camera: [0.35, 1.45, 3.7], look: [0.1, 1.02, 0], width: 2.4, Scene: ({ step }) => (
    <group>
      <Cyl r={0.7} h={0.06} seg={64} m={M.white()} position-y={0.03} />
      <group position-y={0.06}><Figure animated speed={5} pose={step === 1 ? poses.hold : step === 5 ? pose({ la: [-0.5, 0, 0.35], le: [-1.6, 0, 0], ra: [-0.5, 0, -0.35], re: [-1.6, 0, 0] }) : pose({ la: [0.02, 0, 0.2], ra: [0.02, 0, -0.2] })} {...carer} tunic="#1F7F62" ppe={{ gown: step >= 2, mask: step >= 3, goggles: step >= 4, gloves: step >= 5 }} /></group>
      <group position={[1.0, 0, -0.35]} rotation-y={-0.35}><Box s={[0.9, 0.05, 0.4]} m={M.oak()} position-y={0.85} />{[-0.4, 0.4].map((x) => <Box key={x} s={[0.05, 0.85, 0.36]} m={M.oak()} position={[x, 0.42, 0]} />)}<Blob s={[1.2, 0.7]} />
        <group position={[-0.32, 0.88, 0]}><Turned m={M.white()} pts={[[0, 0], [0.05, 0], [0.05, 0.14], [0.02, 0.17], [0.02, 0.2], [0, 0.2]]} /><Box s={[0.08, 0.02, 0.03]} m={M.dark()} position={[-0.02, 0.21, 0]} /></group>
        {step < 2 && <Box s={[0.3, 0.09, 0.26]} r={0.04} m={M.cloth('#9CC7E8')} position={[-0.05, 0.92, 0]} />}{step < 3 && <Ball r={0.07} m={mat('#F6F9FA')} position={[0.17, 0.89, 0.05]} scale={[1.2, 0.6, 1]} />}{step < 4 && <group position={[0.18, 0.92, -0.1]}>{[-0.045, 0.045].map((x) => <Ring key={x} r={0.036} t={0.008} m={mat('#FFC738')} position-x={x} />)}</group>}{step < 5 && <Box s={[0.14, 0.08, 0.2]} r={0.01} m={mat('#5D8FE0')} position={[0.35, 0.915, 0]} />}</group>
    </group>
  ) },
  survey: { camera: [0, 2.7, 4.3], look: [0.1, 0.4, 0], width: 3.6, Scene: ({ step }) => {
    const c = [pose({ at: [1.9, 0.9, 0.3], turn: [0, -1.5, 0] }), pose({ at: [1.35, 0.9, 0.3], turn: [0, -1.7, 0] }), pose({ ...poses.kneel, at: [-0.35, 0.42, 0.62], turn: [0, PI, 0] }), pose({ ...poses.kneel, at: [-0.35, 0.42, 0.62], turn: [0, PI - 1.2, 0], torso: [0, 0, 0], ra: [-0.3, 0, -2.5], re: [-0.3, 0, 0] }), pose({ ...poses.kneel, at: [-0.68, 0.42, 0.55], turn: [0, PI, 0] }), pose({ ...poses.kneel, at: [-0.68, 0.42, 0.55], turn: [0, PI, 0], torso: [0.95, 0, 0], head: [0, 0.9, 0] }), pose({ ...poses.kneel, at: [-0.1, 0.42, 0.85], turn: [0, PI - 0.4, 0], torso: [0.05, 0, 0], ra: [-0.5, 0, -0.5], re: [-2.3, 0, 0] })][step];
    const down = step === 6 ? recovery(6) : lying({ head: [step >= 4 ? -0.32 : 0.1, 0, 0], le: [-0.5, 0, 0], la: [0, 0, 0.6] });
    return (<group rotation-y={1.05}><Glide at={step ? [1.5, 0, -1.25] : [0.95, 0.24, -0.35]} turn={step ? [0, -0.3, 0] : [0, 0.4, H]}><F.Trolley c="#46566B" /></Glide><Figure animated speed={3.4} pose={down} breathe skin="#D9A27C" hair="#8B8F96" tunic="#E8A33A" legs="#46566B" /><Figure animated speed={3.4} pose={c} {...carer} tunic="#C42D35" /></group>);
  } },
  choking: { camera: [0.4, 1.7, 4.9], look: [0.05, 0.9, 0], width: 3.7, Scene: ({ step }) => {
    const hit = useRef(); useFrame(({ clock }) => { if (hit.current) hit.current.position.x = step === 3 || step === 4 ? Math.max(0, Math.sin(clock.elapsedTime * 5)) * 0.035 : 0; });
    const hands = { la: [-1.0, 0, -0.35], le: [-2.1, 0, 0], ra: [-1.0, 0, 0.35], re: [-2.1, 0, 0] };
    const man = [pose({ ...poses.sit, ...hands, at: [-0.05, 0.54, 0], turn: [0, H, 0] }), pose({ ...poses.sit, ...hands, at: [-0.05, 0.54, 0], turn: [0, H, 0], torso: [0.15, 0, 0] }), pose({ ...hands, at: [-0.05, 0.9, 0.45], turn: [0, H, 0], torso: [0.6, 0, 0], head: [0.2, 0, 0] }), pose({ ...hands, at: [-0.05, 0.9, 0.45], turn: [0, H, 0], torso: [0.8, 0, 0], head: [0.2, 0, 0] }), pose({ at: [-0.05, 0.9, 0.45], turn: [0, H, 0], torso: [0.35, 0, 0], head: [0.2, 0, 0], la: [-0.3, 0, 0.5], ra: [-0.3, 0, -0.5] }), pose({ ...poses.sit, at: [-0.05, 0.54, 0], turn: [0, H, 0] })][step];
    const c = [pose({ at: [-1.35, 0.9, 0.55], turn: [0, 1.5, 0] }), pose({ ...poses.help, at: [0.05, 0.9, -0.8], turn: [0, 0, 0] }), pose({ ...poses.help, at: [-0.35, 0.9, 0.98], turn: [0, 2.2, 0], ra: [-1.2, 0, -0.1], la: [-1.2, 0, 0.1] }), pose({ at: [-0.45, 0.9, 0.85], turn: [0, 1.9, 0], torso: [0.25, 0, 0], la: [-1.75, 0, 0.1], le: [-0.4, 0, 0], ra: [-1.1, 0, 0], re: [-0.5, 0, 0] }), pose({ at: [-0.34, 0.9, 0.45], turn: [0, H, 0], torso: [0.3, 0, 0], la: [-0.95, 0, -0.28], le: [-1.0, 0, -0.6], ra: [-0.95, 0, 0.28], re: [-1.0, 0, 0.6] }), pose({ ...poses.help, at: [-0.5, 0.9, 0.75], turn: [0, 2.3, 0], torso: [0.2, 0, 0] })][step];
    return (<group><group position={[0.75, 0, 0]}><F.RoundTable r={0.5}><group position={[-0.15, 0, 0]} rotation-y={-H}><F.MealTray /></group></F.RoundTable></group><Glide at={step >= 2 && step < 5 ? [-0.95, 0, -0.5] : [-0.08, 0, 0]} turn={[0, step >= 2 && step < 5 ? 1.1 : H, 0]}><F.Chair c="#CBE8DB" /></Glide><group ref={hit}><Figure animated speed={3.6} pose={man} skin="#E3B08C" hair="#C9CDD1" tunic="#8C3A5E" mood={step === 5 ? 1 : 0} /></group><Figure animated speed={3.6} pose={c} {...carer} tunic="#1F7F62" /></group>);
  } },
  recovery: { camera: [0, 2.7, 3.9], look: [0.1, 0.35, 0], width: 3.2, Scene: ({ step }) => {
    const side = step === 0 ? pose({ at: [1.6, 0.9, 0.6], turn: [0, -1.9, 0] }) : pose({ ...poses.kneel, at: [[0, 0, -0.35, -0.5, 0.1, 0.05, -0.65][step], 0.42, step === 5 ? 0.85 : 0.68], turn: [0, PI, 0], torso: [step === 5 ? 0.15 : 0.4, 0, 0] });
    return (<group rotation-y={1.05}><F.Mat s={[2.5, 1.15]} c="#8FB6DE" /><group position-y={0.05}><Figure animated speed={3} pose={recovery(step)} breathe skin="#8E5A3C" hair="#1E1613" style="bob" tunic="#FFC738" legs="#46566B" glasses={step === 0} /><Figure animated speed={3.4} pose={side} {...carer} tunic="#C42D35" /></group></group>);
  } },
};
function recovery(step) {
  const p = lying(step === 0 ? { rh: [0, 0, -0.22], lh: [0, 0, 0.2] } : {});
  if (step >= 2) { p.ra = [0, 0, -H]; p.re = [0, 0, step >= 5 ? -1.2 : -H]; }
  if (step >= 3) { p.la = [-1.15, 0, -0.75]; p.le = [-1.75, 0, 0]; }
  if (step >= 4) { p.lh = [-0.85, 0, 0]; p.lk = [1.65, 0, 0]; }
  if (step >= 5) { p.at = [0, 0.2, 0]; p.turn = [0.12, 0, H]; p.lh = [-1.35, 0, -0.12]; p.lk = [1.45, 0, 0]; p.torso = [0.08, 0, 0]; }
  if (step >= 6) p.head = [-0.3, 0, 0];
  return p;
}
export { lying };
