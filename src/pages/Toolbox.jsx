import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { activities, cards, checklists, handovers, life, themes } from '../data/toolbox.js';
import { phraseGroups, phrases } from '../data/phrases.js';
import { pictoGroups, pictos } from '../data/pictos.js';
import { shuffle } from '../learning/progress.js';
import { useStore } from '../learning/store.js';
import { left, nextSide, turned } from '../learning/care.js';
import { speak, useVoice } from '../learning/speech.js';
import { Icon, PageHead, Tabs, useTitle } from '../components/ui.jsx';
import { Back, Copy, Hub, Listen, PrintButton } from '../components/tools.jsx';
import Picto from '../components/Picto.jsx';
import { LANGS, locale, tr } from '../i18n/tr.js';
import NotFound from './NotFound.jsx';

const time = (t) => new Date(t).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' });
function Cards() {
  const [id, setId] = useState('choking'); const c = cards.find((x) => x.id === id); const ref = useRef();
  return (
    <div className="split pocket"><ul className="card-list">{cards.map((x) => <li key={x.id}><button aria-pressed={x.id === id} style={{ '--c': x.c }} onClick={() => setId(x.id)}>{x.t}</button></li>)}</ul>
      <div><article className="reflex" ref={ref} style={{ '--c': c.c }}><header><h2>{c.t}</h2><b translate="no">112</b></header><p className="signs">{c.sign}</p><ol>{c.steps.map((s) => <li key={s}><span>{s}</span></li>)}</ol><p className="never">{c.never}</p><p className="small">Wardlight. For learning. Follow the protocol of your centre.</p></article>
        <div className="row under"><PrintButton of={ref} /><Listen lang={useStore.getState().lang} text={[c.t, c.sign, ...c.steps, c.never].map(tr).join('. ')} /></div></div></div>
  );
}
function Checks() {
  const [id, setId] = useState('morning'); const l = checklists.find((x) => x.id === id); const [on, setOn] = useState({}); const ref = useRef(); const n = l.items.filter((_, i) => on[id + i]).length;
  return (
    <><Tabs label="Checklists" value={id} onChange={setId} tabs={checklists.map((x) => [x.id, x.t])} />
      <div className="tool-sheet" ref={ref} key={id}><h2>{l.t}</h2><ul className="checks">{l.items.map((t, i) => <li key={t}><label><input type="checkbox" checked={Boolean(on[id + i])} onChange={() => setOn({ ...on, [id + i]: !on[id + i] })} />{t}</label></li>)}</ul></div>
      <div className="row under"><PrintButton of={ref} /><button className="btn line" disabled={!n} onClick={() => setOn(Object.fromEntries(Object.entries(on).filter(([k]) => !k.startsWith(id))))}>Clear the ticks</button><span className="meta" role="status">{n} of {l.items.length} done</span></div></>
  );
}
const SIDES = { left: 'Left side', back: 'On the back', right: 'Right side' };
function Turning() {
  const { timers, setTimers } = useStore(); const [room, setRoom] = useState(''); const [min, setMin] = useState(120); const [side, setSide] = useState('back'); const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const add = (e) => { e.preventDefault(); setTimers([...timers, { id: Math.random().toString(36).slice(2, 8), room: room.trim().slice(0, 20), min, side, at: Date.now() }]); setRoom(''); };
  return (
    <div className="split wide-left"><div>{timers.length ? <ul className="timers">{timers.map((t) => { const s = left(t, now); const late = s <= 0; const abs = Math.abs(s); return (
      <li key={t.id} className={late ? 'late' : ''}><div className="dial" style={{ '--v': Math.max(0, Math.min(1, s / (t.min * 60))) }} aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" /><circle cx="50" cy="50" r="42" pathLength="1" /></svg></div>
        <div><h3>{t.room}</h3><p>{SIDES[t.side]}</p><p className="clock"><bdi>{late && '+'}{Math.floor(abs / 3600)}:{String(Math.floor(abs / 60) % 60).padStart(2, '0')}:{String(abs % 60).padStart(2, '0')}</bdi></p><p className="meta">{late ? 'Turning is due now' : `Turn at ${time(t.at + t.min * 60000)}`}</p></div>
        <div className="timer-acts"><button className="btn solid" onClick={() => setTimers(timers.map((x) => (x.id === t.id ? turned(x, Date.now()) : x)))}>{{ left: 'Turned to the left', back: 'Turned onto the back', right: 'Turned to the right' }[nextSide(t)]}</button><button className="link" onClick={() => setTimers(timers.filter((x) => x.id !== t.id))}>Remove</button></div></li>); })}</ul> : <p className="empty">No timer yet. Add the first room.</p>}</div>
      <form className="card" onSubmit={add}><h2>New timer</h2><label className="field">Room<input value={room} maxLength={20} placeholder="Room 4" onChange={(e) => setRoom(e.target.value)} /></label><p className="meta">Write the room, never the name.</p><label className="field">Turn every<select value={min} onChange={(e) => setMin(Number(e.target.value))}>{[[60, '1 hour'], [120, '2 hours'], [180, '3 hours'], [240, '4 hours']].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label><label className="field">Position now<select value={side} onChange={(e) => setSide(e.target.value)}>{Object.entries(SIDES).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label><button className="btn solid" disabled={!room.trim()}>Start</button><p className="meta">The care plan decides how often. Wardlight must stay open for the reminder.</p></form></div>
  );
}
const DRINKS = [['Glass of water', 200], ['Cup of tea or coffee', 150], ['Bowl of soup', 250], ['Yoghurt or jelly', 100]];
function Fluids() {
  const [list, setList] = useState([]); const [ml, setMl] = useState(''); const [what, setWhat] = useState('in'); const [goal, setGoal] = useState(''); const ref = useRef(); const sum = (k) => list.filter((x) => x.k === k).reduce((n, x) => n + x.ml, 0); const i = sum('in'); const o = sum('out');
  const add = (k, name, v) => setList((l) => [...l, { id: Math.random(), k, name, ml: v, at: Date.now() }]); const g = Number(goal);
  return (
    <div className="split wide-left"><div><div className="tool-sheet" ref={ref}><h2>Fluid balance</h2><dl className="totals"><div><dt>In</dt><dd>{i} ml</dd></div><div><dt>Out</dt><dd>{o} ml</dd></div><div><dt>Balance</dt><dd><bdi>{i - o > 0 ? '+' : ''}{i - o} ml</bdi></dd></div>{g > 0 && <div><dt>Still to drink</dt><dd>{Math.max(0, g - i)} ml</dd></div>}</dl>
      {list.length ? <div className="table-wrap"><table><thead><tr><th>Time</th><th>What</th><th>In</th><th>Out</th><th className="no-print"><span className="sr">Remove</span></th></tr></thead><tbody>{list.map((x) => <tr key={x.id}><td>{time(x.at)}</td><td>{x.name}</td><td>{x.k === 'in' ? `${x.ml} ml` : ''}</td><td>{x.k === 'out' ? `${x.ml} ml` : ''}</td><td className="no-print"><button className="link" onClick={() => setList(list.filter((y) => y.id !== x.id))}><Icon n="trash" s={18} /><span className="sr">Remove</span></button></td></tr>)}</tbody></table></div> : <p className="empty">Nothing noted yet.</p>}</div><div className="row under"><PrintButton of={ref} /><button className="btn line" disabled={!list.length} onClick={() => setList([])}>Clear</button><span className="meta">This list is gone when you leave the page.</span></div></div>
      <div className="card"><h2>Add</h2><div className="quick">{DRINKS.map(([t, v]) => <button key={t} className="btn line" onClick={() => add('in', t, v)}>{t}, {v} ml</button>)}</div>
        <form onSubmit={(e) => { e.preventDefault(); const v = Math.round(Number(ml)); if (v > 0) { add(what, what === 'in' ? 'Other drink' : 'Urine, vomit or drain', v); setMl(''); } }}><label className="field">Direction<select value={what} onChange={(e) => setWhat(e.target.value)}><option value="in">In</option><option value="out">Out</option></select></label><label className="field">Amount in ml<input type="number" min="1" max="5000" inputMode="numeric" value={ml} onChange={(e) => setMl(e.target.value)} /></label><button className="btn solid" disabled={!(Number(ml) > 0)}>Add</button></form>
        <label className="field">Target set by the nurse, in ml<input type="number" min="0" max="5000" inputMode="numeric" value={goal} onChange={(e) => setGoal(e.target.value)} /></label></div></div>
  );
}
function Handover() {
  const [id, setId] = useState('sbar'); const h = handovers.find((x) => x.id === id); const [v, setV] = useState({}); const ref = useRef();
  return (
    <><Tabs label="Templates" value={id} onChange={setId} tabs={handovers.map((x) => [x.id, x.t])} /><p className="lead-p">{h.d} Nothing you write here is saved.</p>
      <div className="tool-sheet" ref={ref} key={id}><h2>{h.t}</h2>{h.f.map(([t, d]) => <label key={t} className="field">{t}<textarea rows="3" placeholder={d} value={v[id + t] || ''} onChange={(e) => setV({ ...v, [id + t]: e.target.value })} /></label>)}</div>
      <div className="row under"><PrintButton of={ref} /><Copy text={() => h.f.map(([t]) => `${tr(t)}: ${v[id + t] || ''}`).join('\n')} /></div></>
  );
}
function Emergency() {
  const say = ['Where you are: street, number, floor, entrance', 'What has happened, in one sentence', 'How many people are hurt', 'How they are: awake, breathing, bleeding', 'Wait for questions. The operator ends the call.'];
  return (
    <div className="split sos"><div><a className="sos-call" href="tel:112"><b translate="no">112</b><span>Call now</span></a><p className="meta">On a phone this starts the call. 112 works throughout the European Union, free of charge. In other countries, check your local number.</p></div>
      <div><h2>What to say</h2><ol className="say-list">{say.map((s) => <li key={s}><span>{s}</span></li>)}</ol><div className="row"><Link className="btn solid" to="/toolbox/cards">Open the reflex cards</Link></div></div></div>
  );
}
function Activities() {
  const [theme, setTheme] = useState('music'); const [min, setMin] = useState(30); const [level, setLevel] = useState(2); const [k, setK] = useState(0); const ref = useRef();
  const fit = useMemo(() => shuffle(activities.filter((x) => x.theme === theme && x.level.includes(level))).sort((a, b) => (min >= a.min && min <= a.max ? 0 : 1) - (min >= b.min && min <= b.max ? 0 : 1)), [theme, min, level]); useEffect(() => setK(0), [fit]); const x = fit[k % fit.length]; const len = Math.max(x.min, Math.min(x.max, min));
  return (
    <div className="split pocket" style={{ '--c': themes[theme][1] }}><div className="card"><h2>Make an activity</h2><fieldset className="picks"><legend>Theme</legend>{Object.entries(themes).map(([id, [t]]) => <label key={id}><input type="radio" name="theme" checked={theme === id} onChange={() => setTheme(id)} />{t}</label>)}</fieldset>
      <label className="field">Time<select value={min} onChange={(e) => setMin(Number(e.target.value))}>{[10, 20, 30, 45, 60].map((m) => <option key={m} value={m}>{m} minutes</option>)}</select></label>
      <fieldset className="picks"><legend>How much help is needed?</legend>{[[1, 'Little or none'], [2, 'Some help'], [3, 'A lot of help']].map(([v, t]) => <label key={v}><input type="radio" name="level" checked={level === v} onChange={() => setLevel(v)} />{t}</label>)}</fieldset></div>
      <div><article className="tool-sheet activity" ref={ref}><p className="plate-line">{themes[theme][0]}, {len} minutes</p><h2>{x.t}</h2><h3>You need</h3><ul className="need">{x.need.map((n) => <li key={n}>{n}</li>)}</ul><h3>Steps</h3><ol className="say-list">{x.steps.map((s) => <li key={s}><span>{s}</span></li>)}</ol>{level > 1 && <><h3>With more help</h3><p>{x.ease}</p></>}<p className="small">Ask first. Saying no is allowed, and so is just watching.</p></article>
        <div className="row under"><PrintButton of={ref} /><button className="btn line" disabled={fit.length < 2} onClick={() => setK(k + 1)}>Another idea</button></div></div></div>
  );
}
function LifeStory() {
  const ref = useRef(); const [round, setRound] = useState(0); const [sure, setSure] = useState(false);
  return (
    <><p className="notice"><Icon n="lock" /><span>Nothing here is stored, not even in this browser. Print it before you leave the page, and ask the person or their representative for permission first.</span></p>
      <div className="tool-sheet life" ref={ref} key={round}><h2>My life story</h2><p>Written together with me, for the people who care for me.</p>{life.map(([t, f]) => <section key={t}><h3>{t}</h3>{f.map(([q, rows]) => <label key={q} className="field">{q}<textarea rows={rows} autoComplete="off" /></label>)}</section>)}</div>
      <div className="row under"><PrintButton of={ref} />{sure ? <><button className="btn danger" onClick={() => { setRound(round + 1); setSure(false); }}>Yes, clear everything</button><button className="btn line" onClick={() => setSure(false)}>Keep it</button></> : <button className="btn line" onClick={() => setSure(true)}>Clear the booklet</button>}</div></>
  );
}
function VoiceNote({ lang }) { const ok = useVoice(lang); return ok ? null : <p className="english-note" role="status">This device has no voice for this language. You can still show the text.</p>; }
function Board() {
  const lang = useStore((s) => s.lang); const [to, setTo] = useState(lang); const [last, setLast] = useState(null); const p = last && pictos[last].t[to];
  return (
    <><div className="filters"><label className="field">Language of the board<select value={to} onChange={(e) => setTo(e.target.value)}>{LANGS.map(([id, t]) => <option key={id} value={id} translate="no">{t}</option>)}</select></label></div><VoiceNote lang={to} />
      <p className={`board-say ${last ? 'on' : ''}`} role="status" lang={to} dir={to === 'ar' ? 'rtl' : 'ltr'} translate="no">{last && <><Picto id={last} size={84} /><span translate="no">{p}</span></>}</p>
      {pictoGroups.map(([g, t]) => <section key={g} className="board"><h2>{t}</h2><div>{Object.entries(pictos).filter(([, x]) => x.g === g).map(([id, x]) => <button key={id} aria-pressed={last === id} lang={to} dir={to === 'ar' ? 'rtl' : 'ltr'} onClick={() => { setLast(id); speak(x.t[to], to); }}><Picto id={id} size={88} /><span translate="no">{x.t[to]}</span></button>)}</div></section>)}</>
  );
}
function Phrasebook() {
  const lang = useStore((s) => s.lang); const [to, setTo] = useState(lang === 'en' ? 'fr' : 'en'); const [from, setFrom] = useState(lang); const [q, setQ] = useState(''); const need = q.trim().toLowerCase(); const opts = LANGS.map(([id, t]) => <option key={id} value={id} translate="no">{t}</option>);
  return (
    <><div className="filters"><label className="field">I speak<select value={from} onChange={(e) => setFrom(e.target.value)}>{opts}</select></label><label className="field">The other person speaks<select value={to} onChange={(e) => setTo(e.target.value)}>{opts}</select></label><label className="field">Search<input type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label></div><VoiceNote lang={to} />
      {phraseGroups.map(([g, t]) => { const l = phrases.filter((x) => x.g === g && (!need || `${x[from]} ${x[to]}`.toLowerCase().includes(need))); return l.length > 0 && <section key={g} className="phrases"><h2>{t}</h2><ul>{l.map((x) => <li key={x.en}><span lang={from} dir={from === 'ar' ? 'rtl' : 'ltr'} translate="no">{x[from]}</span><strong lang={to} dir={to === 'ar' ? 'rtl' : 'ltr'} translate="no">{x[to]}{to === 'ar' && <small dir="ltr" translate="no">{x.say}</small>}</strong><button className="listen" onClick={() => speak(x[to], to, { rate: 0.8 })}><Icon n="sound" /><span className="sr">Listen</span></button></li>)}</ul></section>; })}</>
  );
}
export const tools = [
  { id: 'cards', pic: 'help', c: '#C42D35', t: 'Reflex cards', d: 'Eight emergencies, one page each, ready to print.', C: Cards },
  { id: 'emergency', pic: 'phone', c: '#861B22', t: 'Call 112', d: 'One tap to call, and what to say.', C: Emergency },
  { id: 'checklists', pic: 'yes', c: '#1F7F62', t: 'Care checklists', d: 'Five routines to tick off, step by step.', C: Checks },
  { id: 'turning', pic: 'sleep', c: '#5B4B9A', t: 'Turning timer', d: 'Reminds you who needs a new position, room by room.', C: Turning },
  { id: 'fluids', pic: 'drink', c: '#2F69B8', t: 'Fluid balance', d: 'What went in, what came out, and the difference.', C: Fluids },
  { id: 'handover', pic: 'nurse', c: '#46566B', t: 'Handover templates', d: 'SBAR, end of shift and incident report.', C: Handover },
  { id: 'activities', pic: 'music', c: '#A83F78', t: 'Activity maker', d: 'Ideas by theme, time and level of help.', C: Activities },
  { id: 'life-story', pic: 'glasses', c: '#8C3A5E', t: 'Life story', d: 'A booklet to fill in together and print.', C: LifeStory },
  { id: 'board', pic: 'happy', c: '#B9500F', t: 'Communication board', d: 'Large pictures that speak when you tap them.', C: Board },
  { id: 'phrases', pic: 'thanks', c: '#0F7387', t: 'Care phrasebook', d: 'Care phrases in five languages, with sound.', C: Phrasebook },
];
export function Toolbox() {
  useTitle('Toolbox');
  return <><PageHead title="Tools for the pocket"><p>For use during the day. Open Wardlight once online, and the toolbox also works without internet.</p></PageHead><section className="band"><div className="wrap"><Hub items={tools.map((t) => ({ ...t, to: `/toolbox/${t.id}` }))} /></div></section></>;
}
export function Tool() {
  const { tool } = useParams(); const t = tools.find((x) => x.id === tool); useTitle(t?.t);
  if (!t) return <NotFound />;
  return <><PageHead colour={t.c} title={t.t} crumb={<Back to="/toolbox">Toolbox</Back>}><p>{t.d}</p></PageHead><section className="band tool" style={{ '--c': t.c }}><div className="wrap"><t.C /></div></section></>;
}
