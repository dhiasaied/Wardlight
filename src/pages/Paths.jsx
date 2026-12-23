import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { courseById, paths } from '../data/courses.js';
import { courseProgress, isLessonDone, overallProgress, testPassed } from '../learning/progress.js';
import { useStore } from '../learning/store.js';
import { HouseMark, Icon, PageHead, Progress, hours, useTitle } from '../components/ui.jsx';

export default function Paths() {
  useTitle('Learning paths'); const r = useStore(); const go = useNavigate(); const { hash } = useLocation();
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView(); }, [hash]);
  const start = (p) => { const first = () => { for (const id of p.courses) { const l = courseById[id].lessons.find((x) => !isLessonDone(useStore.getState(), id, x.id)); if (l) return go(`/learn/${id}/${l.id}`); if (!testPassed(useStore.getState(), id)) return go(`/assessment/${id}`); } return go(p.exam ? '/assessment/exam' : '/house'); }; if (!r.student) r.openEnroll({ path: p.id, then: first }); else { r.saveStudent({ goal: p.id }); r.enroll(p.courses); first(); } };
  return (
    <>
      <PageHead title="Pick the rooms you need"><p>A path is an order to follow. Everything you complete counts in every path it belongs to.</p></PageHead>
      {paths.map((p) => { const v = overallProgress(r, p.courses, Boolean(p.exam)); return (
        <section className="path" id={p.id} key={p.id}><div className="wrap">
          <div className="path-head"><HouseMark size={150} only={[...p.courses, ...(p.exam ? ['exam'] : [])]} /><div><h2>{p.name}</h2><p className="path-sub">{p.title}</p><p>{p.text}</p><p className="meta">{p.who}</p><div className="row"><button className="btn solid big" onClick={() => start(p)}>{v > 0 ? 'Continue this path' : 'Start this path'}</button><span className="meta">{hours(p.courses.reduce((n, id) => n + courseById[id].minutes, 0))}</span></div>{v > 0 && <Progress value={v} label={`${p.name} progress`} />}</div></div>
          <ol className="corridor">{p.courses.map((id) => { const c = courseById[id]; return <li key={id} style={{ '--c': c.colour.solid }}><Link to={`/courses/${id}`}><b>{c.code}</b><strong>{c.short}</strong><span>{c.lessons.length} lessons{courseProgress(r, id) > 0 && `, ${Math.round(courseProgress(r, id) * 100)} %`}</span></Link></li>; })}{p.exam && <li style={{ '--c': '#1B2F57' }}><Link to="/assessment/exam"><b><Icon n="clock" /></b><strong>Final exam</strong><span>25 questions</span></Link></li>}</ol>
        </div></section>); })}
    </>
  );
}
