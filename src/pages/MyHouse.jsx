import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { annex, core, courseById, courses, findLesson, lessonCount } from '../data/courses.js';
import { certificateTitle, courseProgress, doneCount, isoDay, lampLevels, nextStep, overallProgress, readBackup, RULES, streak, studyPlan, testPassed } from '../learning/progress.js';
import { drawCertificate } from '../learning/certificate.js';
import { download, exportRecord, useStore } from '../learning/store.js';
import { HouseMark, Icon, Progress, useTitle } from '../components/ui.jsx';
import { Guard, HouseCanvas } from '../three/Stage.jsx';
import { createHouse } from '../three/House.jsx';
import { Logbook, Skills } from './Logbook.jsx';
import { locale, tr } from '../i18n/tr.js';
import NotFound from './NotFound.jsx';

const when = (t) => new Date(t).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' });
function Overview() {
  useTitle('My house'); const r = useStore(); const go = useNavigate(); const live = useMemo(() => createHouse(), []); const [hover, setHover] = useState(null); const [wing, setWing] = useState('main'); const next = nextStep(r); const total = overallProgress(r);
  useEffect(() => { Object.assign(live.lit, lampLevels(r)); live.day = testPassed(r, 'exam') ? 1 : 0; }, [r.lessons, r.tests]);
  const lessons = courses.reduce((n, c) => n + doneCount(r, c.id), 0); const h = hover && courseById[hover]; const days = streak(r.activity);
  const bars = (list) => <ul className="room-bars">{list.map((c) => <li key={c.id} style={{ '--c': c.colour.solid }}><Link to={`/courses/${c.id}`}><b>{c.code}</b><span>{c.short}</span><Progress value={courseProgress(r, c.id)} label={c.short} /><em>{doneCount(r, c.id)} of {c.lessons.length}{testPassed(r, c.id) && ', passed'}</em></Link></li>)}</ul>;
  const text = { lesson: () => ['Next lesson', next.lesson.title], assessment: () => ['Ready for assessment', next.course.short], exam: () => ['All five core courses passed', 'Take the final exam'], finished: () => ['Every lamp is on', 'See your certificates'] }[next.kind]();
  return (
    <>
      <section className={`my-house ${live.day ? 'day' : ''} ${hover ? 'point' : ''}`}><Guard fallback={<img src="/rooms/house.webp" alt="" />}><HouseCanvas key={wing} wing={wing} live={live} shots={wing === 'main' ? ['plain'] : ['annex']} onRoom={(id) => id !== 'hall' && go(`/courses/${id}`)} onHover={setHover} label={`Your house. ${(wing === 'main' ? core : annex).map((c) => `${tr(c.room)} ${Math.round(courseProgress(r, c.id) * 100)} %`).join(', ')}`} /></Guard>
        <div className="house-next"><p>{text[0]}</p><h2>{text[1]}</h2><Link className="btn lamp big" to={next.to}>{next.kind === 'finished' ? 'Open' : lessons ? 'Continue' : 'Start'}</Link></div>
        <div className="wing-switch" role="group" aria-label="Building">{[['main', 'Main house'], ['annex', 'Annex']].map(([k, t]) => <button key={k} aria-pressed={wing === k} onClick={() => { setWing(k); setHover(null); }}>{t}</button>)}</div>
        <p className="room-tag">{h ? <><b>{h.room}</b>{h.short}, {Math.round(courseProgress(r, h.id) * 100)} %</> : <><b>{Math.round(total * 100)} % lit</b>{'Choose a room to open it'}</>}</p></section>
      <section className="band"><div className="wrap split wide-left">
        <div><h2>Main house</h2>{bars(core)}<h2 className="sub">Annex</h2>{bars(annex)}
          <p className="sum">{lessons} of {lessonCount} lessons, {Object.keys(r.certificates).length} certificates{days > 1 && `, ${days} days in a row`}</p></div>
        <div className="card"><h2>Recent activity</h2>{r.activity.length ? <ul className="activity">{r.activity.slice(0, 6).map((a) => <li key={a.at + a.text}><Link to={a.to}>{a.text}</Link><span>{when(a.at)}</span></li>)}</ul> : <p>Nothing yet. Your first completed lesson will appear here.</p>}</div>
      </div></section>
    </>
  );
}
function Grades() {
  useTitle('Grades'); const r = useStore(); const rows = [...courses.flatMap((c) => c.lessons.map((l) => { const s = r.lessons[`${c.id}/${l.id}`]; return { c: c.code, name: l.title, best: s?.check ? `${s.check.best} of 4` : '', tries: s?.check?.tries || '', state: s?.done ? 'Complete' : s ? 'In progress' : 'Not started' }; }).concat([{ c: c.code, name: 'Course assessment', test: true, best: r.tests[c.id] ? `${r.tests[c.id].best} of ${r.tests[c.id].total}` : '', tries: r.tests[c.id]?.tries || '', state: testPassed(r, c.id) ? 'Passed' : r.tests[c.id] ? 'Not passed yet' : 'Not started' }])), { c: '', name: 'Final exam', test: true, best: r.tests.exam ? `${r.tests.exam.best} of ${r.tests.exam.total}` : '', tries: r.tests.exam?.tries || '', state: testPassed(r, 'exam') ? 'Passed' : r.tests.exam ? 'Not passed yet' : 'Not started' }];
  const csv = () => download('wardlight-grades.csv', '\uFEFF' + [['Course', 'Item', 'Best result', 'Attempts', 'Status'], ...rows.map((x) => [x.c, x.name, x.best, x.tries, x.state])].map((x) => x.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n'), 'text/csv');
  return <section className="band"><div className="wrap"><div className="row between"><h2>Grades</h2><button className="btn line" onClick={csv}>Download as CSV</button></div><div className="table-wrap"><table className="grades"><thead><tr><th>Course</th><th>Item</th><th>Best result</th><th>Attempts</th><th>Status</th></tr></thead><tbody>{rows.map((x) => <tr key={x.c + x.name} className={x.test ? 'test-row' : ''}><td>{x.c}</td><th scope="row">{x.name}</th><td>{x.best || '–'}</td><td>{x.tries || '–'}</td><td>{x.state}</td></tr>)}</tbody></table></div></div></section>;
}
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
function Planner() {
  useTitle('Planner'); const r = useStore(); const today = isoDay(new Date()); const [m, setM] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); }); const [sel, setSel] = useState(today); const [title, setTitle] = useState(''); const [days, setDays] = useState([1, 3, 5]);
  const cells = useMemo(() => { const lead = (m.getDay() + 6) % 7; const n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(); return [...Array(lead).fill(null), ...Array.from({ length: n }, (_, i) => isoDay(new Date(m.getFullYear(), m.getMonth(), i + 1)))]; }, [m]);
  const on = (d) => r.events.filter((e) => e.date === d); const move = (n) => setM(new Date(m.getFullYear(), m.getMonth() + n, 1));
  const plan = () => { const p = studyPlan(r, { from: new Date(), weekdays: days }); r.setPlan(p); r.say(p.length ? `Plan ready. You would finish on ${when(`${p.at(-1).date}T12:00`)}.` : 'Nothing left to plan.'); };
  return (
    <section className="band"><div className="wrap split wide-left">
      <div><div className="row between"><h2 aria-live="polite">{m.toLocaleDateString(locale(), { month: 'long', year: 'numeric' })}</h2><div className="row"><button className="btn line" onClick={() => move(-1)}>Previous</button><button className="btn line" onClick={() => move(1)}>Next</button></div></div>
        <div className="calendar"><div className="week" aria-hidden="true">{WEEK.map((w) => <span key={w}>{w}</span>)}</div><div className="days">{cells.map((d, i) => (d ? <button key={d} className={`${d === today ? 'today' : ''} ${d === sel ? 'sel' : ''}`} aria-pressed={d === sel} aria-label={`${when(`${d}T12:00`)}, ${on(d).length} items`} onClick={() => setSel(d)}><b>{Number(d.slice(8))}</b><span>{on(d).slice(0, 3).map((e) => <i key={e.id} style={{ background: courseById[e.course]?.colour.solid || '#13213F' }} />)}</span></button> : <span key={`x${i}`} />))}</div></div></div>
      <div><div className="card"><h2>{when(`${sel}T12:00`)}</h2>{on(sel).length ? <ul className="events">{on(sel).map((e) => <li key={e.id}><i style={{ background: courseById[e.course]?.colour.solid || '#13213F' }} />{e.to ? <Link to={e.to}>{e.title}</Link> : <span>{e.title}</span>}<button onClick={() => r.removeEvent(e.id)}><Icon n="trash" s={18} /><span className="sr">Remove {e.title}</span></button></li>)}</ul> : <p>Nothing planned.</p>}
        <form onSubmit={(e) => { e.preventDefault(); if (title.trim()) { r.addEvent({ date: sel, title: title.trim() }); setTitle(''); } }}><label className="field">Add something<input value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} /></label><button className="btn solid" disabled={!title.trim()}>Add</button></form></div>
        <div className="card"><h2>Make me a plan</h2><p>One lesson or assessment on each study day.</p><fieldset className="weekdays"><legend className="sr">Study days</legend>{WEEK.map((w, i) => { const d = (i + 1) % 7; return <label key={w}><input type="checkbox" checked={days.includes(d)} onChange={() => setDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d])} />{w}</label>; })}</fieldset><button className="btn solid" disabled={!days.length} onClick={plan}>Fill the calendar</button></div></div>
    </div></section>
  );
}
function Notes() {
  useTitle('Notes'); const r = useStore(); const list = Object.entries(r.notes).sort((a, b) => b[1].at - a[1].at).map(([k, n]) => ({ k, n, f: findLesson(...k.split('/')) })).filter((x) => x.f);
  const all = () => download('wardlight-notes.txt', list.map((x) => `${x.f.course.code} ${x.f.lesson.title}\n${x.n.text}`).join('\n\n'));
  return <section className="band"><div className="wrap"><div className="row between"><h2>Notes</h2>{list.length > 0 && <button className="btn line" onClick={all}>Download as text</button>}</div>{list.length ? <div className="notes">{list.map((x) => <article key={x.k} style={{ '--c': x.f.course.colour.solid }}><h3><Link to={`/learn/${x.k}`}>{x.f.lesson.title}</Link></h3><p>{x.n.text}</p></article>)}</div> : <p className="empty">No notes yet. Each lesson has a notes box beside the text.</p>}</div></section>;
}
function Certificate({ id, at, name }) {
  const ref = useRef(); useEffect(() => { drawCertificate(ref.current, { id, name, at }); }, [id, name, at]);
  const save = () => ref.current.toBlob((b) => download(`wardlight-${id}-certificate.png`, b)); const print = () => { const f = ref.current.closest('.cert'); f.classList.add('printing'); window.print(); f.classList.remove('printing'); };
  return <article className="cert"><div className="hung"><i className="hook" /><canvas ref={ref} role="img" aria-label={`Certificate: ${name}, ${certificateTitle(id)}, ${when(at)}`} /></div><div className="row"><button className="btn lamp" onClick={save}>Download PNG</button><button className="btn line" onClick={print}>Print or save as PDF</button></div></article>;
}
function Certificates() {
  useTitle('Certificates'); const r = useStore(); const won = ['programme', ...courses.map((c) => c.id)].filter((id) => r.certificates[id]); const left = courses.filter((c) => !r.certificates[c.id]);
  return <section className="band"><div className="wrap"><h2>Certificates</h2>{won.length > 0 && <div className="cert-wall">{won.map((id) => <Certificate key={id} id={id} at={r.certificates[id].at} name={r.student.name} />)}</div>}
    {(left.length > 0 || !r.certificates.programme) && <><h3 className="sub">{won.length ? 'Still to earn' : 'The wall is empty for now'}</h3><ul className="lesson-rows">{left.map((c) => <li key={c.id}><Link to={`/courses/${c.id}`} style={{ '--c': c.colour.solid }}><b>{c.code}</b><span><strong>{c.title}</strong>{doneCount(r, c.id)} of {c.lessons.length} lessons, then the assessment</span><Icon n="arrow" /></Link></li>)}{!r.certificates.programme && <li><Link to="/assessment/exam" style={{ '--c': '#1B2F57' }}><b><HouseMark size={26} only={['exam']} /></b><span><strong>{certificateTitle('programme')}</strong>All five core courses and {RULES.exam.pass} of {RULES.exam.count} in the final exam</span><Icon n="arrow" /></Link></li>}</ul></>}</div></section>;
}
function Profile() {
  useTitle('Profile'); const r = useStore(); const [name, setName] = useState(r.student.name); const [sure, setSure] = useState(false); const [msg, setMsg] = useState('');
  const load = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { r.restore(readBackup(await f.text())); setMsg('Your record is back.'); } catch { setMsg('That file is not a Wardlight record. Choose the .json file you exported from this page.'); } };
  return (
    <section className="band"><div className="wrap profile"><h2>Profile</h2>
      <form className="card" onSubmit={(e) => { e.preventDefault(); r.saveStudent({ name: name.trim() }); r.say('Name saved. Your certificates use it now.'); }}><h3>Name on certificates</h3><label className="field">Name<input value={name} maxLength={60} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label><button className="btn solid" disabled={name.trim().length < 2}>Save name</button><p className="meta">Studying since {when(r.student.since)}</p></form>
      <div className="card"><h3>Calm motion</h3><p>Turns off smooth scrolling, camera travel and entrance animations.</p><button className="switch" role="switch" aria-checked={r.calm} onClick={() => r.setCalm(!r.calm)}><i />Calm motion</button></div>
      <div className="card"><h3>Move or back up your record</h3><p>Lessons, grades, notes, logbook, quizzes, boards and planner in one file.</p><div className="row"><button className="btn solid" onClick={() => download('wardlight-record.json', exportRecord(), 'application/json')}>Export</button><label className="btn line file">Import<input type="file" accept="application/json,.json" onChange={load} /></label></div><p className="meta" role="status">{msg}</p></div>
      <div className="card"><h3>Start over</h3>{sure ? <><p>This deletes your progress, notes and certificates from this browser. It can’t be undone.</p><div className="row"><button className="btn danger" onClick={() => r.reset()}>Delete everything</button><button className="btn line" onClick={() => setSure(false)}>Keep it</button></div></> : <button className="btn line" onClick={() => setSure(true)}>Delete my record</button>}</div>
    </div></section>
  );
}
export default function MyHouse() {
  const student = useStore((s) => s.student); const openEnroll = useStore((s) => s.openEnroll); const { pathname } = useLocation(); const bar = useRef();
  // On narrow screens the tab bar scrolls: keep the current tab in view.
  useEffect(() => { const n = bar.current; const a = n?.querySelector('.active'); if (a) n.scrollLeft = a.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; }, [pathname, student]);
  if (!student) return <section className="page-head"><div className="wrap"><div className="head-text"><h1>This house needs a name on the door</h1><p>Enroll to keep your progress, grades, planner and certificates here.</p><p><button className="btn lamp big" onClick={() => openEnroll()}>Enroll now</button></p></div><div className="head-side"><HouseMark size={220} only={[]} /></div></div></section>;
  return (
    <>
      <div className="house-bar"><div className="wrap"><h1>{student.name}</h1><nav ref={bar} aria-label="My house">{[['', 'Overview'], ['planner', 'Planner'], ['skills', 'Skills'], ['logbook', 'Logbook'], ['grades', 'Grades'], ['notes', 'Notes'], ['certificates', 'Certificates'], ['profile', 'Profile']].map(([to, t]) => <NavLink key={to} end to={`/house${to && `/${to}`}`}>{t}</NavLink>)}</nav></div></div>
      <Routes><Route index element={<Overview />} /><Route path="planner" element={<Planner />} /><Route path="skills" element={<Skills />} /><Route path="logbook" element={<Logbook />} /><Route path="grades" element={<Grades />} /><Route path="notes" element={<Notes />} /><Route path="certificates" element={<Certificates />} /><Route path="profile" element={<Profile />} /><Route path="*" element={<NotFound />} /></Routes>
    </>
  );
}
