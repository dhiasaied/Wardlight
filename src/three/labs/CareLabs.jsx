// The labs of the annex: hands, pressure points, signs, senses, evacuation, no words, textures.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LabStage } from '../Stage.jsx';
import { M, labelMat, mat } from '../materials.js';
import { Ball, Blob, Box, Cyl, Flat, Pill, Ring, Tube, Turned } from '../kit.jsx';
import { Figure, pose, poses } from '../Figure.jsx';
import * as F from '../furniture.jsx';
import { Sign, Toilet, toiletSign } from '../Annex.jsx';
import { Glide, RoomBox, lying } from './scenes.jsx';
import { Dots, Feedback, Finished, Frame } from './parts.jsx';
import { shuffle } from '../../learning/progress.js';
import { hush, speak } from '../../learning/speech.js';
import { isCalm } from '../../learning/store.js';
import Picto from '../../components/Picto.jsx';
import { pictos } from '../../data/pictos.js';
import { language, tr } from '../../i18n/tr.js';

const PI = Math.PI; const H = PI / 2; const key = () => Date.now() + Math.random();
const Choices = ({ list, onPick, off }) => <ul className="lab-list">{list.map((o) => <li key={o.t}><button disabled={off} onClick={() => onPick(o)}>{o.t}</button></li>)}</ul>;
/** Options are written with the right one first. */
const useMixed = (options, again) => useMemo(() => shuffle((options || []).map((t, i) => ({ t, ok: i === 0 }))), [options, again]);

/* Hands and protection */
const WASH = [
  ['Palm against palm', 'It spreads the soap over both palms.', 'palm'],
  ['Palm over the back of the other hand, then swap', 'The backs of the hands are often forgotten.', 'back'],
  ['Palm to palm with fingers interlaced', 'Germs stay between the fingers.', 'between'],
  ['Backs of the fingers against the other palm', 'Fingers hooked together, then the other way round.', 'knuckles'],
  ['Each thumb, turning inside the other hand', 'The thumb touches everything, and is missed most.', 'thumb'],
  ['Fingertips, circling in the other palm', 'The tips and nails carry the most germs. Then rinse, dry and close the tap with the towel.', 'tips'],
];
const GERMS = { palm: [[0, 0.02, 0.075], [0.08, -0.08, 0.075]], back: [[0.02, 0.0, -0.075], [-0.07, -0.08, -0.07]], between: [[-0.045, 0.24, 0.02], [0.045, 0.24, 0.02]], knuckles: [[-0.09, 0.3, -0.045], [0.09, 0.3, -0.045]], thumb: [[0.235, 0.02, 0.03]], tips: [[-0.09, 0.43, 0.02], [0, 0.46, 0.02], [0.09, 0.44, 0.02]] };
function Hand({ side, clean, skin = '#C98F68' }) {
  const S = mat(skin, { rough: 0.6 });
  return (
    <group scale={[side, 1, 1]}>
      <Box s={[0.3, 0.32, 0.12]} r={0.058} m={S} position={[0, 0, 0]} /><Cyl r={0.085} r2={0.078} h={0.34} m={S} position={[0, -0.32, 0]} scale={[1, 1, 0.75]} /><Cyl r={0.11} r2={0.1} h={0.2} m={M.cloth('#0F7387')} position={[0, -0.5, 0]} scale={[1, 1, 0.8]} />
      {[[-0.112, 0.2, 0.18], [-0.037, 0.22, 0.22], [0.037, 0.215, 0.2], [0.108, 0.19, 0.14]].map(([x, y, h], i) => <Pill key={i} r={0.034} h={h} m={S} position={[x, y + h / 2 - 0.04, 0]} rotation-z={-x * 0.6} />)}
      <Pill r={0.038} h={0.15} m={S} position={[0.19, 0.0, 0.02]} rotation-z={-0.62} />
      {Object.entries(GERMS).map(([zone, pts]) => pts.map((p, i) => <Glide key={zone + i} at={p} scale={clean.includes(zone) ? 0 : 1} speed={3}><Ball r={0.022} seg={12} castShadow={false} m={mat('#4F7424', { rough: 0.4 })} />{[0, 1, 2, 3].map((k) => <Ball key={k} r={0.008} seg={8} castShadow={false} m={mat('#4F7424')} position={[Math.cos(k * H) * 0.026, Math.sin(k * H) * 0.026, 0.006]} />)}</Glide>))}
    </group>
  );
}
function Hands({ step }) {
  const l = useRef(); const r = useRef(); const foam = useRef();
  // Position and turn of each hand: left x, y, z, ry, rz and right x, y, z, ry, rz.
  const P = [[-0.36, 0, 0, 0, 0, 0.36, 0, 0, 0, 0], [-0.07, 0, 0, H, 0.1, 0.07, 0, 0, -H, -0.1], [-0.06, 0, 0, H, 0.35, 0.08, 0.02, 0, H + 0.1, -0.5], [-0.04, 0.02, 0, H, 0.5, 0.04, 0.02, 0, -H, -0.5], [-0.08, 0.05, 0, H, 0.9, 0.09, 0.05, 0, -H, -0.9], [-0.12, 0.02, 0, 0.5, 0.3, 0.2, 0.02, 0.06, -H, -1.1], [-0.12, 0, 0, 1.1, 0.7, 0.22, 0.12, 0.05, -H, 1.7]][step];
  useFrame(({ clock }, dt) => {
    const d = Math.min(dt, 0.05); const rub = step && !isCalm() ? Math.sin(clock.elapsedTime * 7) * 0.035 : 0; const k = THREE.MathUtils.damp;
    [[l, 0, rub], [r, 5, -rub]].forEach(([o, i, m]) => { const g = o.current; g.position.set(k(g.position.x, P[i], 6, d), k(g.position.y, 1.02 + P[i + 1] + m, 9, d), k(g.position.z, P[i + 2], 6, d)); g.rotation.y = k(g.rotation.y, P[i + 3], 6, d); g.rotation.z = k(g.rotation.z, P[i + 4], 6, d); });
    foam.current.visible = step > 0; foam.current.rotation.z += d * 0.3;
  });
  const clean = WASH.slice(0, step).map((w) => w[2]);
  return (
    <group>
      <Box s={[2.0, 0.1, 0.9]} r={0.03} m={M.white()} position={[0, 0.3, 0]} /><Turned m={mat('#FFFFFF', { rough: 0.15, side: true })} pts={[[0.1, 0.12], [0.36, 0.2], [0.44, 0.37], [0.47, 0.37]]} position={[0, 0, 0]} /><group position={[0, 0.35, -0.3]} scale={1.9}><F.Tap /></group><Box s={[1.9, 0.26, 0.8]} m={M.oak()} position={[0, 0.13, 0]} /><Blob s={[2.4, 1.4]} />
      <group position={[0.75, 0.35, -0.1]}><Turned m={M.plastic('#0F7387')} pts={[[0, 0], [0.09, 0], [0.09, 0.22], [0.035, 0.27], [0.03, 0.33], [0, 0.33]]} /><Box s={[0.14, 0.03, 0.05]} m={M.white()} position={[-0.03, 0.35, 0]} /></group><group position={[-0.75, 0.35, -0.08]}>{[0, 1, 2].map((i) => <Box key={i} s={[0.34, 0.055, 0.28]} r={0.025} m={M.cloth(i % 2 ? '#CDE8EE' : '#FFFFFF')} position-y={0.03 + i * 0.056} />)}</group>
      <group ref={l} position={[-0.36, 1.02, 0]}><Hand side={1} clean={clean} /></group><group ref={r} position={[0.36, 1.02, 0]}><Hand side={-1} clean={clean} /></group>
      <group ref={foam} position={[0, 1.08, 0.08]} visible={false}>{Array.from({ length: 12 }, (_, i) => <Ball key={i} r={0.018 + (i % 4) * 0.012} seg={12} castShadow={false} m={mat('#FFFFFF', { rough: 0.2, opacity: 0.75 })} position={[Math.sin(i * 2.4) * 0.17, Math.cos(i * 1.7) * 0.16, (i % 3) * 0.05]} />)}</group>
    </group>
  );
}
const KIT = [['gloves', 'Gloves'], ['apron', 'Apron'], ['mask', 'Mask'], ['goggles', 'Eye protection']];
export function HandsLab({ lab, colour, onDone }) {
  const [step, setStep] = useState(0); const [i, setI] = useState(-1); const [on, setOn] = useState([]); const [f, setF] = useState(null); const [ok, setOk] = useState(false); const mixed = useMemo(() => shuffle(WASH), []); const task = lab.tasks[i]; const end = i >= lab.tasks.length;
  const rub = (w) => { if (w !== WASH[step]) { setF({ ok: false, text: 'Work from the palms outwards. Another zone comes first.', key: key() }); return; } setF({ ok: true, text: w[1], key: key() }); setStep(step + 1); };
  const check = () => { const right = task.need.length === on.length && task.need.every((n) => on.includes(n)); setOk(right); setF({ ok: right, text: right ? task.why : on.length > task.need.length ? 'That is more than this task needs.' : 'Something is missing or doesn’t belong. Think about what can touch or splash you.', key: key() }); };
  const next = () => { setF(null); setOk(false); setOn([]); setI(i + 1); if (i + 1 === lab.tasks.length) onDone(); };
  const washing = i < 0;
  return (
    <Frame view={washing ? <LabStage key="wash" colour={colour.tint} label={`Two hands over a basin. ${step} of 6 zones clean`} camera={[0, 1.55, 3.0]} look={[0, 0.86, 0]} width={1.9}><Hands step={step} /></LabStage>
      : <LabStage key="ppe" colour={colour.tint} label={`A caregiver wearing ${on.join(', ') || 'a uniform'}`} camera={[0.3, 1.4, 3.6]} look={[0, 0.98, 0]} width={2.2}><Cyl r={0.7} h={0.06} seg={64} m={M.white()} position-y={0.03} /><group position-y={0.06}><Figure animated breathe pose={pose({ la: [-0.35, 0, 0.3], le: [-0.9, 0, 0], ra: [-0.35, 0, -0.3], re: [-0.9, 0, 0] })} skin="#C98F68" hair="#3B2A20" style="bun" tunic="#0F7387" ppe={Object.fromEntries(on.map((x) => [x, true]))} mood={0.9} /></group></LabStage>}>
      <Dots n={washing ? step : 6 + Math.min(i, lab.tasks.length)} total={6 + lab.tasks.length} />
      {washing ? (step < 6 ? <><h3>Which movement comes {step ? 'next' : 'first'}?</h3><ul className="lab-list">{mixed.filter((w) => WASH.indexOf(w) >= step).map((w) => <li key={w[0]}><button onClick={() => rub(w)}>{w[0]}</button></li>)}</ul></> : <><h3>Six zones clean, in 40 to 60 seconds with soap</h3><button className="btn solid" onClick={() => { setF(null); setI(0); }}>Choose the protection</button></>)
        : end ? <Finished text="Clean hands every time, protection only when it is needed." again={() => { setStep(0); setI(-1); setF(null); }} />
          : <><h3>{task.say}</h3><fieldset className="picks" disabled={ok}><legend className="sr">Protection</legend>{KIT.map(([k, t]) => <label key={k}><input type="checkbox" checked={on.includes(k)} onChange={() => { setOn(on.includes(k) ? on.filter((x) => x !== k) : [...on, k]); setF(null); }} />{t}</label>)}</fieldset>{ok ? <button className="btn solid" onClick={next}>Continue</button> : <button className="btn solid" onClick={check}>{on.length ? 'Check' : 'Only clean hands'}</button>}</>}
      <Feedback f={f} />
    </Frame>
  );
}

/* Pressure points */
const PINS = { back: { head: [-0.73, 0.05], blades: [-0.42, 0.1], sacrum: [0, 0.02], heels: [0.8, 0.05], knees: [0.42, 0.2], chest: [-0.3, -0.16] }, side: { ear: [-0.7, 0.02], shoulder: [-0.44, 0.08], hip: [0.0, 0.05], ankle: [0.7, 0.16], belly: [-0.18, 0.26], sacrum: [-0.02, -0.2] } };
function PressureScene({ round, found, wrong, aids, pick, tint }) {
  const side = round !== 0; const tilt = aids.includes('tilt'); const knees = aids.includes('knees'); const heels = aids.includes('heels');
  const body = side ? lying({ at: [0, 0.2, 0], turn: [tilt ? -0.72 : -0.12, 0, H], lh: [-0.5, 0, knees ? -0.05 : -0.12], lk: [0.75, 0, 0], rh: [-0.35, 0, 0], rk: [0.55, 0, 0], la: [-0.55, 0, -0.25], le: [-0.9, 0, 0], ra: [-0.9, 0, 0], re: [-0.9, 0, 0] }) : lying({});
  return (
    <group rotation-y={0.12}>
      <Box s={[2.25, 0.3, 1.1]} r={0.03} m={M.white()} position-y={0.16} /><Box s={[2.15, 0.17, 1.02]} r={0.075} m={M.cloth('#F4F7F7')} position-y={0.4} /><Box s={[0.46, 0.1, 0.66]} r={0.05} m={M.cloth('#FFFFFF')} position={[-0.76, 0.52, 0]} /><Blob s={[2.8, 1.7]} />
      <group position-y={0.5}><Figure animated speed={3} breathe barefoot pose={body} skin="#C98F68" hair="#C9CDD1" tunic="#D3E3F6" legs="#8FA9C4" />
        <Glide at={[-0.1, 0.1, -0.2]} turn={[0.5, 0, 0]} scale={tilt ? 1 : 0}><Box s={[0.85, 0.2, 0.2]} r={0.09} m={M.cloth(tint)} /></Glide>
        <Glide at={[0.42, 0.18, 0.18]} scale={knees ? 1 : 0}><Box s={[0.5, 0.1, 0.26]} r={0.045} m={M.cloth('#FFC738')} /></Glide>
        <Glide at={[0.55, 0.035, 0.1]} scale={heels ? 1 : 0}><Box s={[0.28, 0.1, 0.42]} r={0.045} m={M.cloth('#CBE8DB')} /></Glide>
        {round < 2 && Object.entries(PINS[side ? 'side' : 'back']).map(([id, [x, z]]) => { const c = found.includes(id) ? '#C42D35' : wrong.includes(id) ? '#8B9AA8' : '#FFC738'; return <group key={id + side} position={[x, 0, z]} onClick={(e) => { e.stopPropagation(); if (e.delta < 6) pick(id); }} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}><Cyl r={0.007} h={0.42} m={M.dark()} position-y={0.33} /><Ball r={found.includes(id) ? 0.058 : 0.046} m={mat(c, { rough: 0.35, glow: c, glowI: 0.25 })} position-y={0.56} /></group>; })}</group>
    </group>
  );
}
export function PressureLab({ lab, colour, onDone }) {
  const [round, setRound] = useState(0); const [found, setFound] = useState([]); const [wrong, setWrong] = useState([]); const [aids, setAids] = useState([]); const [bad, setBad] = useState([]); const [f, setF] = useState(null);
  const R = lab.rounds[round]; const lists = useMemo(() => lab.rounds.map((x) => shuffle(x.points)), [lab]); const aidList = useMemo(() => shuffle(lab.aids.o), [lab]); const need = R?.points.filter((p) => p[2]).length; const all = R && found.length === need; const good = lab.aids.o.filter((o) => o[2]).length; const end = !R && aids.length === good; const base = lab.rounds.slice(0, round).reduce((n, x) => n + x.points.filter((p) => p[2]).length, 0);
  const pick = (id) => { if (!R || found.includes(id) || all) return; const p = R.points.find((x) => x[0] === id); setF({ ok: p[2], text: p[2] ? `${tr(p[1])}: ${tr('bone lies close under the skin and carries weight here.')}` : `${tr(p[1])}: ${tr('nothing presses here in this position.')}`, key: key() }); if (p[2]) setFound([...found, id]); else setWrong([...wrong, id]); };
  const next = () => { setRound(round + 1); setFound([]); setWrong([]); setF(null); };
  const aid = (o) => { if (aids.includes(o[0])) return; setF({ ok: o[2], text: o[3], key: key() }); if (!o[2]) { setBad([...bad, o[0]]); return; } const n = [...aids, o[0]]; setAids(n); if (n.length === good) onDone(); };
  return (
    <Frame view={<LabStage colour={colour.tint} label={`A man lying in bed. ${lab.title}`} camera={[0.1, 2.35, 3.0]} look={[0, 0.55, 0]} width={2.7}><PressureScene round={round} found={found} wrong={wrong} aids={aids} pick={pick} tint={colour.solid} /></LabStage>}>
      <Dots n={R ? base + found.length : base + aids.length} total={lab.rounds.reduce((n, x) => n + x.points.filter((p) => p[2]).length, 0) + good} />
      {R ? <><h3>{R.say}</h3><ul className="lab-list">{lists[round].map((p) => <li key={p[0]}><button className={found.includes(p[0]) ? 'done' : wrong.includes(p[0]) ? 'fine' : ''} disabled={found.includes(p[0]) || all} onClick={() => pick(p[0])}>{p[1]}{found.includes(p[0]) && <span>At risk</span>}</button></li>)}</ul>{all && <button className="btn solid" onClick={next}>{round + 1 < lab.rounds.length ? 'Turn him onto his side' : 'Protect his skin'}</button>}</>
        : <><h3>{lab.aids.say}</h3><ul className="lab-list">{aidList.map((o) => <li key={o[0]}><button className={aids.includes(o[0]) ? 'done' : bad.includes(o[0]) ? 'fine' : ''} disabled={aids.includes(o[0]) || end} onClick={() => aid(o)}>{o[1]}</button></li>)}</ul></>}
      {end && <Finished text="He lies comfortably. Write down the time and the position." again={() => { setRound(0); setFound([]); setWrong([]); setAids([]); setBad([]); setF(null); }} />}
      <Feedback f={f} />
    </Frame>
  );
}

/* Read the signs: a person, clues, one decision */
const LOOKS = {
  stand: poses.stand, wave: poses.wave, sit: null, slump: { torso: [0.35, 0, 0.16], head: [0.42, 0, 0.2], la: [-0.2, 0, 0.2], le: [-0.3, 0, 0], ra: [-0.2, 0, -0.2], re: [-0.3, 0, 0] },
  hold: { ra: [-1.05, 0, 0.5], re: [-1.75, 0, 0], torso: [0.15, 0, 0.06], head: [0.18, 0, 0.12] }, shake: { la: [-0.75, 0, 0.1], le: [-0.95, 0, 0], ra: [-0.75, 0, -0.1], re: [-0.95, 0, 0] }, armdown: { la: [-0.95, 0, 0.2], le: [-0.6, 0, 0], ra: [0.05, 0, -0.22], re: [0, 0, 0], torso: [0, 0, -0.1] },
  ears: { la: [-1.15, 0, 0.75], le: [-2.3, 0, -0.35], ra: [-1.15, 0, -0.75], re: [-2.3, 0, 0.35], head: [0.2, 0, 0] }, throat: { la: [-1.0, 0, -0.35], le: [-2.1, 0, 0], ra: [-1.0, 0, 0.35], re: [-2.1, 0, 0], head: [-0.05, 0, 0] },
  belly: { la: [-0.55, 0, -0.35], le: [-1.35, 0, 0], ra: [-0.55, 0, 0.35], re: [-1.35, 0, 0], torso: [0.5, 0, 0], head: [0.25, 0, 0] }, thirst: { ra: [-1.35, 0, 0.35], re: [-1.75, 0, 0], head: [-0.28, 0, 0] }, point: { ra: [-1.45, 0, -0.25], re: [-0.08, 0, 0], torso: [0.1, 0, 0] },
  bend: { torso: [1.32, 0, 0], head: [-0.3, 0, 0], la: [-1.25, 0, 0.1], le: [-0.1, 0, 0], ra: [-1.25, 0, -0.1], re: [-0.1, 0, 0] }, reach: { torso: [0.8, 0, 0], la: [-1.7, 0, 0.1], le: [-0.05, 0, 0], ra: [-1.7, 0, -0.1], re: [-0.05, 0, 0] },
  squat: { at: [0, 0.52, 0], torso: [0.45, 0, 0], lh: [-1.75, 0, 0.18], lk: [1.75, 0, 0], rh: [-1.75, 0, -0.18], rk: [1.75, 0, 0], la: [-0.75, 0, 0], le: [-0.25, 0, 0], ra: [-0.75, 0, 0], re: [-0.25, 0, 0] }, twist: { torso: [0.2, 1.05, 0], la: [-0.95, 0, -0.1], le: [-0.6, 0, 0], ra: [-0.95, 0, 0.1], re: [-0.6, 0, 0] }, pace: poses.stand,
};
const STANDING = ['stand', 'wave', 'point', 'pace', 'bend', 'reach', 'squat', 'twist'];
export function Person({ look, colour, k, stand }) {
  const g = useRef(); const up = stand || STANDING.includes(look.pose);
  const p = useMemo(() => pose(up ? { ...LOOKS[look.pose] } : { ...poses.sit, at: [0, 0.6, 0.02], ...LOOKS[look.pose] }), [look.pose, up]); const walk = useRef(p); const [, tick] = useState(0);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime; if (isCalm() || !g.current) return;
    if (look.pose === 'shake') g.current.position.x = Math.sin(t * 38) * 0.006;
    if (look.pose === 'pace') { const x = Math.sin(t * 0.7) * 0.75; g.current.position.x = x; g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, Math.cos(t * 0.7) > 0 ? H * 0.8 : -H * 0.8, 6, 0.016); const s = Math.sin(t * 4.4) * 0.35; walk.current = pose({ lh: [s, 0, 0.03], rh: [-s, 0, -0.03], la: [-s * 0.6, 0, 0.1], ra: [-0.75, 0, 0.3], re: [-1.2, 0, 0] }); if (Math.floor(t * 12) !== walk.t) { walk.t = Math.floor(t * 12); tick(walk.t); } }
  });
  const seat = up ? null : <F.Armchair c={colour.solid} />;
  return (
    <group>
      <Cyl r={1.15} h={0.05} seg={64} m={M.white()} position-y={0.025} />
      <group position={[look.prop === 'bed' ? -0.55 : 0, 0.05, 0]} rotation-y={['bend', 'reach', 'squat'].includes(look.pose) ? H * 0.82 : look.pose === 'twist' ? 0.5 : 0.1}>{seat}<group ref={g} key={k}><Figure key={k} animated breathe speed={6} pose={look.pose === 'pace' ? walk.current : p} skin={look.skin || '#D9A27C'} hair={look.hair} style={look.style} tunic={look.tunic} legs="#46566B" mood={look.mood === undefined ? 0.5 : look.mood < 0.15 ? -1 : look.mood} droop={look.droop} sweat={look.sweat} glasses={look.glasses} />
        {look.prop === 'box' && look.pose === 'squat' && <Box s={[0.42, 0.3, 0.34]} m={mat('#C99E6E')} position={[0, 0.25, 0.42]} />}{look.prop === 'box' && look.pose === 'twist' && <Box s={[0.4, 0.28, 0.32]} m={mat('#C99E6E')} position={[0.52, 1.02, 0.3]} rotation-y={1.05} />}</group>
        {look.prop === 'bed' && <group position={[0, look.pose === 'bend' ? -0.14 : 0, 0.82]}><F.Bed back={0} height={look.pose === 'bend' ? 0.3 : 0.5} rails={false} blanket={look.tunic} /></group>}</group>
    </group>
  );
}
function DoorScene() { return (<group><Box s={[2.6, 2.5, 0.1]} r={0} m={mat('#F0CDBF', { rough: 0.9 })} position={[0, 1.25, -0.3]} /><Box s={[1.05, 2.15, 0.08]} m={M.white()} position={[0, 1.07, -0.26]} /><Box s={[0.9, 2.05, 0.1]} m={mat('#A6452B', { rough: 0.6 })} position={[0, 1.02, -0.24]} /><Ball r={0.035} m={M.chrome()} position={[0.35, 1.0, -0.16]} /><Box s={[0.62, 0.02, 0.36]} m={M.cloth('#46566B')} position={[0, 0.012, 0.2]} /><Box s={[0.3, 0.03, 0.22]} m={mat('#F4F6F4')} position={[0.12, 0.035, 0.22]} rotation-y={0.4} /><Box s={[0.72, 0.9, 0.06]} m={mat('#E9DDC8')} position={[-0.9, 1.5, -0.24]} />{[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} s={[0.7, 0.02, 0.08]} m={mat('#B9A888')} position={[-0.9, 1.14 + i * 0.145, -0.21]} />)}</group>); }
export function CasesLab({ lab, colour, onDone }) {
  const [i, setI] = useState(0); const [f, setF] = useState(null); const [ok, setOk] = useState(false); const c = lab.cases[Math.min(i, lab.cases.length - 1)]; const end = i >= lab.cases.length; const mixed = useMixed(c.o, i);
  const next = () => { setF(null); setOk(false); setI(i + 1); if (i + 1 === lab.cases.length) onDone(); };
  return (
    <Frame view={<LabStage colour={colour.tint} label={`${c.name}. ${c.say}`} camera={[0.25, 1.55, 4.0]} look={[0, 0.95, 0]} width={2.5}>{c.look.pose === 'door' ? <DoorScene /> : <Person look={c.look} colour={colour} k={c.name} />}</LabStage>}>
      <Dots n={Math.min(i, lab.cases.length)} total={lab.cases.length} />
      {end ? <Finished text="Four situations, four good decisions." again={() => setI(0)} /> : <><h3>{c.name}</h3><p>{c.say}</p><ul className="clues">{c.clues.map((x) => <li key={x}>{x}</li>)}</ul>
        {ok ? <button className="btn solid" onClick={next}>{i + 1 === lab.cases.length ? 'Finish' : 'Next'}</button> : <Choices list={mixed} onPick={(o) => { setOk(o.ok); setF({ ok: o.ok, text: o.ok ? c.why : 'Look at the signs again. What do they have in common?', key: key() }); }} />}</>}
      <Feedback f={f} />
    </Frame>
  );
}

/* In the resident's shoes */
const SENSES = {
  blur: { name: 'Blurred sight', ask: 'The nurse asked for the eye drops. Which bottle is it?', o: ['The middle one', 'The left one', 'The right one'], hard: 'You had to guess. Now imagine doing that every morning, with medicines.', help: 'Turn on the light and use large, dark letters', why: 'Light, contrast and big letters do more than asking “Can’t you see it?”.' },
  hearing: { name: 'Reduced hearing', ask: 'Someone behind you asks a question while the television is on. What do they want to know?', o: ['Whether you want your tea now or later', 'Whether you want to see the sea now', 'Whether the key is in the door'], hard: 'High sounds go first: s, t, f, k. You hear a voice, but not the words.', help: 'Turn off the television and face the person', why: 'Facing the person and removing the noise helped more than shouting would.' },
  tremor: { name: 'Trembling hands', ask: 'Pick up the cup. Click it before it moves away.', hard: 'Three seconds for you. Now think of a shirt with eight buttons.', help: 'Use a heavy cup with two handles', why: 'The right object gives independence back. Doing it for the person takes it away.' },
  lost: { name: 'Disorientation', ask: 'You need the toilet, quickly. Which door is it?', o: ['The third door', 'The first door', 'The second door', 'The fourth door'], hard: 'All the doors look the same, and nobody told you. That feeling can come back every hour.', help: 'Paint the toilet door and add a picture', why: 'One colour and one picture. No memory is needed to read them.' },
};
const Bottle = ({ x, name, big, c }) => <group position={[x, 0.72, 0.1]}><Turned m={mat('#F2F5F6', { rough: 0.3 })} pts={[[0, 0], [0.13, 0], [0.135, 0.3], [0.06, 0.38], [0.055, 0.46], [0, 0.46]]} /><Cyl r={0.065} h={0.1} m={M.plastic('#C6D2D9')} position-y={0.49} /><Flat s={[0.24, 0.2]} position={[0, 0.16, 0.139]} m={labelMat(`eye${name}${big}`, 240, 200, (g) => { g.fillStyle = big ? '#FFFFFF' : '#E6EAEC'; g.fillRect(0, 0, 240, 200); g.fillStyle = big ? c : '#B4BEC6'; g.textAlign = 'center'; g.font = `700 ${big ? 56 : 24}px "Atkinson Hyperlegible Next Variable", sans-serif`; name.split(' ').forEach((t, i, a) => g.fillText(t, 120, 112 + (i - (a.length - 1) / 2) * (big ? 62 : 28))); })} /></group>;
function BlurScene({ help }) { return (<group><Box s={[1.9, 0.06, 0.8]} r={0.02} m={M.oak()} position-y={0.69} />{[-0.8, 0.8].map((x) => <Box key={x} s={[0.07, 0.68, 0.6]} m={M.oak()} position={[x, 0.34, 0]} />)}<Blob s={[2.4, 1.2]} /><Bottle x={-0.48} name="Ear drops" big={help} c="#13213F" /><Bottle x={0} name="Eye drops" big={help} c="#13213F" /><Bottle x={0.48} name="Nail oil" big={help} c="#13213F" />{help && <pointLight position={[0, 1.8, 1]} intensity={3} color="#FFE9B8" />}</group>); }
function HearingScene({ help }) {
  const rings = useRef(); useFrame(({ clock }) => { rings.current?.children.forEach((c, i) => { const t = (clock.elapsedTime * (isCalm() ? 0 : 0.9) + i / 3) % 1; c.scale.setScalar(0.5 + t * 2); }); });
  return (<group><RoomBox w={3.8} d={2.4} wall="#F0CCDD" /><group position={[-1.15, 0, -0.75]}><Box s={[0.95, 0.5, 0.34]} m={M.oak()} position-y={0.25} /><Box s={[0.95, 0.58, 0.05]} r={0.02} m={M.rubber()} position-y={0.82} /><Flat s={[0.88, 0.51]} position={[0, 0.82, 0.027]} m={help ? mat('#131A28', { rough: 0.1 }) : labelMat('tv2', 200, 120, (x) => { ['#C42D35', '#FFC738', '#1F7F62', '#2F69B8', '#F4F6F4'].forEach((c, i) => { x.fillStyle = c; x.fillRect(i * 40, 0, 40, 120); }); }, { glow: 0.8 })} />{!help && <group ref={rings} position={[0, 0.82, 0.1]}>{[0, 1, 2].map((i) => <Ring key={i} r={0.3} t={0.01} castShadow={false} m={mat('#C42D35')} />)}</group>}</group>
    <Glide at={help ? [0.35, 0, 0.3] : [1.2, 0, -0.75]} turn={[0, help ? -0.1 : 1.9, 0]} speed={3}><Figure animated breathe pose={help ? pose({ ...poses.talk, ...{ lh: [0, 0, 0.03], lk: [0, 0, 0], rh: [0, 0, -0.03], rk: [0, 0, 0], at: [0, 0.9, 0] } }) : poses.stand} skin="#8E5A3C" hair="#1E1613" style="bun" tunic="#A83F78" mood={1} /></Glide></group>);
}
function TremorScene({ help, grab }) {
  const g = useRef(); useFrame(({ clock }) => { const t = clock.elapsedTime; const a = help || isCalm() ? 0 : 1; g.current.position.set(Math.sin(t * 5.1) * 0.42 * a + Math.sin(t * 33) * 0.03 * a, 0.72, Math.cos(t * 4.3) * 0.16 * a + 0.1); g.current.rotation.z = Math.sin(t * 29) * 0.13 * a; });
  const c = mat(help ? '#A83F78' : '#FFC738', { rough: 0.35, side: true });
  return (<group><Box s={[1.9, 0.06, 0.9]} r={0.02} m={M.oak()} position-y={0.69} />{[-0.8, 0.8].map((x) => <Box key={x} s={[0.07, 0.68, 0.6]} m={M.oak()} position={[x, 0.34, 0]} />)}<Blob s={[2.4, 1.3]} />
    <group ref={g} onClick={(e) => { e.stopPropagation(); if (e.delta < 12) grab(); }} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}><Turned m={c} pts={help ? [[0, 0], [0.16, 0], [0.17, 0.26], [0.15, 0.26], [0.145, 0.03]] : [[0, 0], [0.06, 0], [0.08, 0.2], [0.07, 0.2], [0.05, 0.02]]} /><Cyl r={help ? 0.145 : 0.066} h={0.01} m={mat('#7E5538', { rough: 0.2 })} position-y={help ? 0.22 : 0.17} />{(help ? [-1, 1] : [1]).map((s) => <Ring key={s} r={help ? 0.08 : 0.045} t={help ? 0.02 : 0.01} m={c} position={[s * (help ? 0.2 : 0.09), 0.13, 0]} />)}</group></group>);
}
function LostScene({ help, pick, end }) {
  return (<group><Box s={[4.4, 2.6, 0.1]} r={0} m={mat('#E6E1D6', { rough: 0.9 })} position={[0, 1.3, -0.5]} /><Flat s={[4.4, 2]} rotation-x={-H} position={[0, 0.003, 0.45]} m={mat('#D8D2C4', { map: 'speckle', rep: [3, 1.4] })} />{[-1.56, -0.52, 0.52, 1.56].map((x, i) => { const wc = i === 2; const c = help && wc ? '#0F7387' : '#CFC8B8'; return <group key={x} position={[x, 0, -0.42]} onClick={(e) => { e.stopPropagation(); if (e.delta < 6) pick(i); }} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}><Box s={[0.86, 2.06, 0.05]} m={mat('#DAD4C6')} position-y={1.03} />{end && wc && <group position={[0, 0, -0.02]} scale={0.8}><Toilet /></group>}<group position={[-0.38, 0, 0.02]} rotation-y={end && wc ? -1.9 : 0}><Box s={[0.76, 1.98, 0.05]} m={mat(c, { rough: 0.6 })} position={[0.38, 0.99, 0]} /><Ball r={0.028} m={M.chrome()} position={[0.68, 0.98, 0.05]} />{help && wc && <group position={[0.38, 1.42, 0.028]}><Sign k="wc3" bg="#FFFFFF" s={[0.42, 0.42]} draw={(g) => { g.fillStyle = '#0F7387'; g.fillRect(74, 44, 100, 56); g.beginPath(); g.ellipse(128, 138, 66, 34, 0, 0, 7); g.fill(); g.fillRect(104, 160, 48, 52); }} /></group>}</group></group>; })}</group>);
}
export function SensesLab({ lab, colour, onDone }) {
  const [i, setI] = useState(0); const [phase, setPhase] = useState('hard'); const [f, setF] = useState(null); const start = useRef(0); const id = lab.modes[Math.min(i, lab.modes.length - 1)]; const S = SENSES[id]; const end = i >= lab.modes.length; const help = phase === 'help' || phase === 'done'; const mixed = useMixed(S.o, `${i}${phase}`);
  useEffect(() => { start.current = Date.now(); }, [phase, i]); useEffect(() => hush, []);
  const act = (right) => { if (phase === 'hard') { setPhase('felt'); setF(null); } else if (phase === 'help') { setF({ ok: right, text: right ? S.why : 'Look again, you have all the help you need now.', key: key() }); if (right) setPhase('done'); } };
  const next = () => { setF(null); setPhase('hard'); setI(i + 1); if (i + 1 === lab.modes.length) onDone(); };
  const say = () => speak('Would you like your tea now, or later?', 'en', help ? {} : { rate: 1.5 });
  return (
    <Frame view={<div className={`senses ${id} ${help ? 'eased' : ''}`}><LabStage colour={id === 'lost' ? '#E6E1D6' : colour.tint} orbit={false} label={`${S.name}. ${help ? S.help : ''}`} camera={id === 'lost' ? [0, 1.5, 4.6] : id === 'hearing' ? [0, 1.6, 4.4] : [0, 1.5, 2.9]} look={id === 'lost' ? [0, 1.1, 0] : id === 'hearing' ? [0, 1, 0] : [0, 0.85, 0]} width={id === 'lost' ? 4.2 : id === 'hearing' ? 3.4 : 2.1}>
      {id === 'blur' && <BlurScene help={help} />}{id === 'hearing' && <HearingScene help={help} />}{id === 'tremor' && <TremorScene help={help} grab={() => act(true)} />}{id === 'lost' && <LostScene help={help} end={phase === 'done'} pick={(k) => act(k === 2)} />}</LabStage></div>}>
      <Dots n={Math.min(i, lab.modes.length)} total={lab.modes.length} />
      {end ? <Finished text="Small changes in the room, big changes for the person." again={() => setI(0)} /> : <><h3>{S.name}</h3><p>{S.ask}</p>
        {id === 'hearing' && <><p className="heard" lang="en">{help ? '“Would you like your tea now, or later?”' : '“Woul_ you li__ your _ea now, or la_er?”'}</p><button className="link" onClick={say}>Listen to the voice</button></>}
        {(phase === 'hard' || phase === 'help') && (S.o ? <Choices list={mixed} onPick={(o) => act(o.ok)} /> : <button className={`btn ${help ? 'solid big' : 'line'} ${help || isCalm() ? '' : 'jitter'}`} onClick={() => act(true)}>Pick up the cup</button>)}
        {phase === 'felt' && <><p className="lab-sheet">{S.hard}</p><button className="btn solid" onClick={() => setPhase('help')}>{S.help}</button></>}
        {phase === 'done' && <button className="btn solid" onClick={next}>{i + 1 === lab.modes.length ? 'Finish' : 'Next'}</button>}</>}
      <Feedback f={f} />
    </Frame>
  );
}

/* Fire evacuation */
const FIRE = [
  { q: 'Smoke comes from room 3. The resident is standing in the doorway. What do you do first?', o: ['Bring him out of the room, away from the smoke', 'Fetch the extinguisher from the ground floor', 'Take the lift down for help'], why: 'Rescue comes first, as long as you can do it safely.' },
  { q: 'He is out. And now?', o: ['Press the fire alarm and have 112 called', 'Look for the cause of the fire', 'Open the windows'], why: 'Without the alarm nobody else knows. Air from windows feeds the fire.' },
  { q: 'The door of room 3 is still open.', o: ['Close it and leave it closed', 'Leave it open so that the smoke can escape', 'Go back in for his glasses'], why: 'A closed door holds back smoke for several minutes.' },
  { q: 'Three residents are left. Whom do you move first?', o: ['Rooms 2 and 4, next to the fire', 'Room 1, because she walks fastest', 'Whoever is calling loudest'], why: 'Smoke reaches the nearest rooms first.' },
  { q: 'Where do you take them?', o: ['Through the fire door, on the same floor', 'Down in the lift', 'Down the stairs, one after the other'], why: 'Horizontal evacuation: quick, no stairs, and a door that holds back the fire. The lift can stop or fill with smoke.' },
  { q: 'Everybody is behind the fire door.', o: ['Close it, count everyone and tell the fire brigade who is missing', 'Go back to look once more', 'Wedge the door open'], why: 'Counting is the only way to know. Nobody goes back in.' },
];
function FireScene({ step }) {
  const smoke = useRef(); const lamp = useRef(); const small = step >= 3;
  useFrame(({ clock }) => { const t = isCalm() ? 1 : clock.elapsedTime; smoke.current.children.forEach((c, i) => { const k = (t * 0.25 + i / 9) % 1; c.position.set(Math.sin(i * 2.1) * 0.3 + (small ? 0 : k * 0.3), 0.3 + k * 1.1, small ? -0.55 : -0.4 + k * 0.9); c.scale.setScalar(0.5 + k * (small ? 0.4 : 1.1)); }); if (lamp.current) lamp.current.visible = step >= 2 && (isCalm() || Math.sin(t * 6) > 0); });
  const xs = [-2.1, -0.95, 0.2, 1.35]; const wall = mat('#F7F8F5', { rough: 0.85 }); const safe = step >= 5;
  const at = [safe ? [2.75, 0, 0.5] : [xs[0], 0, -0.8], step >= 4 ? [safe ? 3.05 : 1.95, 0, safe ? -0.3 : 0.45] : [xs[1], 0, -0.8], step >= 1 ? [safe ? 3.45 : step >= 4 ? 1.7 : 0.9, 0, safe ? 0.4 : 0.75] : [xs[2], 0, -0.35], step >= 4 ? [safe ? 3.4 : 2.1, 0, safe ? -0.75 : 0.0] : [xs[3], 0, -0.8]];
  const men = [['#8C3A5E', '#E1E4E6', 'bun'], ['#2F69B8', '#C9CDD1', 'short'], ['#1F7F62', '#8B8F96', 'bald'], ['#B9500F', '#F4F6F4', 'bob']];
  return (
    <group position-x={-0.45}>
      <Flat s={[6.4, 2.9]} rotation-x={-H} position={[0.45, 0.003, 0]} m={mat('#E3E8EA', { map: 'speckle', rep: [4, 2] })} /><Box s={[6.4, 1.3, 0.08]} r={0} m={wall} position={[0.45, 0.65, -1.45]} />
      {[-2.7, ...xs.map((x) => x + 0.58)].map((x) => <Box key={x} s={[0.07, 1.3, 1.2]} r={0} m={wall} position={[x, 0.65, -0.85]} />)}
      {xs.map((x, i) => <group key={x}><Box s={[0.36, 1.3, 0.07]} r={0} m={wall} position={[x - 0.37, 0.65, -0.25]} /><Flat s={[0.24, 0.24]} position={[x - 0.37, 0.95, -0.213]} m={labelMat(`rm${i}`, 64, 64, (c) => { c.fillStyle = i === 2 ? '#C42D35' : '#1B2F57'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#FFF'; c.font = '700 46px sans-serif'; c.textAlign = 'center'; c.fillText(String(i + 1), 32, 48); })} /><Glide at={[x - 0.18, 0, -0.22]} turn={[0, i === 2 && step >= 3 ? 0 : -1.5, 0]}><Box s={[0.72, 1.24, 0.04]} m={mat(i === 2 ? '#8C3A5E' : '#C99E6E')} position={[0.36, 0.62, 0]} /></Glide></group>)}
      <group ref={smoke} position={[xs[2], 0, -0.5]}>{Array.from({ length: 9 }, (_, i) => <Ball key={i} r={0.24} seg={14} castShadow={false} m={mat('#5A6472', { opacity: 0.42, rough: 1 })} />)}</group><Ball r={0.16} m={mat('#FF9A1F', { glow: '#FF7A00', glowI: 1.6 })} position={[xs[2], 0.16, -1.1]} scale={[1, 1.5, 1]} /><Ball r={0.1} m={mat('#FFD75A', { glow: '#FFC738', glowI: 1.8 })} position={[xs[2] + 0.05, 0.14, -1.02]} scale={[1, 1.6, 1]} />
      <group position={[2.35, 0, 0]}><Box s={[0.08, 1.3, 0.55]} r={0} m={wall} position={[0, 0.65, 1.15]} /><Box s={[0.08, 1.3, 0.75]} r={0} m={wall} position={[0, 0.65, -1.05]} /><Glide at={[0, 0, 0.88]} turn={[0, step >= 6 ? H : 0.35, 0]}><Box s={[1.5, 1.26, 0.06]} m={mat('#1F7F62', { rough: 0.5 })} position={[0.75, 0.63, 0]} /></Glide></group>
      <group position={[-2.55, 0, 1.0]} rotation-y={0.5}><Box s={[0.75, 1.3, 0.1]} m={M.steel()} position-y={0.65} /><Box s={[0.015, 1.2, 0.11]} m={M.dark()} position-y={0.62} /></group>
      <group position={[2.02, 0.85, -0.2]}><Box s={[0.2, 0.2, 0.06]} m={mat('#C42D35', { rough: 0.4 })} /><Cyl r={0.05} h={0.03} m={M.white()} rotation-x={H} position-z={0.04} /></group><group ref={lamp} visible={false} position={[2.02, 1.1, -0.2]}><Ball r={0.08} m={mat('#FF4A4A', { glow: '#FF2A2A', glowI: 2 })} /></group>
      {men.map(([c, h, s], i) => <Glide key={c} at={at[i]} turn={[0, step >= 4 ? -0.6 : 0.1, 0]} scale={0.62} speed={2.4}><Figure animated pose={step >= 5 ? poses.stand : i === 0 || i === 3 ? pose({ la: [-0.3, 0, 0.3] }) : poses.hold} skin={['#E3B08C', '#C98F68', '#D9A27C', '#8E5A3C'][i]} hair={h} style={s} tunic={c} /></Glide>)}
      <Glide at={[[0.75, 0, 0.55], [0.55, 0, 0.65], [1.9, 0, 0.15], [0.55, 0, 0.35], [1.5, 0, 0.65], [2.65, 0, 0.2], [2.72, 0, 0.35]][step]} turn={[0, [-2.4, -0.4, 2.9, 3.4, 0.9, 1.4, -1.5][step], 0]} scale={0.66} speed={3}><Figure animated pose={step === 2 ? pose({ ra: [-1.4, 0, 0.1], re: [-0.3, 0, 0] }) : poses.help} skin="#C98F68" hair="#3B2A20" style="bun" tunic="#C42D35" /></Glide>
    </group>
  );
}
export function EvacuationLab({ lab, colour, onDone }) {
  const [step, setStep] = useState(0); const [f, setF] = useState(null); const S = FIRE[step]; const mixed = useMixed(S?.o, step);
  const pick = (o) => { if (!o.ok) { setF({ ok: false, text: 'That costs time or puts people in danger. Think again.', key: key() }); return; } setF({ ok: true, text: S.why, key: key() }); setStep(step + 1); if (step + 1 === FIRE.length) onDone(); };
  return (
    <Frame view={<LabStage colour={colour.tint} label={`A corridor with four rooms, a fire in room 3 and a fire door. Step ${step} of 6`} camera={[0.4, 4.3, 5.6]} look={[0.35, 0.35, 0]} width={7.3}><FireScene step={step} /></LabStage>}>
      <Dots n={step} total={FIRE.length} />
      {S ? <><h3>{S.q}</h3><Choices list={mixed} onPick={pick} /></> : <Finished text="Everyone is safe behind the fire door. Read the fire plan of your own centre next." again={() => { setStep(0); setF(null); }} />}
      <Feedback f={f} />
    </Frame>
  );
}

/* Without words */
export function NonverbalLab({ lab, colour, onDone }) {
  const [i, setI] = useState(0); const [read, setRead] = useState(false); const [shown, setShown] = useState(null); const [f, setF] = useState(null); const R = lab.rounds[Math.min(i, lab.rounds.length - 1)]; const end = i >= lab.rounds.length; const mixed = useMixed(R.o, i); const cards = useMemo(() => shuffle(R.pick), [R]);
  const next = () => { setRead(false); setShown(null); setF(null); setI(i + 1); if (i + 1 === lab.rounds.length) onDone(); };
  const show = (p) => { const ok = p === R.pick[0]; setF({ ok, text: ok ? 'He looks at the picture, then at you. You understand each other.' : 'He looks away. That picture says something else.', key: key() }); if (ok) setShown(p); };
  return (
    <Frame view={<div className="lab-talk"><LabStage colour={colour.tint} label={R.say} camera={[0.3, 1.5, 3.7]} look={[0, 1, 0]} width={2.4}><Person k="bruno" stand look={{ ...R.look, mood: shown ? 1 : R.look.mood, pose: shown ? 'stand' : R.look.pose, hair: '#6B3E26', style: 'short', tunic: '#F2B233' }} colour={colour} /></LabStage>{shown && <div className="shown-card"><Picto id={shown} size={104} /></div>}</div>}>
      <Dots n={Math.min(i, lab.rounds.length)} total={lab.rounds.length} />
      {end ? <Finished text="Four conversations, not one word." again={() => setI(0)} /> : !read ? <><h3>What is Bruno telling you?</h3><p>{R.say}</p><Choices list={mixed} onPick={(o) => { setF({ ok: o.ok, text: o.ok ? R.why : 'Look at the hands, the face and the direction together.', key: key() }); if (o.ok) setRead(true); }} /></>
        : <><h3>{R.ask}</h3><div className="picto-row">{cards.map((p) => <button key={p} disabled={Boolean(shown)} aria-label={pictos[p].t[language()]} onClick={() => show(p)}><Picto id={p} size={72} /></button>)}</div>{shown && <button className="btn solid" onClick={next}>{i + 1 === lab.rounds.length ? 'Finish' : 'Next'}</button>}</>}
      <Feedback f={f} />
    </Frame>
  );
}

/* Safe textures */
function Food({ kind }) {
  const m = (c, o) => mat(c, { rough: 0.6, ...o });
  return (<group><Cyl r={0.24} r2={0.27} h={0.03} seg={48} m={mat('#FFFFFF', { rough: 0.2 })} position-y={0.015} /><Ring r={0.265} t={0.01} m={mat('#1B6A9C')} rotation-x={H} position-y={0.03} /><group position-y={0.035}>
    {kind === 'puree' && <><Ball r={0.11} m={m('#E8893A')} position={[-0.08, 0.01, 0.02]} scale={[1, 0.5, 1]} /><Ball r={0.1} m={m('#D8B98A')} position={[0.09, 0.01, -0.04]} scale={[1, 0.5, 1]} /><Ball r={0.07} m={m('#7FA650')} position={[0.05, 0.005, 0.12]} scale={[1, 0.5, 1]} /></>}
    {kind === 'minced' && Array.from({ length: 34 }, (_, i) => <Ball key={i} r={0.017 + (i % 3) * 0.003} seg={10} m={m(i % 4 ? '#8E5A3C' : '#E8893A')} position={[Math.cos(i * 2.4) * Math.sqrt(i) * 0.028, 0.012 + (i % 3) * 0.014, Math.sin(i * 2.4) * Math.sqrt(i) * 0.028]} />)}{kind === 'minced' && <Cyl r={0.17} h={0.012} m={m('#7E4A2C', { rough: 0.15 })} position-y={0.004} />}
    {kind === 'bite' && Array.from({ length: 13 }, (_, i) => <Box key={i} s={[0.055, 0.045, 0.055]} r={0.014} m={m(['#F4EBDD', '#F0C869', '#7FA650'][i % 3])} position={[Math.cos(i * 2.4) * Math.sqrt(i) * 0.047, 0.022, Math.sin(i * 2.4) * Math.sqrt(i) * 0.047]} rotation-y={i} />)}
    {kind === 'regular' && <><Box s={[0.24, 0.045, 0.15]} r={0.022} m={m('#6E3B22')} position={[-0.04, 0.022, 0.04]} rotation-y={0.3} />{[0, 1, 2, 3].map((i) => <Ball key={i} r={0.055} seg={14} m={m(i % 2 ? '#C42D35' : '#4C8B3F')} position={[0.1 - i * 0.05, 0.03, -0.12 + (i % 2) * 0.04]} scale={[1, 0.5, 1]} />)}</>}
    {kind === 'mixed' && <><Cyl r={0.2} h={0.02} m={m('#E0A23C', { rough: 0.12 })} position-y={0.01} />{Array.from({ length: 11 }, (_, i) => <Pill key={i} r={0.014} h={0.04} m={m(i % 2 ? '#F6E6B8' : '#E8893A')} rotation-z={H} rotation-y={i} position={[Math.cos(i * 2.4) * 0.05 * Math.sqrt(i), 0.026, Math.sin(i * 2.4) * 0.05 * Math.sqrt(i)]} />)}</>}</group></group>);
}
export function TextureLab({ lab, colour, onDone }) {
  const [i, setI] = useState(0); const [phase, setPhase] = useState(0); const [f, setF] = useState(null); const R = lab.rounds[Math.min(i, lab.rounds.length - 1)]; const end = i >= lab.rounds.length; const plates = useMemo(() => shuffle(R.plates), [R]); const drinks = useMemo(() => shuffle(R.drinks), [R]); const mixed = useMixed(R.o, i); const good = R.plates[0][0];
  const plate = (k) => { if (phase) return; const ok = R.plates.find((p) => p[0] === k)[2]; setF({ ok, text: ok ? 'That matches the plan.' : k === 'mixed' ? 'Thin liquid with solid pieces is one of the hardest things to swallow.' : 'Read the plan again. This texture is not the one it describes.', key: key() }); if (ok) setPhase(1); };
  const drink = (d) => { setF({ ok: d[2], text: d[2] ? 'Right level. Serve small sips, sitting upright.' : 'Not the level in the plan. Too thin or too thick are both a risk.', key: key() }); if (d[2]) setPhase(2); };
  const next = () => { setF(null); setPhase(0); setI(i + 1); if (i + 1 === lab.rounds.length) onDone(); };
  return (
    <Frame view={<LabStage colour={colour.tint} label={`A table with ${phase ? 'one plate and a glass' : 'three plates'} for ${R.who}`} camera={[0, 2.0, 2.5]} look={[0, 0.78, 0]} width={2.3}>
      <Cyl r={1.05} h={0.05} seg={64} m={M.oak()} position-y={0.7} /><Cyl r={0.09} h={0.68} m={M.white()} position-y={0.34} /><Cyl r={0.45} h={0.04} m={M.white()} position-y={0.02} /><Blob s={[2.6, 2.6]} />
      {plates.map(([k], n) => <Glide key={R.who + k} at={phase ? (k === good ? [-0.14, 0.725, 0.12] : [(n - 1) * 0.62, 0.725, -2.4]) : [(n - 1) * 0.62, 0.725, n === 1 ? 0.2 : 0]} scale={phase && k !== good ? 0 : 1}><group onClick={(e) => { e.stopPropagation(); if (e.delta < 6) plate(k); }} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}><Food kind={k} /></group></Glide>)}
      <Glide at={[0.42, 0.725, -0.12]} scale={phase >= 2 ? 1 : 0}><Turned m={mat('#DCEBF4', { rough: 0.08, opacity: 0.55, side: true })} pts={[[0, 0], [0.055, 0], [0.07, 0.2]]} /><Cyl r={0.055} r2={0.063} h={0.15} m={mat(R.drinks[0][0] === 'thick2' ? '#C9DCE8' : '#8CC4F5', { rough: 0.1, opacity: R.drinks[0][0] === 'thick2' ? 0.95 : 0.6 })} position-y={0.08} /></Glide>
    </LabStage>}>
      <Dots n={Math.min(i, lab.rounds.length)} total={lab.rounds.length} />
      {end ? <Finished text="Three plans, three safe meals." again={() => setI(0)} /> : <><h3>{R.who}</h3><p className="lab-sheet"><strong>Plan. </strong>{R.plan}</p>
        {phase === 0 && <><p>Which plate do you serve?</p><Choices list={plates.map(([k, t]) => ({ k, t }))} onPick={(o) => plate(o.k)} /></>}{phase === 1 && <><p>And to drink?</p><Choices list={drinks.map((d) => ({ d, t: d[1] }))} onPick={(o) => drink(o.d)} /></>}
        {phase === 2 && <><p><strong>{R.ask}</strong></p><Choices list={mixed} onPick={(o) => { setF({ ok: o.ok, text: o.ok ? R.why : 'What would keep the airway safe?', key: key() }); if (o.ok) setPhase(3); }} /></>}{phase === 3 && <button className="btn solid" onClick={next}>{i + 1 === lab.rounds.length ? 'Finish' : 'Next resident'}</button>}</>}
      <Feedback f={f} />
    </Frame>
  );
}
