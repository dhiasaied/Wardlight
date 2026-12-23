import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { courseById } from '../data/courses.js';
import { skillCount, skills } from '../data/people.js';
import { skillsReview } from '../learning/care.js';
import { isoDay } from '../learning/progress.js';
import { useStore } from '../learning/store.js';
import { Icon, Progress, useTitle } from '../components/ui.jsx';
import { PrintButton } from '../components/tools.jsx';
import { locale } from '../i18n/tr.js';

const LEVELS = ['Not yet', 'With help', 'Alone'];
const day = (d) => new Date(`${d}T12:00`).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' });
export function Logbook() {
  useTitle('Skills logbook'); const r = useStore(); const [open, setOpen] = useState(null); const [by, setBy] = useState(''); const [role, setRole] = useState(''); const [note, setNote] = useState(''); const sheet = useRef(); const signed = Object.values(r.logbook).filter((x) => x.by).length;
  const sign = (e, id) => { e.preventDefault(); r.setSkill(id, { by: by.trim(), role: role.trim(), note: note.trim(), at: isoDay(new Date()) }); setOpen(null); setNote(''); r.say('Skill signed.'); };
  return (
    <section className="band logbook"><div className="wrap"><div className="row between"><div className="lead"><h2>Skills logbook</h2><p>First judge yourself. Then show the skill at work, and let your trainer sign it here or on paper.</p></div><PrintButton of={sheet} /></div>
      <Progress value={signed / skillCount} label="Signed skills" /><p className="sum">{signed} of {skillCount} skills signed</p>
      {skills.map((g) => <section key={g.area} style={{ '--c': courseById[g.c].colour.solid, '--d': courseById[g.c].colour.deep }}><h3 className="sub">{g.area}</h3><ul className="skill-rows">{g.list.map(([id, t]) => { const s = r.logbook[id] || {}; return (
        <li key={id}><div className="skill-top"><strong>{t}</strong><div className="levels" role="group" aria-label={t}>{LEVELS.map((l, v) => <button key={l} aria-pressed={s.self === v} onClick={() => r.setSkill(id, { self: v })}>{l}</button>)}</div>
          {s.by ? <span className="lit"><Icon n="check" s={18} /><span><bdi translate="no">{s.by}</bdi>, {day(s.at)}</span></span> : <button className="btn line" aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)}>Trainer signs</button>}</div>
          {s.by && (s.role || s.note) && <p className="meta"><span translate="no">{[s.role, s.note].filter(Boolean).join('. ')}</span></p>}{s.by && <button className="link" onClick={() => r.setSkill(id, { by: undefined, role: undefined, note: undefined, at: undefined })}>Remove the signature</button>}
          {open === id && <form className="sign" onSubmit={(e) => sign(e, id)}><label className="field">Trainer’s name<input required value={by} maxLength={60} onChange={(e) => setBy(e.target.value)} /></label><label className="field">Role<input value={role} maxLength={60} onChange={(e) => setRole(e.target.value)} /></label><label className="field">Comment<input value={note} maxLength={200} onChange={(e) => setNote(e.target.value)} /></label><button className="btn solid" disabled={by.trim().length < 2}>I have seen this skill</button></form>}</li>); })}</ul></section>)}
      <p className="lead-p">Wardlight cannot check who signs. For an official record, print the logbook and have it signed by hand.</p>
      <div hidden><div ref={sheet} className="tool-sheet log-sheet"><h2>Skills logbook</h2><p translate="no">{r.student.name}</p><table><thead><tr><th>Skill</th><th>Own rating</th><th>Trainer</th><th>Date</th><th>Signature</th></tr></thead><tbody>{skills.flatMap((g) => g.list.map(([id, t]) => { const s = r.logbook[id] || {}; return <tr key={id}><td>{t}</td><td>{LEVELS[s.self] || ''}</td><td translate="no">{s.by || ''}</td><td>{s.at ? day(s.at) : ''}</td><td /></tr>; }))}</tbody></table></div></div>
    </div></section>
  );
}
export function Skills() {
  useTitle('Skills review'); const r = useStore(); const v = skillsReview(r); const a = v.advice;
  const Row = ({ d }) => <li><strong>{d.name}</strong><span>{Math.round(d.score * 100)} %</span></li>;
  return (
    <section className="band"><div className="wrap split wide-left"><div><h2>Skills review</h2><p className="lead-p">Half counts the lessons you finished, half how well you answered. Questions still waiting in your pile lower it a little.</p>
      <ul className="area-bars skill-bars">{v.list.map((d) => <li key={d.id} style={{ '--c': courseById[d.courses[0]].colour.solid }}><span>{d.name}<small>{d.done} of {d.lessons} lessons</small></span><Progress value={d.score} label={d.name} /><em>{d.started ? `${Math.round(d.score * 100)} %` : 'Not started'}</em></li>)}</ul></div>
      <div>{a && <div className="next-lesson" style={{ '--c': a.course.colour.solid }}><p>Next lesson for you</p><h2>{a.lesson.title}</h2><p>{a.why}</p><Link className="btn lamp big" to={`/learn/${a.course.id}/${a.lesson.id}`}>Open the lesson</Link></div>}
        <div className="card"><h2>Strengths</h2>{v.strong.length ? <ul className="boxes">{v.strong.map((d) => <Row key={d.id} d={d} />)}</ul> : <p>A strength appears here from 70 %.</p>}</div>
        <div className="card"><h2>Gaps</h2>{v.gaps.length ? <ul className="boxes">{v.gaps.map((d) => <Row key={d.id} d={d} />)}</ul> : <p>No gap in what you have started.</p>}</div></div></div></section>
  );
}
