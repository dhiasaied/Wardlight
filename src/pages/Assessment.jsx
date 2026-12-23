import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { courseById, PROGRAMME } from '../data/courses.js';
import { allLessonsDone, buildTest, examOpen, RULES } from '../learning/progress.js';
import { useStore } from '../learning/store.js';
import { Icon, PageHead, Progress, useTitle } from '../components/ui.jsx';
import { EnglishOnly } from '../components/tools.jsx';
import NotFound from './NotFound.jsx';

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function Test({ id, onEnd }) {
  const list = useMemo(() => buildTest(id), [id]); const [i, setI] = useState(0); const [a, setA] = useState({}); const exam = id === 'exam'; const end = useRef(Date.now() + RULES.exam.minutes * 60000); const [left, setLeft] = useState(RULES.exam.minutes * 60); const latest = useRef(a); latest.current = a; const over = useRef(false); const q = list[i]; const n = Object.keys(a).length; const title = useRef();
  const finish = () => { if (over.current) return; over.current = true; onEnd(list.map((x, k) => ({ ...x, picked: latest.current[k] }))); };
  useEffect(() => { if (!exam) return undefined; const t = setInterval(() => { const s = Math.max(0, Math.round((end.current - Date.now()) / 1000)); setLeft(s); if (!s) finish(); }, 500); return () => clearInterval(t); }, []);
  const go = (k) => { setI(k); requestAnimationFrame(() => title.current?.focus()); };
  return (
    <div className="wrap test"><EnglishOnly />
      <div className="test-top"><p><strong>Question {i + 1}</strong> of {list.length}</p>{exam && <p className={left < 120 ? 'late' : ''}><Icon n="clock" s={18} /> <span role="timer">{clock(left)}</span></p>}<Progress value={n / list.length} label="Answered" /></div>
      <fieldset className="question big" key={i}><legend ref={title} tabIndex={-1}>{q.q}</legend>{q.options.map((o, k) => <label key={o.text} className={`answer ${a[i] === k ? 'chosen' : ''}`}><input type="radio" name={`t${i}`} checked={a[i] === k} onChange={() => setA({ ...a, [i]: k })} />{o.text}</label>)}</fieldset>
      <div className="row between"><button className="btn line" disabled={!i} onClick={() => go(i - 1)}>Previous</button>{i + 1 < list.length ? <button className="btn solid" onClick={() => go(i + 1)}>Next</button> : <button className="btn lamp big" onClick={finish} disabled={n < list.length}>{n < list.length ? `${list.length - n} left to answer` : 'Hand in'}</button>}</div>
      <nav className="dots" aria-label="Questions">{list.map((_, k) => <button key={k} aria-current={k === i} className={a[k] !== undefined ? 'on' : ''} onClick={() => go(k)}>{k + 1}</button>)}</nav>
    </div>
  );
}
export default function Assessment() {
  const { id } = useParams(); const exam = id === 'exam'; const c = courseById[id]; const r = useStore(); const [phase, setPhase] = useState('intro'); const [sheet, setSheet] = useState([]); const [round, setRound] = useState(0);
  useTitle(exam ? 'Final exam' : 'Assessment'); useEffect(() => setPhase('intro'), [id]);
  if (!exam && !c) return <NotFound />;
  const rule = exam ? RULES.exam : RULES.assessment; const open = exam ? examOpen(r) : allLessonsDone(r, id); const score = sheet.filter((q) => q.options[q.picked]?.right).length; const ok = score >= rule.pass; const best = r.tests[id];
  const begin = () => { const run = () => { setRound(round + 1); setPhase('test'); window.scrollTo(0, 0); }; r.student ? run() : r.openEnroll({ then: run }); };
  const end = (s) => { const n = s.filter((q) => q.options[q.picked]?.right).length; setSheet(s); r.recordTest(id, n, s.length); r.remember(s.filter((q) => !q.options[q.picked]?.right).map((q) => ({ course: q.course, q: q.q }))); setPhase('result'); window.scrollTo(0, 0); };
  const weak = [...new Set(sheet.filter((q) => !q.options[q.picked]?.right).map((q) => q.course))];
  return (
    <>
      <PageHead colour={c?.colour.solid} title={phase === 'result' ? (ok ? (exam ? 'The lantern is lit' : 'Passed') : 'Not this time') : exam ? 'Final exam' : `${c.short}: assessment`} side={phase === 'result' && <p className="score"><strong>{score}</strong>of {sheet.length}</p>}>
        {phase === 'intro' && <p>{exam ? PROGRAMME.title : c.title}</p>}{phase === 'result' && <p>{ok ? 'Your certificate is ready.' : `You need ${rule.pass}. The answers you missed are below, each with its explanation.`}</p>}</PageHead>
      {phase === 'intro' && <section className="band"><div className="wrap split"><ul className="ticks"><li><Icon n="check" />{rule.count} questions drawn at random{exam && ', five from each course'}</li><li><Icon n="check" />{rule.pass} correct answers to pass</li><li><Icon n="check" />{exam ? `${rule.minutes} minutes. Unanswered questions count as wrong when time runs out` : 'No time limit'}</li><li><Icon n="check" />You can retake it, with a new set of questions</li></ul>
        <div>{open ? <><button className="btn lamp big" onClick={begin}>{best ? 'Take it again' : 'Begin'}</button>{best && <p className="meta">Best result so far: {best.best} of {best.total}</p>}</> : <div className="locked-box"><Icon n="lock" s={30} /><p>{exam ? 'The final exam opens when all five course assessments are passed.' : 'This assessment opens when every lesson in the course is complete.'}</p><Link className="btn solid" to={exam ? '/house' : `/courses/${id}`}>{exam ? 'See what is left' : 'Back to the course'}</Link></div>}</div></div></section>}
      {phase === 'test' && <Test key={round} id={id} onEnd={end} />}
      {phase === 'result' && <section className="band"><div className="wrap review"><div className="row">{ok && <Link className="btn lamp big" to="/house/certificates">See your certificate</Link>}<button className={`btn big ${ok ? 'line' : 'solid'}`} onClick={begin}>Take it again</button>{!ok && weak.slice(0, 4).map((w) => <Link key={w} className="btn line big" to={`/courses/${w}`}>Review {courseById[w].short.toLowerCase()}</Link>)}</div>
        {sheet.some((q) => !q.options[q.picked]?.right) && <p className="lead-p">The questions you missed will come back in <Link to="/practice/review">Missed questions</Link>.</p>}<ol>{sheet.map((q) => { const right = q.options[q.picked]?.right; return <li key={q.q} className={right ? 'right' : 'wrong'}><h2>{q.q}</h2><p>{right ? 'Your answer' : 'You answered'}: {q.options[q.picked]?.text || 'nothing'}</p>{!right && <p><strong>Correct: {q.o[0]}</strong></p>}<p className="meta">{q.why}</p></li>; })}</ol></div></section>}
    </>
  );
}
