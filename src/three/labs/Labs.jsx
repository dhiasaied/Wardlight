import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { LabStage } from '../Stage.jsx';
import { M, labelMat, mat } from '../materials.js';
import { Blob, Box, Cyl, Flat, Ring, Tube, Turned } from '../kit.jsx';
import { Figure, pose, poses } from '../Figure.jsx';
import * as F from '../furniture.jsx';
import { inBed } from '../House.jsx';
import { useMonitorMaterial } from '../Monitor.jsx';
import { items as models } from './items.jsx';
import { hazardScenes, lying, sequenceScenes } from './scenes.jsx';
import { Dots, Feedback, Finished, Frame } from './parts.jsx';
import { CasesLab, EvacuationLab, HandsLab, NonverbalLab, PressureLab, SensesLab, TextureLab } from './CareLabs.jsx';
import { cprRate, shuffle } from '../../learning/progress.js';
import { isCalm } from '../../learning/store.js';

const H = Math.PI / 2;

/* 1. Sorting */
function Bin({ bin, x, onPick, open }) {
  const lid = useRef();
  useFrame((_, dt) => { lid.current.rotation.x = THREE.MathUtils.damp(lid.current.rotation.x, open ? -1.7 : -0.35, 7, Math.min(dt, 0.05)); });
  return (
    <group position={[x, 0, -0.45]} onClick={(e) => { e.stopPropagation(); if (e.delta < 6) onPick(bin.id); }} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
      <Blob s={[1.2, 0.95]} /><Box s={[0.86, 0.72, 0.6]} r={0.05} m={M.plastic(bin.color)} position-y={0.37} /><Box s={[0.74, 0.02, 0.48]} r={0} m={M.rubber()} position-y={0.728} />
      <group ref={lid} position={[0, 0.75, -0.3]} rotation-x={-0.35}><Box s={[0.9, 0.05, 0.64]} r={0.022} m={M.plastic(bin.color)} position={[0, 0, 0.32]} /></group>
      <Flat s={[0.72, 0.36]} position={[0, 0.4, 0.302]} m={labelMat(`bin${bin.id}${bin.label}`, 432, 216, (c) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 432, 216); c.fillStyle = '#13213F'; c.textAlign = 'center'; c.font = '700 48px "Familjen Grotesk Variable", sans-serif'; const words = bin.label.split(' '); const lines = ['']; for (const w of words) { const t = `${lines.at(-1)} ${w}`.trim(); if (c.measureText(t).width > 390 && lines.at(-1)) lines.push(w); else lines[lines.length - 1] = t; } lines.forEach((t, i) => c.fillText(t, 216, 124 + (i - (lines.length - 1) / 2) * 54)); })} />
    </group>
  );
}
function SortItem({ model, fly, onLanded, x }) {
  const g = useRef(); const Model = models[model];
  useFrame((_, dt) => { if (!fly) g.current.rotation.y += Math.min(dt, 0.05) * 0.7; });
  useEffect(() => {
    if (isCalm()) return undefined;
    const t = gsap.from(g.current.position, { y: 1.6, duration: 0.6, ease: 'bounce.out' }); return () => t.kill();
  }, []);
  useEffect(() => {
    if (!fly) return undefined;
    if (isCalm()) { onLanded(); return undefined; }
    const p = g.current.position;
    const t = gsap.timeline({ onComplete: onLanded }).to(p, { x, z: -0.45, duration: 0.6, ease: 'power1.inOut' }, 0).to(p, { y: 1.55, duration: 0.3, ease: 'power2.out' }, 0).to(p, { y: 0.55, duration: 0.32, ease: 'power2.in' }, 0.3).to(g.current.scale, { x: 0.4, y: 0.4, z: 0.4, duration: 0.2 }, 0.45);
    return () => t.kill();
  }, [fly]);
  return <group ref={g} position={[0, 0.32, 0.72]}><Model /></group>;
}
function SortLab({ lab, colour, onDone }) {
  const [round, setRound] = useState(0); const list = useMemo(() => shuffle(lab.items), [lab, round]);
  const [i, setI] = useState(0); const [fly, setFly] = useState(null); const [f, setF] = useState(null);
  const item = list[i]; const gap = lab.bins.length > 2 ? 1.12 : 1.3; const at = (k) => (k - (lab.bins.length - 1) / 2) * gap;
  const pick = useCallback((bin) => {
    if (!item || fly) return;
    const ok = bin === item.bin; setF({ ok, text: ok ? item.why : `Think about it again: ${item.label.toLowerCase()}.`, key: Date.now() });
    if (ok) setFly(bin);
  }, [item, fly]);
  const landed = useCallback(() => { setFly(null); setI(i + 1); if (i + 1 === list.length) onDone(); }, [list, i]);
  return (
    <Frame view={<LabStage colour={colour.tint} label={`A table with ${item ? item.label : 'all items sorted'} and ${lab.bins.length} containers`} camera={[0, 2.45, 4.45]} look={[0, 0.55, 0]} width={3.7}>
      {lab.bins.map((b, k) => <Bin key={b.id} bin={b} x={at(k)} onPick={pick} open={fly === b.id} />)}
      <Cyl r={0.36} h={0.3} seg={56} m={M.white()} position={[0, 0.15, 0.72]} /><Cyl r={0.38} h={0.03} seg={56} m={mat(colour.solid)} position={[0, 0.3, 0.72]} /><Blob s={[1.1, 1.1]} position={[0, 0.004, 0.72]} />
      {item && <SortItem key={item.id + round} model={item.model} fly={fly} onLanded={landed} x={fly ? at(lab.bins.findIndex((b) => b.id === fly)) : 0} />}
    </LabStage>}>
      <Dots n={Math.min(i, list.length)} total={list.length} />
      {lab.sheet && <div className="lab-sheet"><strong>{lab.sheet[0]}</strong><ul>{lab.sheet.slice(1).map((s) => <li key={s}>{s}</li>)}</ul></div>}
      {item ? <><h3>{item.label}</h3><div className="lab-choices">{lab.bins.map((b) => <button key={b.id} className="btn bin" style={{ '--c': b.color }} disabled={Boolean(fly)} onClick={() => pick(b.id)}>{b.label}</button>)}</div></> : <Finished text="Everything is where it belongs." again={() => { setI(0); setF(null); setRound(round + 1); }} />}
      <Feedback f={f} />
    </Frame>
  );
}

/* 2. Room check */
function HazardLab({ lab, colour, onDone }) {
  const [fixed, setFixed] = useState([]); const [fine, setFine] = useState([]); const [f, setF] = useState(null);
  const names = useMemo(() => shuffle(lab.items), [lab]); const total = lab.items.filter((x) => x.bad).length; const Scene = hazardScenes[lab.scene];
  const pick = (id) => {
    const it = lab.items.find((x) => x.id === id); if (!it || fixed.includes(id)) return;
    setF({ ok: it.bad, text: it.why, key: Date.now() });
    if (!it.bad) { setFine([...new Set([...fine, id])]); return; }
    const next = [...fixed, id]; setFixed(next); if (next.length === total) onDone();
  };
  return (
    <Frame view={<LabStage colour={colour.tint} label={`${lab.title}. Click the things that need fixing.`} camera={[0.2, 2.5, 6.2]} look={[0, 0.95, -0.3]} width={5.3}><Scene fixed={fixed} pick={pick} /></LabStage>}>
      <Dots n={fixed.length} total={total} />
      <p className="lab-hint">Click things in the room, or choose from the list.</p>
      <ul className="lab-list">{names.map((it) => <li key={it.id}><button onClick={() => pick(it.id)} disabled={fixed.includes(it.id)} className={fixed.includes(it.id) ? 'done' : fine.includes(it.id) ? 'fine' : ''}>{it.label}{fixed.includes(it.id) && <span>{lab.type === 'adapt' ? 'Done' : 'Fixed'}</span>}{fine.includes(it.id) && <span>Fine as it is</span>}</button></li>)}</ul>
      {fixed.length === total && <Finished text={lab.type === 'adapt' ? 'She can come home.' : 'The room is ready.'} again={() => { setFixed([]); setFine([]); setF(null); }} />}
      <Feedback f={f} />
    </Frame>
  );
}

/* 3. Step by step */
function SequenceLab({ lab, colour, onDone }) {
  const [step, setStep] = useState(0); const [f, setF] = useState(null); const mixed = useMemo(() => shuffle(lab.steps), [lab]); const { Scene, camera, look, width } = sequenceScenes[lab.scene];
  const pick = (s) => {
    if (s !== lab.steps[step]) { setF({ ok: false, text: 'Something has to happen before that.', key: Date.now() }); return; }
    setF({ ok: true, text: s.why, key: Date.now() }); setStep(step + 1); if (step + 1 === lab.steps.length) onDone();
  };
  return (
    <Frame view={<LabStage colour={colour.tint} label={`${lab.title}. ${step ? `Now: ${lab.steps[step - 1].t}` : 'Before the first step'}`} camera={camera} look={look} width={width}><Scene step={step} /></LabStage>}>
      <Dots n={step} total={lab.steps.length} />
      {step > 0 && <ol className="lab-order">{lab.steps.slice(0, step).map((s) => <li key={s.t}>{s.t}</li>)}</ol>}
      {step < lab.steps.length ? <><h3>What comes {step ? 'next' : 'first'}?</h3><ul className="lab-list">{mixed.filter((s) => lab.steps.indexOf(s) >= step).map((s) => <li key={s.t}><button onClick={() => pick(s)}>{s.t}</button></li>)}</ul></> : <Finished text="Every step in order." again={() => { setStep(0); setF(null); }} />}
      <Feedback f={f} />
    </Frame>
  );
}

/* 4. Adjustable bed */
function Protractor({ live, range }) {
  const arm = useRef(); const R = 1.12;
  useFrame((_, dt) => { arm.current.rotation.z = THREE.MathUtils.damp(arm.current.rotation.z, (-live.current.back * Math.PI) / 180, 5, Math.min(dt, 0.05)); });
  return (
    <group position={[-0.13, 0.6, 0.62]}>
      {Array.from({ length: 10 }, (_, i) => { const a = Math.PI - (i * Math.PI) / 18; return <Box key={i} s={[i % 3 ? 0.05 : 0.1, 0.012, 0.012]} r={0} m={M.dark()} position={[Math.cos(a) * R, Math.sin(a) * R, 0]} rotation-z={a} />; })}
      <group ref={arm} rotation-z={(-live.current.back * Math.PI) / 180}><Box s={[R - 0.04, 0.016, 0.016]} r={0} m={mat('#C42D35')} position={[-R / 2, 0, 0]} /></group><Cyl r={0.035} h={0.03} m={mat('#C42D35')} rotation-x={H} />
    </group>
  );
}
export function BedLab({ lab, colour, onDone }) {
  const live = useRef({ back: 20, height: 0.42 }); const [back, setBack] = useState(20); const [i, setI] = useState(0); const [f, setF] = useState(null); const task = lab.tasks[i];
  const move = (v) => { live.current.back = v; setBack(v); setF(null); };
  const p = useMemo(() => inBed(back), [back]);
  const check = () => {
    const [lo, hi] = task.back; const ok = back >= lo && back <= hi; setF({ ok, text: ok ? task.ok : back < lo ? task.low : task.high, key: Date.now() });
    if (ok) { setI(i + 1); if (i + 1 === lab.tasks.length) onDone(); }
  };
  const name = back <= 8 ? 'Supine' : back < 30 ? 'Low Fowler' : back <= 45 ? 'Semi-Fowler' : back < 60 ? 'Fowler' : 'High Fowler';
  return (
    <Frame view={<LabStage colour={colour.tint} label={`A resident in an adjustable bed, backrest at ${back} degrees`} camera={[0.5, 1.75, 4.5]} look={[-0.05, 0.82, 0]} width={3.4}>
      <F.Bed live={live} rails={false} blanket={colour.solid}><group rotation-y={H} position={[-0.1, 0, 0]}><Figure pose={p} animated breathe barefoot skin="#D9A27C" hair="#E1E4E6" style="bob" tunic="#FFFFFF" /></group></F.Bed><Protractor live={live} />
      <group position={[-1.55, 0, -0.35]}><F.Nightstand><F.TableLamp /></F.Nightstand></group>
    </LabStage>}>
      <Dots n={i} total={lab.tasks.length} />
      {task ? <h3>{task.say}</h3> : <Finished text="Three requests, three correct positions." again={() => { setI(0); setF(null); }} />}
      <div className="lab-range"><label htmlFor="back">Backrest <output>{back}°</output><span>{name}</span></label><input id="back" type="range" min="0" max="90" step="1" value={back} onChange={(e) => move(Number(e.target.value))} /></div>
      {task && <button className="btn solid" onClick={check}>Check position</button>}
      <Feedback f={f} />
    </Frame>
  );
}

/* 5. Vital signs */
function VitalsScene({ v, who }) {
  const screen = useMonitorMaterial(v); const ill = v.t > 38;
  return (<group><group position={[0.55, 0, -0.1]} rotation-y={-0.18} scale={1.12}><F.VitalsMonitor material={screen} /></group><group position={[-0.72, 0, 0]} rotation-y={0.35}><F.Armchair c="#8C3A5E" /><Figure key={who} animated breathe pose={pose({ ...poses.sit, at: [0, 0.6, 0.02], head: [ill ? 0.3 : 0, 0, ill ? 0.12 : 0] })} skin={ill ? '#DB8E74' : '#D9A27C'} hair="#D9DDE0" style={/Andr|Juli/.test(who) ? 'short' : 'bob'} tunic="#D3E3F6" legs="#46566B" mood={ill ? 0 : 0.8} /></group></group>);
}
function VitalsLab({ lab, colour, onDone }) {
  const [i, setI] = useState(0); const [f, setF] = useState(null); const [answered, setAnswered] = useState(false); const c = lab.cases[Math.min(i, lab.cases.length - 1)]; const end = i >= lab.cases.length;
  const choose = (call) => { const ok = call === c.call; setF({ ok, text: c.why, key: Date.now() }); setAnswered(ok); };
  const next = () => { setF(null); setAnswered(false); setI(i + 1); if (i + 1 === lab.cases.length) onDone(); };
  return (
    <Frame view={<LabStage colour={colour.tint} label={`Monitor for ${c.name}: pulse ${c.v.hr}, oxygen ${c.v.spo2} percent, breathing ${c.v.rr}, blood pressure ${c.v.bp}, temperature ${c.v.t}`} camera={[0.1, 1.6, 3.9]} look={[0, 1.0, 0]} width={2.7}><VitalsScene v={c.v} who={c.name} /></LabStage>}>
      <Dots n={Math.min(i, lab.cases.length)} total={lab.cases.length} />
      {end ? <Finished text="The round is finished and the record is up to date." again={() => setI(0)} /> : <>
        <h3>{c.name}</h3><p>{c.note}</p>
        <dl className="lab-vitals"><div><dt>Pulse</dt><dd>{c.v.hr}/min</dd></div><div><dt>Oxygen</dt><dd>{c.v.spo2} %</dd></div><div><dt>Breathing</dt><dd>{c.v.rr}/min</dd></div><div><dt>Pressure</dt><dd>{c.v.bp}</dd></div><div><dt>Temperature</dt><dd>{c.v.t.toFixed(1)} °C</dd></div></dl>
        {answered ? <button className="btn solid" onClick={next}>{i + 1 === lab.cases.length ? 'Finish the round' : 'Next resident'}</button> : <div className="lab-choices"><button className="btn bin" style={{ '--c': '#1F7F62' }} onClick={() => choose(false)}>Record it</button><button className="btn bin" style={{ '--c': '#C42D35' }} onClick={() => choose(true)}>Call the nurse now</button></div>}</>}
      <Feedback f={f} />
    </Frame>
  );
}

/* 6. Conversation */
function DialogueLab({ lab, colour, onDone }) {
  const [i, setI] = useState(0); const [score, setScore] = useState(0); const [said, setSaid] = useState(null); const who = lab.person; const step = lab.steps[i]; const max = lab.steps.length * 2; const good = score >= max - 2;
  const options = useMemo(() => lab.steps.map((s) => shuffle(s.o)), [lab]);
  const mood = said ? said.s / 2 : 0.5; const lamp = 0.15 + (score / max) * 0.85;
  const next = () => { setSaid(null); setI(i + 1); if (i + 1 === lab.steps.length && good) onDone(); };
  const p = pose({ ...(mood > 0.7 || !said ? poses.talk : poses.sit), at: [0, 0.6, 0.02], head: [mood < 0.3 ? 0.28 : 0, mood < 0.3 ? 0.4 : 0, mood > 0.7 ? 0.08 : 0] });
  return (
    <Frame view={<div className="lab-talk"><LabStage colour={colour.tint} label={`${who.name} sitting in an armchair`} camera={[0.35, 1.45, 3.1]} look={[0.1, 0.98, 0]} width={2}>
      <group rotation-y={0.12}><F.Armchair c={colour.solid} /><Figure animated breathe speed={3} pose={p} skin={who.skin} hair={who.hair} style={who.style} glasses={who.glasses} tunic={who.tunic === colour.solid ? '#F2B233' : who.tunic} legs="#46566B" mood={mood} /></group>
      <group position={[0.95, 0, -0.3]}><F.Nightstand /><group position-y={0.56}><Turned m={M.white()} pts={[[0, 0], [0.08, 0], [0.08, 0.015], [0.03, 0.04], [0.045, 0.1], [0.02, 0.17], [0.012, 0.24]]} /><Shade v={lamp} /></group></group>
      <group position={[-0.95, 0, -0.45]}><F.Plant s={1.15} pot={colour.solid} /></group>
    </LabStage>{(step || said) && <blockquote key={`${i}${Boolean(said)}`} className="lab-say"><cite>{who.name}</cite>{said ? said.r : step.say}</blockquote>}</div>}>
      <p className="lab-count">Trust <strong>{score}</strong> of {max}</p>
      {!step ? (good ? <Finished text={`${who.name.replace('Nurse Vidal', 'The nurse')} felt heard.`} again={() => { setI(0); setScore(0); }} /> : <div className="lab-finished"><p><strong>The conversation closed early.</strong> Try again and look for the reply that asks, or that repeats what you heard.</p><button className="btn solid" onClick={() => { setI(0); setScore(0); }}>Start again</button></div>)
        : said ? <><p className="lab-you">You said: “{said.t}”</p><Feedback f={{ ok: said.s === 2, text: said.s === 2 ? 'Specific, and it leaves room for the other person.' : said.s === 1 ? 'It does no harm, but it misses the point.' : 'That closes the conversation.', key: i }} /><button className="btn solid" onClick={next}>Continue</button></>
          : <><h3>What do you say?</h3><ul className="lab-list">{options[i].map((o) => <li key={o.t}><button onClick={() => { setSaid(o); setScore(score + o.s); }}>{o.t}</button></li>)}</ul></>}
    </Frame>
  );
}
function Shade({ v }) {
  const m = useMemo(() => new THREE.MeshStandardMaterial({ color: '#F6E6C2', emissive: '#FFC04A', side: THREE.DoubleSide }), []); const l = useRef();
  useFrame((_, dt) => { m.emissiveIntensity = THREE.MathUtils.damp(m.emissiveIntensity, v, 4, Math.min(dt, 0.05)); l.current.intensity = m.emissiveIntensity * 2.4; });
  return <group><Turned m={m} pts={[[0.13, 0.2], [0.085, 0.38]]} /><pointLight ref={l} position={[0, 0.35, 0.2]} color="#FFC96B" distance={3} decay={1.3} /></group>;
}

/* 7. CPR trainer */
function CprScene({ push }) {
  const g = useRef(); const chest = useRef();
  useFrame((_, dt) => { push.current = Math.max(0, push.current - Math.min(dt, 0.05) * 5.5); const k = Math.sin(Math.min(1, push.current) * Math.PI); g.current.position.y = 0.05 - k * 0.055; chest.current.position.y = 0.3 - k * 0.05; });
  const c = mat('#C42D35', { rough: 0.4 });
  return (<group><F.Mat s={[2.5, 1.1]} c="#2F69B8" /><group position-y={0.05}><Figure pose={lying({ head: [-0.2, 0, 0] })} skin="#D9A27C" hair="#46566B" tunic="#F4F6F4" legs="#46566B" /></group><group ref={chest} position={[-0.3, 0.3, 0]}><Ring r={0.11} t={0.008} m={c} rotation-x={H} /></group><group ref={g}><Figure pose={poses.kneelPush} position={[-0.3, 0, -0.62]} skin="#8E5A3C" hair="#1E1613" style="bun" tunic="#C42D35" /></group><group position={[0.95, 0.05, 0.75]} rotation-y={-0.4}><F.AED open={{ current: true }} /></group></group>);
}
function CprLab({ lab, colour, onDone }) {
  const push = useRef(0); const times = useRef([]); const [n, setN] = useState(0); const [rate, setRate] = useState(0); const [good, setGood] = useState(0); const [end, setEnd] = useState(null); const [beep, setBeep] = useState(false); const [watch, setWatch] = useState(false); const audio = useRef(); const goal = 30;
  const press = useCallback(() => {
    if (end) return; push.current = 1; const now = performance.now(); if (times.current.length && now - times.current.at(-1) > 2500) times.current = [];
    times.current.push(now); const r = cprRate(times.current); setRate(r); const inside = r >= 100 && r <= 120; const g = good + (inside ? 1 : 0); setGood(g); setN(n + 1);
    if (n + 1 === goal) { const ok = g >= 15; setEnd(ok ? 'ok' : 'again'); if (ok) onDone(); }
  }, [n, good, end]);
  useEffect(() => { const k = (e) => { if (e.code === 'Space' && !e.repeat && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && (e.target.tagName !== 'BUTTON' || e.target.dataset.cpr)) { e.preventDefault(); press(); } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [press]);
  useEffect(() => {
    if (!beep && !watch) return undefined; let ticks = 0;
    if (beep && !audio.current) audio.current = new AudioContext();
    const t = setInterval(() => {
      if (beep) { const a = audio.current; const o = a.createOscillator(); const g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(0.12, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.07); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + 0.08); }
      if (watch) { push.current = 1; setRate(110); ticks += 1; setN(ticks); if (ticks === goal) { setWatch(false); setEnd('ok'); onDone(); } }
    }, 60000 / 110);
    return () => clearInterval(t);
  }, [beep, watch]);
  useEffect(() => () => audio.current?.close(), []);
  const reset = () => { times.current = []; setN(0); setRate(0); setGood(0); setEnd(null); };
  const a = -90 + (Math.min(180, Math.max(40, rate || 40)) - 40) * (180 / 140); const arc = (from, to, r = 80) => { const q = (v) => { const t = Math.PI - ((v - 40) / 140) * Math.PI; return `${100 + Math.cos(t) * r} ${100 - Math.sin(t) * r}`; }; return `M ${q(from)} A ${r} ${r} 0 0 1 ${q(to)}`; };
  return (
    <Frame view={<LabStage colour={colour.tint} label="A caregiver giving chest compressions" camera={[0.7, 1.75, 3.7]} look={[-0.1, 0.55, 0]} width={3} orbit><CprScene push={push} /></LabStage>}>
      <Dots n={n} total={goal} />
      <svg className="gauge" viewBox="0 0 200 116" role="img" aria-label={`Rate ${rate} a minute`}><path d={arc(40, 180)} /><path className="in" d={arc(100, 120)} /><line x1="100" y1="100" x2="100" y2="34" style={{ transform: `rotate(${a}deg)` }} /><circle cx="100" cy="100" r="7" /></svg>
      <p className="lab-rate"><strong>{rate || '–'}</strong> a minute <span>{!rate ? 'Press at a steady pace' : rate < 100 ? 'Faster' : rate > 120 ? 'Slower' : 'Hold that'}</span></p>
      {end ? (end === 'ok' ? <Finished text="Thirty compressions. In real life, two breaths follow, or you simply keep going." again={reset} /> : <div className="lab-finished"><p><strong>Thirty given, but the pace drifted.</strong> {good} were inside 100 to 120. Turn on the beep and try again.</p><button className="btn solid" onClick={reset}>Try again</button></div>) : <button data-cpr="1" className="btn solid push" disabled={watch} onPointerDown={press} onClick={(e) => { if (e.detail === 0) press(); }}>Press</button>}
      <div className="lab-extras"><button className="link" aria-pressed={beep} onClick={() => setBeep(!beep)}>{beep ? 'Stop the beep' : 'Play a 110 beat'}</button>{!end && <button className="link" onClick={() => { reset(); setWatch(true); }} disabled={watch}>Can’t press in time? Follow a demonstration</button>}</div>
    </Frame>
  );
}

const kinds = { sort: SortLab, hazard: HazardLab, sequence: SequenceLab, bed: BedLab, vitals: VitalsLab, dialogue: DialogueLab, cpr: CprLab, hands: HandsLab, pressure: PressureLab, cases: CasesLab, senses: SensesLab, adapt: HazardLab, evacuation: EvacuationLab, nonverbal: NonverbalLab, texture: TextureLab };
export default function Lab({ lab, colour, onDone = () => {} }) { const L = kinds[lab.type]; return <L lab={lab} colour={colour} onDone={onDone} />; }
