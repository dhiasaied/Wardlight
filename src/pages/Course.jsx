import { useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { courseById, courses, isCore, labNames } from '../data/courses.js';
import { allLessonsDone, courseProgress, doneCount, isLessonDone, RULES, testPassed } from '../learning/progress.js';
import { useStore } from '../learning/store.js';
import { Icon, Plate, Progress, hours, useTitle } from '../components/ui.jsx';
import { Guard, HouseCanvas } from '../three/Stage.jsx';
import { createHouse } from '../three/House.jsx';
import NotFound from './NotFound.jsx';

function Room({ c, level }) {
  const live = useMemo(() => { const h = createHouse({ [c.id]: 1 }); h.focus = c.id; h.day = 0.0; return h; }, [c.id]); const shots = useMemo(() => [c.id], [c.id]);
  return <Guard fallback={<img src={`/rooms/${c.id}.webp`} alt={c.room} />}><HouseCanvas key={c.id} wing={isCore(c.id) ? 'main' : 'annex'} live={live} shots={shots} sway={2.2} label={`${c.room}, in 3D`} /></Guard>;
}
export default function Course() {
  const { id } = useParams(); const c = courseById[id]; const r = useStore(); const go = useNavigate(); useTitle(c?.title);
  if (!c) return <NotFound />;
  const n = doneCount(r, id); const next = c.lessons.find((l) => !isLessonDone(r, id, l.id)) || c.lessons[0]; const all = allLessonsDone(r, id); const passed = testPassed(r, id); const i = courses.indexOf(c); const after = courses[(i + 1) % courses.length]; const enrolled = Boolean(r.student && r.enrolled[id]);
  const start = () => { if (!r.student) r.openEnroll({ course: id, then: () => go(`/learn/${id}/${next.id}`) }); else { r.enroll([id]); go(`/learn/${id}/${next.id}`); } };
  return (
    <div style={{ '--c': c.colour.solid, '--tint': c.colour.tint, '--d': c.colour.deep }}>
      <section className="course-hero"><div className="course-room"><Room c={c} /></div><div className="wrap"><div className="course-card"><header><b>{c.code}</b>{c.room}</header><h1>{c.title}</h1><p>{c.summary}</p>
        <div className="row"><button className="btn lamp big" onClick={start}>{!enrolled ? 'Enroll in this course' : n === 0 ? 'Start the first lesson' : all ? 'Review the lessons' : 'Continue'}</button><span className="meta">{c.lessons.length} lessons, {hours(c.minutes)}</span></div>
        {n > 0 && <Progress value={courseProgress(r, id)} label="Course progress" />}</div></div></section>
      <section className="band"><div className="wrap split">
        <div className="lead"><h2>What you will be able to do</h2></div><ul className="ticks">{c.outcomes.map((o) => <li key={o}><Icon n="check" />{o}</li>)}</ul>
      </div></section>
      <section className="syllabus"><div className="wrap"><h2>Lessons</h2>
        <ol>{c.lessons.map((l) => { const done = isLessonDone(r, id, l.id); return <li key={l.id}><Link to={`/learn/${id}/${l.id}`}><span className={`pane ${done ? 'on' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span><span><strong>{l.title}</strong>{l.summary}</span><em>{labNames[l.lab.type]}<br />{l.minutes} min</em><Icon n="arrow" s={24} /></Link></li>; })}
          <li className={all ? '' : 'locked'}>{all ? <Link to={`/assessment/${id}`}><span className={`pane ${passed ? 'on' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span><span><strong>Course assessment</strong>{passed ? `Passed. Best result ${r.tests[id].best} of ${r.tests[id].total}.` : `Ten questions, ${RULES.assessment.pass} to pass. Your certificate is waiting.`}</span><em>10 questions</em><Icon n="arrow" s={24} /></Link> : <div><span className="pane" aria-hidden="true"><Icon n="lock" /></span><span><strong>Course assessment</strong>Opens when all {c.lessons.length} lessons are complete. {n} done so far.</span><em>10 questions</em></div>}</li></ol>
        {passed && <p className="row"><Link className="btn solid" to="/house/certificates">See your certificate</Link></p>}
      </div></section>
      <Link className="next-room" to={`/courses/${after.id}`} style={{ '--c': after.colour.solid }}><span className="wrap"><span>Next room</span><strong>{after.title}</strong><Icon n="arrow" s={40} /></span></Link>
    </div>
  );
}
