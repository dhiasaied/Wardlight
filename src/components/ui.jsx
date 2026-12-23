import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useStore, isCalm } from '../learning/store.js';
import { lampLevels, overallProgress } from '../learning/progress.js';
import { core, courseById, paths } from '../data/courses.js';
import { LANGS, tr } from '../i18n/tr.js';

const ICONS = {
  check: 'M4 12.5l5 5L20 6.5', arrow: 'M4 12h15M13 6l6 6-6 6', lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 017 0v3', menu: 'M3 6h18M3 12h18M3 18h18', close: 'M5 5l14 14M19 5L5 19', down: 'M5 9l7 7 7-7',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5.5l3.5 2', out: 'M7 17L17 7M9 7h8v8', up: 'M5 15l7-7 7 7', sound: 'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11', stop: 'M7 7h10v10H7z', text: 'M4 19L10 5l6 14M6 14.5h8M17 12h4M19 10v4', trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
};
export const Icon = ({ n, s = 20 }) => <svg className={`icon i-${n}`} width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[n]} /></svg>;

/** The logo is the student's own house: its windows light with their progress. */
export function HouseMark({ size = 40, levels, only }) {
  const record = useStore(); const lit = levels || lampLevels(record);
  const rooms = [['m1', 8, 19], ['m3', 19, 19], ['m4', 30, 19], ['m2', 8, 30], ['m5', 30, 30]];
  const fill = (id) => { const v = only ? (only.includes(id) ? 1 : 0) : lit[id] || 0; return { fill: '#FFC738', opacity: v ? 0.35 + v * 0.65 : 0 }; };
  // The annex is a wider house with two floors of four rooms.
  if (only?.some((id) => /^m([6-9]|1\d)$/.test(id)) && !only.includes('m1')) return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="housemark"><rect x="1" y="9" width="46" height="5" className="hm-roof" /><rect x="3" y="14" width="42" height="31" className="hm-wall" />
      {[9, 10, 11, 13, 6, 7, 8, 12].map((n, i) => { const x = 6 + (i % 4) * 9.4; const y = i < 4 ? 17 : 31; return <g key={n}><rect x={x} y={y} width="7.6" height="11" className="hm-off" /><rect x={x} y={y} width="7.6" height="11" style={fill(`m${n}`)} /></g>; })}</svg>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="housemark">
      <rect x="20" y="1" width="8" height="8" className="hm-wall" /><rect x="21.5" y="2.5" width="5" height="6" className="hm-off" /><rect x="21.5" y="2.5" width="5" height="6" style={only ? { fill: '#FFC738', opacity: only.includes('exam') ? 1 : 0 } : fill('lantern')} />
      <path d="M2 17L24 5l22 12v2H2z" className="hm-roof" /><rect x="5" y="17" width="38" height="28" className="hm-wall" />
      {rooms.map(([id, x, y]) => <g key={id}><rect x={x} y={y} width="10" height="9" className="hm-off" /><rect x={x} y={y} width="10" height="9" style={fill(id)} /></g>)}
      <rect x="20" y="31" width="8" height="14" fill="#FFC738" />
    </svg>
  );
}

const links = [['/courses', 'Courses'], ['/practice', 'Practice'], ['/toolbox', 'Toolbox'], ['/support', 'Support'], ['/library', 'Library']];
export const Switch = ({ on, onClick, children }) => <button type="button" className="switch" role="switch" aria-checked={on} onClick={onClick}><i />{children}</button>;
/** Language, text size, contrast and motion, on every page. */
function Reading() {
  const { lang, size, contrast, calm, setReading, setCalm } = useStore(); const [open, setOpen] = useState(false); const box = useRef(); const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { if (!open) return undefined; const out = (e) => !box.current?.contains(e.target) && setOpen(false); const esc = (e) => e.key === 'Escape' && setOpen(false); document.addEventListener('pointerdown', out); document.addEventListener('keydown', esc); return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc); }; }, [open]);
  return (
    <div className="reading" ref={box}><button className="reading-open" aria-expanded={open} aria-controls="reading" onClick={() => setOpen(!open)}><Icon n="text" s={24} /><span className="sr">Language and reading</span><b translate="no">{lang.toUpperCase()}</b></button>
      {open && <div id="reading" className="reading-box"><fieldset><legend>Language</legend>{LANGS.map(([id, t]) => <label key={id} lang={id}><input type="radio" name="lang" checked={lang === id} onChange={() => setReading({ lang: id })} /><span translate="no">{t}</span></label>)}</fieldset>
        <fieldset className="sizes"><legend>Text size</legend>{[[1, 'Normal'], [1.15, 'Large'], [1.3, 'Extra large']].map(([v, t]) => <label key={v}><input type="radio" name="size" checked={size === v} onChange={() => setReading({ size: v })} /><span>{t}</span></label>)}</fieldset>
        <Switch on={contrast} onClick={() => setReading({ contrast: !contrast })}>High contrast</Switch><Switch on={calm} onClick={() => setCalm(!calm)}>Calm motion</Switch></div>}</div>
  );
}
export function Nav() {
  const student = useStore((s) => s.student); const openEnroll = useStore((s) => s.openEnroll); const [open, setOpen] = useState(false); const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  return (
    <header className="nav">
      <Link to="/" className="brand"><HouseMark size={38} />Wardlight</Link>
      <Reading />
      <button className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><Icon n={open ? 'close' : 'menu'} s={24} /><span className="sr">{open ? 'Close menu' : 'Open menu'}</span></button>
      <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
        {links.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}
        {student ? <NavLink to="/house" className="btn lamp">My house</NavLink> : <button className="btn lamp" onClick={() => { setOpen(false); openEnroll(); }}>Enroll</button>}
      </nav>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div><Link to="/" className="brand"><HouseMark size={46} />Wardlight</Link><p>A training house for sociosanitary care. Course content is for learning. In an emergency call 112, and at work follow your centre’s protocols.</p></div>
      <nav aria-label="Footer"><Link to="/courses">Courses</Link><Link to="/paths">Learning paths</Link><Link to="/practice">Practice</Link><Link to="/toolbox">Toolbox</Link><Link to="/library">Library</Link></nav>
      <nav aria-label="Support"><Link to="/support/family">For families</Link><Link to="/support/wellbeing">Your wellbeing</Link><Link to="/support/career">Finding work</Link><Link to="/support/trainer">For trainers</Link><Link to="/community">Community</Link></nav>
      <nav aria-label="Student"><Link to="/house">My house</Link><Link to="/house/planner">Planner</Link><Link to="/house/logbook">Skills logbook</Link><Link to="/house/certificates">Certificates</Link><Link to="/help">Help and contact</Link><a href="tel:112">Call 112</a></nav>
      <p className="small">© Dhia Eddine Saied — All Rights Reserved.</p>
    </footer>
  );
}

export function PageHead({ title, children, side, colour, crumb }) {
  const ref = useRef();
  useGSAP(() => { if (!isCalm()) gsap.from('h1, .head-text > *:not(h1), .head-side', { y: 26, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: 'all' }); }, { scope: ref });
  return <section ref={ref} className="page-head" style={colour ? { '--head': colour } : undefined}><div className="wrap"><div className="head-text">{crumb}<h1>{title}</h1>{children}</div>{side && <div className="head-side">{side}</div>}</div></section>;
}
export const Progress = ({ value, label }) => <div className="progress" role="progressbar" aria-label={label} aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(value * 100)}><i style={{ transform: `scaleX(${value})` }} /></div>;
export const Plate = ({ course }) => <span className="plate" style={{ '--c': course.colour.solid }}><b>{course.code}</b>{course.room}</span>;
export const hours = (m) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim() : `${m} min`);

export function useTitle(t) { useEffect(() => { document.title = t ? `${tr(t)} | Wardlight` : `Wardlight, ${tr('learn care room by room')}`; }, [t]); }
export function Tabs({ tabs, value, onChange, label }) {
  const move = (e, i) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const n = (i + d + tabs.length) % tabs.length; onChange(tabs[n][0]); e.currentTarget.parentElement.children[n].focus(); };
  return <div className="tabs" role="tablist" aria-label={label}>{tabs.map(([id, t, extra], i) => <button key={id} role="tab" aria-selected={value === id} tabIndex={value === id ? 0 : -1} onClick={() => onChange(id)} onKeyDown={(e) => move(e, i)}>{t}{extra}</button>)}</div>;
}

export function EnrollDialog() {
  const { dialog, closeEnroll, student, saveStudent, enroll, say } = useStore(); const ref = useRef(); const [name, setName] = useState(''); const [goal, setGoal] = useState('full'); const [err, setErr] = useState('');
  useEffect(() => { const d = ref.current; if (dialog && !d.open) { setName(student?.name || ''); setGoal(dialog.path || student?.goal || 'full'); setErr(''); d.showModal(); } if (!dialog && d.open) d.close(); }, [dialog]);
  const submit = (e) => {
    e.preventDefault(); const clean = name.trim().replace(/\s+/g, ' ');
    if (clean.length < 2) { setErr('Write the name you want on your certificate.'); return; }
    saveStudent({ name: clean, goal }); enroll([...paths.find((p) => p.id === goal).courses, ...(dialog.course ? [dialog.course] : [])]); say(`Welcome, ${clean.split(' ')[0]}. The hall lamp is on for you.`); closeEnroll(); dialog.then?.();
  };
  return (
    <dialog ref={ref} className="dialog" aria-labelledby="enroll-title" onClose={closeEnroll} onClick={(e) => e.target === ref.current && closeEnroll()}>
      <form onSubmit={submit} noValidate>
        <button type="button" className="dialog-x" onClick={closeEnroll}><Icon n="close" /><span className="sr">Close</span></button>
        <h2 id="enroll-title">Enroll at Wardlight</h2><p>No password needed. Your progress stays in this browser.</p>
        <label className="field">Name for your certificates<input autoFocus value={name} maxLength={60} autoComplete="name" aria-invalid={Boolean(err)} aria-describedby="enroll-err" onChange={(e) => { setName(e.target.value); setErr(''); }} /></label><p id="enroll-err" className="error" role="alert">{err}</p>
        <fieldset><legend>Where do you want to start?</legend>{paths.map((p) => <label key={p.id} className="option"><input type="radio" name="goal" value={p.id} checked={goal === p.id} onChange={() => setGoal(p.id)} /><HouseMark size={40} only={[...p.courses, ...(p.exam ? ['exam'] : [])]} /><span><strong>{p.name}</strong>{p.id === 'full' ? 'The five core courses and the final exam' : p.title}</span></label>)}</fieldset>
        <button className="btn lamp big">Enroll and start</button>
      </form>
    </dialog>
  );
}
export function Toast() {
  const toast = useStore((s) => s.toast); const [show, setShow] = useState(false);
  useEffect(() => { if (!toast) return undefined; setShow(true); const t = setTimeout(() => setShow(false), 4200); return () => clearTimeout(t); }, [toast]);
  return <div className={`toast ${show ? 'on' : ''}`} role="status">{show && toast?.text}</div>;
}
