import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { courseById } from '../data/courses.js';
import { caseOf } from '../data/daily.js';
import { endingsOf, stories, storyById } from '../data/stories.js';
import { isoDay, mixOptions, shuffle } from '../learning/progress.js';
import { dueNow, pile } from '../learning/review.js';
import { useStore } from '../learning/store.js';
import { Icon, PageHead, Progress, useTitle } from '../components/ui.jsx';
import { Back, english, EnglishOnly, Hub, Listen } from '../components/tools.jsx';
import { locale } from '../i18n/tr.js';
import NotFound from './NotFound.jsx';

const Lab = lazy(() => import('../three/labs/Labs.jsx'));
const Scene = lazy(() => import('../three/StoryScene.jsx'));

export function Practice() {
  useTitle('Practice'); const r = useStore(); const due = dueNow(r.review).length; const today = r.daily[isoDay(new Date())] !== undefined;
  return (
    <><PageHead title="Practise before it counts"><p>Situations from real working days, with invented residents. Nobody gets hurt here.</p></PageHead>
      <section className="band"><div className="wrap"><Hub items={[
        { to: '/practice/shift', pic: 'nurse', c: '#2F69B8', t: 'Shift', d: 'One day from 7 to 15 h. Set priorities, handle surprises, hand over.' },
        { to: '/practice/stories', pic: 'help', c: '#5B4B9A', t: 'Stories', d: 'Four stories in which every decision changes what happens next.' },
        { to: '/practice/today', pic: 'wait', c: '#B9500F', t: 'Case of the day', d: today ? 'Done for today. A new one comes tomorrow.' : 'Two minutes, one situation, one decision.' },
        { to: '/practice/review', pic: 'light', c: '#1F7F62', t: 'Missed questions', d: due ? `${due} questions are ready to try again.` : 'Questions you got wrong come back at the right time.' },
        { to: '/practice/shoes', pic: 'glasses', c: '#A83F78', t: 'In the resident’s shoes', d: 'Blurred sight, poor hearing, trembling hands, no idea where you are.' },
      ]} /></div></section></>
  );
}

const ENDS = { good: 'A good ending', mixed: 'A mixed ending', poor: 'A bad ending' };
export function Stories() {
  useTitle('Stories'); const seen = useStore((s) => s.stories);
  return (
    <><PageHead title="Stories that turn on a word" crumb={<Back to="/practice">Practice</Back>}><p>Read, decide, live with it. Then go back and try the other way.</p></PageHead>
      <section className="band"><div className="wrap"><EnglishOnly /><ul className="lesson-rows story-rows">{stories.map((s) => { const all = endingsOf(s).length; const n = (seen[s.id] || []).length; return <li key={s.id}><Link to={`/practice/stories/${s.id}`} style={{ '--c': courseById[s.colour].colour.solid }}><b>{all}</b><span {...english()}><strong>{s.title}</strong>{s.about}</span><em>{n ? `${n} of ${all} endings seen` : `${all} endings`}</em><Icon n="arrow" /></Link></li>; })}</ul></div></section></>
  );
}
export function Story() {
  const { id } = useParams(); const s = storyById[id]; useTitle(s?.title); const see = useStore((x) => x.seeEnding); const seen = useStore((x) => x.stories); const [path, setPath] = useState([]); const head = useRef();
  useEffect(() => setPath(s ? [s.first] : []), [id]);
  const at = path[path.length - 1] || s?.first; const n = s?.scenes[at]; const o = useMemo(() => shuffle(n?.o || []), [at, path.length]);
  if (!s) return <NotFound />;
  const c = courseById[s.colour].colour; const all = endingsOf(s);
  const go = (to) => { setPath([...path, to]); if (s.scenes[to].end) see(s.id, to); requestAnimationFrame(() => head.current?.focus({ preventScroll: true })); };
  return (
    <div style={{ '--c': c.solid, '--d': c.deep, '--tint': c.tint }}><header className="lesson-head"><div className="wrap"><Back to="/practice/stories">Stories</Back><h1 {...english()}>{s.title}</h1><p {...english()}>{s.who}</p></div></header>
      <section className="wrap story"><EnglishOnly />
        <div className="lab"><div className="lab-view"><Suspense fallback={null}><Scene look={{ ...s.person, pose: n.pose, mood: n.mood }} colour={c} name={s.id + n.pose} label={s.who} /></Suspense></div>
          <div className="lab-panel" {...english()}><p className="lab-count">Scene <strong>{path.length}</strong></p>
            {n.end ? <div className={`ending ${n.end}`}><p>{ENDS[n.end]}</p><h2 ref={head} tabIndex={-1}>{n.title}</h2><p>{n.t}</p><p className="lab-sheet">{n.learn}</p><div className="row"><button className="btn solid" onClick={() => setPath(path.slice(0, -1))}>Go back one decision</button><button className="btn line" onClick={() => setPath([s.first])}>Start again</button></div></div>
              : <><h2 className="story-text" ref={head} tabIndex={-1}>{n.t}</h2><Listen text={n.t} /><ul className="lab-list">{o.map(([t, to]) => <li key={t}><button onClick={() => go(to)}>{t}</button></li>)}</ul></>}</div></div>
        <div className="endings"><p>{(seen[s.id] || []).length} of {all.length} endings seen</p><span className="lamps" aria-hidden="true">{all.map((e) => <i key={e} className={(seen[s.id] || []).includes(e) ? 'on' : ''} />)}</span></div>
      </section></div>
  );
}

const LIMIT = 120;
export function Today() {
  useTitle('Case of the day'); const r = useStore(); const now = useMemo(() => new Date(), []); const key = isoDay(now); const c = useMemo(() => caseOf(now), [now]); const mixed = useMemo(() => mixOptions({ ...c, q: c.t }), [c]); const [start, setStart] = useState(null); const [left, setLeft] = useState(LIMIT); const [pick, setPick] = useState(null); const before = r.daily[key]; const over = left <= 0; const end = pick !== null || over;
  useEffect(() => { if (!start || end) return undefined; const t = setInterval(() => setLeft(Math.max(0, LIMIT - Math.floor((Date.now() - start) / 1000))), 250); return () => clearInterval(t); }, [start, end]);
  useEffect(() => { if (start && over) r.setDaily(0); }, [over]);
  const choose = (i) => { setPick(i); r.setDaily(mixed.options[i].right ? 2 : 1); };
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(now); d.setDate(d.getDate() - 6 + i); return d; });
  return (
    <><PageHead colour={courseById[c.c].colour.solid} title="Case of the day" crumb={<Back to="/practice">Practice</Back>} side={<p className="score"><strong>{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</strong></p>}><p>{now.toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' })}</p></PageHead>
      <section className="band" style={{ '--c': courseById[c.c].colour.solid, '--d': courseById[c.c].colour.deep }}><div className="wrap split wide-left"><div><EnglishOnly />
        {!start ? <div className="lead"><h2>Two minutes, one decision</h2><p>The clock starts when you open the case.</p><p><button className="btn lamp big" onClick={() => setStart(Date.now())}>{before === undefined ? 'Open the case' : 'Read it again'}</button></p></div>
          : <div {...english()}><fieldset className="question big"><legend>{c.t}</legend>{mixed.options.map((o, i) => <label key={o.text} className={`answer ${end && o.right ? 'right' : ''} ${pick === i && !o.right ? 'wrong' : ''}`}><input type="radio" name="daily" disabled={end} checked={pick === i} onChange={() => choose(i)} />{o.text}</label>)}</fieldset>
            <div role="status">{end && <div className="card"><h2>{over && pick === null ? 'Time is up' : mixed.options[pick]?.right ? 'Good decision' : 'Look at it this way'}</h2><p>{c.why}</p><p><Link to={`/courses/${c.c}`}>{courseById[c.c].title}</Link></p></div>}</div></div>}</div>
        <div className="card"><h2>This week</h2><ul className="week-lamps">{week.map((d) => { const v = r.daily[isoDay(d)]; return <li key={d.getDate()}><span className={`pane ${v ? 'on' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span><span>{d.toLocaleDateString(locale(), { weekday: 'short' })}</span><span className="sr">{v === undefined ? 'not played' : v === 2 ? 'right' : 'played'}</span></li>; })}</ul><p className="meta">One lamp for each case you try. A missed day costs nothing.</p></div></div></section></>
  );
}

export function Review() {
  useTitle('Missed questions'); const r = useStore(); const [list, setList] = useState(() => dueNow(r.review)); const [i, setI] = useState(0); const [pick, setPick] = useState(null); const x = list[i]; const all = pile(r.review); const mixed = useMemo(() => x && mixOptions(x.question), [x]);
  const choose = (k) => { setPick(k); r.reviewed(x.key, mixed.options[k].right); };
  const next = () => { setPick(null); setI(i + 1); };
  const early = () => { setList(shuffle(pile(useStore.getState().review)).slice(0, 10)); setI(0); setPick(null); };
  const days = (t) => Math.max(1, Math.ceil((t - Date.now()) / 864e5));
  return (
    <><PageHead title="Missed questions" crumb={<Back to="/practice">Practice</Back>}><p>A wrong answer comes back after 1 day. Each right answer makes the wait longer: 3, 7, 14, then 30 days.</p></PageHead>
      <section className="band"><div className="wrap split wide-left"><div>{x ? <div style={{ '--c': x.course.colour.solid, '--d': x.course.colour.deep }}><div className="test-top"><p><strong>Question {i + 1}</strong> of {list.length}</p><Progress value={i / list.length} label="Answered" /></div><EnglishOnly />
        <div {...english()}><fieldset className="question big review-q" key={x.key}><legend>{x.question.q}</legend>{mixed.options.map((o, k) => <label key={o.text} className={`answer ${pick !== null && o.right ? 'right' : ''} ${pick === k && !o.right ? 'wrong' : ''}`}><input type="radio" name="rev" disabled={pick !== null} checked={pick === k} onChange={() => choose(k)} />{o.text}</label>)}</fieldset></div>
        {pick !== null && <div className="card" role="status"><p {...english()}>{x.question.why}</p>{x.question.lesson && <p><Link to={`/learn/${x.course.id}/${x.question.lesson.id}`}>Open the lesson</Link></p>}<button className="btn solid" onClick={next}>{i + 1 < list.length ? 'Next question' : 'Finish'}</button></div>}</div>
        : <div className="lead"><h2>{all.length ? 'Nothing due right now' : 'No missed questions'}</h2><p>{all.length ? (days(all[0].due) === 1 ? 'The next one is ready tomorrow.' : `The next one is ready in ${days(all[0].due)} days.`) : 'When you answer wrongly in a lesson or an assessment, the question waits for you here.'}</p>{all.length > 0 && <p><button className="btn solid" onClick={early}>Practise them now</button></p>}</div>}</div>
        <div className="card"><h2>Your pile</h2><ul className="boxes">{[1, 3, 7, 14, 30].map((d, b) => <li key={d}><span>{d === 1 ? 'After 1 day' : `After ${d} days`}</span><strong>{all.filter((q) => q.box === b).length}</strong></li>)}</ul></div></div></section></>
  );
}
export function Shoes() {
  useTitle('In the resident’s shoes'); const m = courseById.m11; const lab = { type: 'senses', title: 'In the resident’s shoes', modes: ['blur', 'hearing', 'tremor', 'lost'] };
  return (
    <div style={{ '--c': m.colour.solid, '--d': m.colour.deep, '--tint': m.colour.tint }}><PageHead colour={m.colour.solid} title="In the resident’s shoes" crumb={<Back to="/practice">Practice</Back>}><p>Four small tasks, first the way some residents live them, then with the right help.</p></PageHead>
      <section className="band"><div className="wrap"><Suspense fallback={<div className="lab-wait" />}><Lab lab={lab} colour={m.colour} onDone={() => {}} /></Suspense><p className="lead-p">This is a simplified impression. Every person lives it differently, so ask them.</p></div></section></div>
  );
}
