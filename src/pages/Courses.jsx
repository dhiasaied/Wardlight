import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { annex, core, courses, labNames, lessonCount } from '../data/courses.js';
import { courseProgress, isLessonDone, testPassed } from '../learning/progress.js';
import { useStore, isCalm } from '../learning/store.js';
import { Icon, PageHead, Progress, hours, useTitle } from '../components/ui.jsx';

function Doors({ list, first }) {
  const r = useStore(); const [open, setOpen] = useState(first);
  return (
    <div className="wrap doors">{list.map((c) => (
      <article key={c.id} className={`door ${open === c.id ? 'open' : ''}`} style={{ '--c': c.colour.solid, '--d': c.colour.deep }} onMouseEnter={() => setOpen(c.id)} onFocus={() => setOpen(c.id)}>
        <img src={`/rooms/${c.id}.webp`} alt="" width="900" height="600" loading="lazy" />
        <div className="door-body"><span className="door-no">{c.code}</span><h2><Link to={`/courses/${c.id}`}>{c.title}</Link></h2><div className="door-more"><p>{c.tagline}</p><p className="meta">{c.lessons.length} lessons, {hours(c.minutes)}{testPassed(r, c.id) && ', passed'}</p><Progress value={courseProgress(r, c.id)} label={`${c.short} progress`} /></div></div>
      </article>))}</div>
  );
}
export default function Courses() {
  useTitle('Courses'); const r = useStore(); const [q, setQ] = useState(''); const [lab, setLab] = useState(''); const ref = useRef();
  useGSAP(() => { if (!isCalm()) gsap.from('.door', { yPercent: 14, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: 'all' }); }, { scope: ref });
  const rows = courses.flatMap((c) => c.lessons.map((l) => ({ c, l }))).filter(({ c, l }) => (!lab || l.lab.type === lab) && `${l.title} ${l.summary} ${l.terms.join(' ')} ${c.title}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <PageHead title="Two houses, thirteen courses"><p>Open a door. Each course has its own room, colour and set of labs. The main house leads to the final exam. In the annex you choose what you need.</p><p><Link to="/paths">See the learning paths</Link></p></PageHead>
      <section className="doors-wrap" ref={ref}><h2 className="wrap wing">The main house</h2><Doors list={core} first="m1" /><h2 className="wrap wing">The annex</h2><Doors list={annex.slice(0, 4)} first="m6" /><div className="wing-gap" /><Doors list={annex.slice(4)} first="m10" /></section>
      <section className="band"><div className="wrap">
        <div className="lead"><h2>All {lessonCount} lessons</h2></div>
        <div className="filters"><label className="field">Search lessons<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “choking” or “bed”" /></label><label className="field">Lab type<select value={lab} onChange={(e) => setLab(e.target.value)}><option value="">All labs</option>{Object.entries(labNames).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label></div>
        <ul className="lesson-rows">{rows.map(({ c, l }) => <li key={c.id + l.id}><Link to={`/learn/${c.id}/${l.id}`} style={{ '--c': c.colour.solid }}><b>{c.code}</b><span><strong>{l.title}</strong>{l.summary}</span><em>{labNames[l.lab.type]}</em><em>{l.minutes} min</em>{isLessonDone(r, c.id, l.id) ? <span className="lit"><Icon n="check" s={16} />Done</span> : <Icon n="arrow" />}</Link></li>)}</ul>
        {!rows.length && <p className="empty">No lesson matches. <button className="link" onClick={() => { setQ(''); setLab(''); }}>Clear the search</button></p>}
      </div></section>
    </>
  );
}
