import { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findLesson, labNames } from '../data/courses.js';
import { glossary } from '../data/glossary.js';
import { isLessonDone, lessonState } from '../learning/progress.js';
import { useStore } from '../learning/store.js';
import { Icon, Plate, Tabs, useTitle } from '../components/ui.jsx';
import LessonCheck from '../components/Quiz.jsx';
import { english, EnglishOnly, Listen } from '../components/tools.jsx';
import NotFound from './NotFound.jsx';

const Lab = lazy(() => import('../three/labs/Labs.jsx'));
function Section({ s }) {
  return (
    <section><h2 raw>{s.h}</h2>{s.p?.map((t) => <p raw key={t}>{t}</p>)}
      {s.list && <ul>{s.list.map((t) => <li raw key={t}>{t}</li>)}</ul>}
      {s.table && <div className="table-wrap"><table><thead><tr>{s.table.head.map((h) => <th raw key={h} scope="col">{h}</th>)}</tr></thead><tbody>{s.table.rows.map((row) => <tr key={row[0]}>{row.map((x, i) => (i ? <td raw key={i}>{x}</td> : <th raw key={i} scope="row">{x}</th>))}</tr>)}</tbody></table></div>}
      {s.note && <aside className="note"><strong raw>{s.note.t}</strong><p raw>{s.note.d}</p></aside>}</section>
  );
}
/** The whole lesson as one text for the voice. */
const spoken = (l) => l.sections.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || []), ...(s.table ? s.table.rows.map((x) => x.join(', ')) : []), ...(s.note ? [s.note.t, s.note.d] : [])]).map((t) => (/[.!?]$/.test(t) ? t : `${t}.`)).join(' ');
export default function LessonPage() {
  const { id, lessonId } = useParams(); const found = findLesson(id, lessonId); const r = useStore(); const [tab, setTab] = useState('read'); const [lit, setLit] = useState(false);
  useTitle(found?.lesson.title); useEffect(() => { setTab('read'); setLit(false); }, [id, lessonId]);
  if (!found) return <NotFound />;
  const { course: c, lesson: l, index } = found; const st = lessonState(r, id, lessonId); const done = isLessonDone(r, id, lessonId); const next = c.lessons[index + 1]; const key = `${id}/${lessonId}`;
  const mark = (patch) => { if (r.markLesson(id, lessonId, patch)) { setLit(true); r.say(`Lesson complete. The lamp in ${c.room.toLowerCase()} is brighter.`); } };
  const go = (t) => { if (tab === 'read' && !st.read) mark({ read: true }); setTab(t); document.querySelector('.tabs')?.scrollIntoView({ block: 'start' }); };
  const tick = (ok) => ok && <Icon n="check" s={18} />;
  return (
    <div className="lesson" style={{ '--c': c.colour.solid, '--tint': c.colour.tint, '--d': c.colour.deep }}>
      <header className="lesson-head"><div className="wrap"><Link to={`/courses/${id}`} className="crumb"><b>{c.code}</b>{c.title}</Link><h1>{l.title}</h1><p>{l.summary}</p></div></header>
      <div className="wrap lesson-grid">
        <aside className="lesson-side">
          <nav aria-label="Lessons in this course"><ol>{c.lessons.map((x) => <li key={x.id}><Link to={`/learn/${id}/${x.id}`} aria-current={x.id === lessonId ? 'page' : undefined}><span className={`pane ${isLessonDone(r, id, x.id) ? 'on' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span>{x.title}</Link></li>)}</ol></nav>
          <label className="field">Your notes<textarea key={key} rows="6" defaultValue={r.notes[key]?.text || ''} onChange={(e) => r.setNote(key, e.target.value)} placeholder="Saved as you type" /></label>
        </aside>
        <div className="lesson-main">
          <Tabs label="Lesson parts" value={tab} onChange={go} tabs={[['read', 'Read', tick(st.read)], ['practise', 'Practise', tick(st.lab)], ['check', 'Check', tick((st.check?.best || 0) >= 3)]]} />
          <EnglishOnly />
          {tab === 'read' && <article className="prose" {...english()}><Listen text={spoken(l)} label="Listen to this lesson" />{l.sections.map((s) => <Section key={s.h} s={s} />)}
            <section className="terms"><h2>Words to keep</h2><dl {...english()}>{l.terms.map((t) => { const g = glossary.find((x) => x.term.toLowerCase() === t.toLowerCase()); return g && <div key={t}><dt raw>{g.term}</dt><dd raw>{g.d}</dd></div>; })}</dl></section>
            <button className="btn solid big" onClick={() => go('practise')}>Go to the lab</button></article>}
          {tab === 'practise' && <div className="lab-page" {...english()}><div className="lead"><h2>{l.lab.title}</h2><p>{l.lab.intro}</p></div><Suspense fallback={<div className="lab-wait" />}><Lab key={key} lab={l.lab} colour={c.colour} onDone={() => mark({ lab: true })} /></Suspense><div className="row end"><span className="meta">{labNames[l.lab.type]}{st.lab ? ', completed' : ''}</span><button className="btn solid big" onClick={() => go('check')}>Go to the questions</button></div></div>}
          {tab === 'check' && <><div className="lead"><h2>Four questions</h2><p>Three correct answers pass the check.{!st.lab && ' You still need to finish the lab to complete this lesson.'}</p></div><LessonCheck key={key} lesson={l} onScore={(score, wrong) => { mark({ score }); if (wrong.length) r.remember(wrong.map((q) => ({ course: id, q }))); }} /></>}
          {done && <div className={`complete ${lit ? 'now' : ''}`}><span className="pane on" aria-hidden="true"><i /><i /><i /><i /></span><div><h2>Lesson complete</h2><p>{next ? `Next: ${next.title}` : 'That was the last lesson in this room.'}</p></div>{next ? <Link className="btn lamp big" to={`/learn/${id}/${next.id}`}>Next lesson</Link> : <Link className="btn lamp big" to={`/courses/${id}`}>To the assessment</Link>}</div>}
        </div>
      </div>
    </div>
  );
}
