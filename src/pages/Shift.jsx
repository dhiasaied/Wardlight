import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { areas, residents } from '../data/shift.js';
import { buildShift, maxOf, review, scoreOrder, scoreSbar } from '../learning/shift.js';
import { shuffle } from '../learning/progress.js';
import { isCalm, useStore } from '../learning/store.js';
import { Icon, PageHead, Progress, useTitle } from '../components/ui.jsx';
import { Back, english, EnglishOnly } from '../components/tools.jsx';
import { Guard, HouseCanvas } from '../three/Stage.jsx';
import { createHouse } from '../three/House.jsx';
import { locale } from '../i18n/tr.js';

function Order({ event, onDone }) {
  const [list, setList] = useState(() => shuffle(event.items)); const [done, setDone] = useState(false);
  const move = (i, d) => { const n = [...list]; [n[i], n[i + d]] = [n[i + d], n[i]]; setList(n); };
  return (
    <><ol className="priority">{list.map((x, i) => <li key={x.id} className={done ? (x.r === i + 1 ? 'good' : 'bad') : ''}><b>{i + 1}</b><span>{x.t}</span>{!done && <span className="moves"><button disabled={!i} aria-label={`Move up: ${x.t}`} onClick={() => move(i, -1)}><Icon n="up" /></button><button disabled={i === list.length - 1} aria-label={`Move down: ${x.t}`} onClick={() => move(i, 1)}><Icon n="down" /></button></span>}</li>)}</ol>
      {!done ? <button className="btn solid" onClick={() => setDone(true)}>This is my order</button> : <><p className="lab-sheet" role="status">{event.why}</p><button className="btn solid" onClick={() => onDone(scoreOrder(event, list.map((x) => x.id)))}>Go on</button></>}</>
  );
}
function Choice({ event, onDone }) {
  const list = useMemo(() => shuffle(event.o), [event]); const [p, setP] = useState(null);
  return p ? <><p className={`shift-said s${p.s}`} role="status"><strong>{p.t}</strong>{p.r}</p><button className="btn solid" onClick={() => onDone(p.s)}>Go on</button></> : <ul className="lab-list">{list.map((o) => <li key={o.t}><button onClick={() => setP(o)}>{o.t}</button></li>)}</ul>;
}
function Sbar({ event, onDone }) {
  const parts = useMemo(() => event.parts.map((p) => ({ ...p, mixed: shuffle(p.o) })), [event]); const [a, setA] = useState({}); const [done, setDone] = useState(false);
  return (
    <>{parts.map((p) => <fieldset key={p.k} className="sbar"><legend><b>{p.k}</b>{p.name}</legend>{p.mixed.map((t) => <label key={t} className={`answer ${done && t === p.o[0] ? 'right' : ''} ${done && a[p.k] === t && t !== p.o[0] ? 'wrong' : ''}`}><input type="radio" name={`sbar-${p.k}`} disabled={done} checked={a[p.k] === t} onChange={() => setA({ ...a, [p.k]: t })} />{t}</label>)}</fieldset>)}
      {!done ? <button className="btn solid" disabled={Object.keys(a).length < 4} onClick={() => setDone(true)}>Hand over</button> : <><p className="lab-sheet" role="status">{event.why}</p><button className="btn solid" onClick={() => onDone(scoreSbar(parts.map((p) => a[p.k] === p.o[0])))}>End the shift</button></>}</>
  );
}
function House({ events, i }) {
  const live = useMemo(() => createHouse({ m1: 0.6, m2: 0.6, m3: 0.6, m4: 0.6, m5: 0.6 }), []); const rig = useRef({ t: 0 }); const shots = useMemo(() => ['wide', ...events.map((e) => e.room)], [events]);
  useEffect(() => { const room = events[i]?.room; Object.keys(live.lit).forEach((k) => { if (/^m\d$/.test(k)) live.lit[k] = k === room ? 1 : 0.45; }); live.focus = room || null; live.day = 0.35; const tw = gsap.to(rig.current, { t: i + 1, duration: isCalm() ? 0 : 1.4, ease: 'power2.inOut' }); return () => tw.kill(); }, [i]);
  return <Guard fallback={<img src="/rooms/house.webp" alt="" />}><HouseCanvas live={live} shots={shots} rig={rig} label="The house, seen from the room where you are needed" /></Guard>;
}
export default function Shift() {
  useTitle('Shift'); const shifts = useStore((s) => s.shifts); const add = useStore((s) => s.addShift); const [events, setEvents] = useState(null); const [i, setI] = useState(0); const [log, setLog] = useState([]); const top = useRef();
  const begin = () => { setEvents(buildShift()); setI(0); setLog([]); window.scrollTo(0, 0); };
  const done = (got) => { const l = [...log, { event: events[i], got }]; setLog(l); setI(i + 1); if (i + 1 === events.length) { const v = review(l); add({ percent: v.percent, by: v.by }); } requestAnimationFrame(() => top.current?.focus()); };
  if (!events) return (
    <><PageHead title="Your shift starts at seven" crumb={<Back to="/practice">Practice</Back>}><p>Four residents, one day. You decide what comes first, and things will not go to plan.</p><button className="btn lamp big" onClick={begin}>Start the shift</button></PageHead>
      <section className="band"><div className="wrap"><EnglishOnly /><h2>Your residents</h2><ul className="residents" {...english()}>{residents.map((x, k) => <li key={x.id} style={{ '--c': ['#8C3A5E', '#2F69B8', '#1F7F62', '#B9500F'][k] }}><b>{x.room}</b><strong>{x.name}, {x.age}</strong><span>{x.note}</span></li>)}</ul>
        {shifts.length > 0 && <><h2 className="sub">Your last shifts</h2><ul className="boxes">{shifts.slice(0, 5).map((s) => <li key={s.at}><span>{new Date(s.at).toLocaleDateString(locale(), { day: 'numeric', month: 'long' })}</span><strong>{s.percent} %</strong></li>)}</ul></>}</div></section></>
  );
  const e = events[i]; const v = !e && review(log);
  if (!e) { const weak = Object.entries(v.by).filter(([, x]) => x.max).sort((a, b) => a[1].got / a[1].max - b[1].got / b[1].max)[0]; const to = { safety: 'm5', dignity: 'm10', talk: 'm11', order: 'm12' }[weak[0]]; return (
    <><PageHead title={v.percent >= 80 ? 'A good day’s work' : v.percent >= 55 ? 'Everyone is safe, some things were missed' : 'A hard day'} side={<p className="score"><strong>{v.percent}</strong>%</p>}><p>{v.got} of {v.max} points</p><div className="row"><button className="btn lamp big" onClick={begin}>Another shift</button><Back to={`/courses/${to}`}>A course that would help</Back></div></PageHead>
      <section className="band"><div className="wrap split"><div><h2>Your day</h2><ul className="area-bars">{Object.entries(v.by).filter(([, x]) => x.max).map(([k, x]) => <li key={k}><span>{areas[k]}</span><Progress value={x.got / x.max} label={areas[k]} /><em>{x.got} of {x.max}</em></li>)}</ul></div>
        <ol className="timeline" {...english()}>{log.map(({ event, got }) => <li key={event.id} className={got === maxOf(event) ? 'full' : ''}><b>{event.at}</b><span><strong>{event.title}</strong>{event.kind === 'choice' ? event.o.find((o) => o.s === got).r : event.why}</span><em>{got} of {maxOf(event)}</em></li>)}</ol></div></section></>
  ); }
  return (
    <section className="shift"><div className="shift-view"><House events={events} i={i} /></div>
      <div className="shift-panel" {...english()}><header><b ref={top} tabIndex={-1}>{e.at}</b><Progress value={i / events.length} label="The day" /></header>{e.id.startsWith('s-') && <p className="surprise">Not in the plan</p>}<h1>{e.title}</h1><p>{e.text}</p>
        {e.kind === 'prioritise' && <Order key={e.id} event={e} onDone={done} />}{e.kind === 'choice' && <Choice key={e.id} event={e} onDone={done} />}{e.kind === 'sbar' && <Sbar key={e.id} event={e} onDone={done} />}</div></section>
  );
}
