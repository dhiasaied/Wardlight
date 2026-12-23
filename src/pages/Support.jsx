import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { courseById, courses } from '../data/courses.js';
import { family, interview, jobs, recovery, wellbeing } from '../data/people.js';
import { cleanQuiz, coursePool, mixOptions, shuffle } from '../learning/progress.js';
import { download, useStore } from '../learning/store.js';
import { Icon, PageHead, Tabs, useTitle } from '../components/ui.jsx';
import { Back, english, EnglishOnly, Hub, Listen, PrintButton } from '../components/tools.jsx';
import { tr } from '../i18n/tr.js';
import NotFound from './NotFound.jsx';

const Breath = lazy(() => import('../three/Breath.jsx'));
function Family() {
  const { family: read, readFamily, lang } = useStore(); const first = family.findIndex((s) => !read[s.id]); const [i, setI] = useState(Math.max(0, first)); const s = family[i]; const head = useRef(); const n = family.filter((x) => read[x.id]).length;
  const go = (k) => { setI(k); requestAnimationFrame(() => head.current?.focus()); };
  return (
    <div className="split pocket"><div><ol className="steps">{family.map((x, k) => <li key={x.id}><button aria-current={k === i ? 'step' : undefined} onClick={() => go(k)}><span className={`pane ${read[x.id] ? 'on' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span><span>{x.t}<small>{x.min} min</small></span></button></li>)}</ol><p className="meta">{n} of {family.length} steps read</p></div>
      <article className="plain"><h2 ref={head} tabIndex={-1}>{s.t}</h2><Listen lang={lang} text={[s.t, ...s.p, ...s.do].map(tr).join(' ')} rate={0.85} />{s.p.map((t) => <p key={t}>{t}</p>)}<h3>What you can do</h3><ul className="ticks">{s.do.map((t) => <li key={t}><Icon n="check" />{t}</li>)}</ul><p className="note"><strong>{s.ask}</strong></p>
        <div className="row">{i + 1 < family.length ? <button className="btn solid big" onClick={() => { readFamily(s.id); go(i + 1); }}>I have read this, next step</button> : read[s.id] ? <p><strong>You have finished the path. Come back whenever you need it.</strong></p> : <button className="btn solid big" onClick={() => readFamily(s.id)}>Finish the path</button>}<Link className="btn line big" to="/toolbox/cards">Emergency cards</Link></div></article></div>
  );
}
function Breathing() {
  const [start, setStart] = useState(0); const [t, setT] = useState(0);
  useEffect(() => { if (!start) return undefined; const x = setInterval(() => setT((Date.now() - start) / 1000), 200); return () => clearInterval(x); }, [start]);
  useEffect(() => { if (t >= 120) { setStart(0); } }, [t]); const phase = t % 10 < 4 ? 'Breathe in' : 'Breathe out';
  return (
    <div className="lab"><div className="lab-view"><Suspense fallback={null}><Breath start={start} /></Suspense></div><div className="lab-panel breathe">{start ? <><h3>{phase}</h3><p className="clock">{t % 10 < 4 ? Math.ceil(4 - (t % 10)) : Math.ceil(10 - (t % 10))}</p><p className="meta">Breath {Math.floor(t / 10) + 1} of 12</p><button className="btn line" onClick={() => setStart(0)}>Stop</button></> : <><h3>{t >= 120 ? 'Well done. How do you feel now?' : 'Two minutes of slow breathing'}</h3><p>In through the nose for 4 seconds, out for 6. Shoulders loose, feet on the floor.</p><button className="btn solid big" onClick={() => { setT(0); setStart(Date.now()); }}>{t >= 120 ? 'Once more' : 'Begin'}</button><p className="meta">Stop if you feel dizzy.</p></>}</div></div>
  );
}
function Wellbeing() {
  const [a, setA] = useState({}); const n = Object.keys(a).length; const sum = Object.values(a).reduce((x, y) => x + y, 0); const low = wellbeing.filter((_, i) => a[i] === 0);
  return (
    <><section><div className="lead"><h2>How are you, really?</h2><p>Eight sentences about the last two weeks. This is not a diagnosis, and nothing is saved.</p></div>
      <div className="self-check">{wellbeing.map((t, i) => <fieldset key={t}><legend>{t}</legend><div>{[[0, 'Rarely'], [1, 'Sometimes'], [2, 'Mostly']].map(([v, x]) => <label key={v}><input type="radio" name={`w${i}`} checked={a[i] === v} onChange={() => setA({ ...a, [i]: v })} />{x}</label>)}</div></fieldset>)}</div>
      <div className="card under" role="status">{n < 8 ? <p>{n} of 8 answered</p> : <><h3>{sum >= 12 ? 'You seem to be holding up well' : sum >= 7 ? 'You are running on reserve' : 'This is a lot to carry'}</h3><p>{sum >= 12 ? 'Keep the habits that help you.' : sum >= 7 ? 'Choose one point below and change it this week.' : 'Please talk to someone this week: a friend, your manager or your doctor. You do not have to manage this alone.'}</p>{low.length > 0 && <><p><strong>What is missing most</strong></p><ul>{low.map((t) => <li key={t}>{t}</li>)}</ul></>}</>}</div></section>
      <section className="under"><div className="lead"><h2>Breathe with the lantern</h2></div><Breathing /></section>
      <section className="under"><div className="lead"><h2>Getting your strength back</h2></div><div className="advice">{recovery.map(([t, l]) => <div key={t}><h3>{t}</h3><ul>{l.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div></section></>
  );
}
function Interview() {
  const [i, setI] = useState(0); const [text, setText] = useState(''); const [seen, setSeen] = useState(false); const [ticks, setTicks] = useState([]); const [score, setScore] = useState([]); const x = interview[i];
  const next = () => { setScore([...score, ticks.length]); setI(i + 1); setText(''); setSeen(false); setTicks([]); };
  if (!x) { const got = score.reduce((a, b) => a + b, 0); return <div className="card"><h2>Interview finished</h2><p>You covered {got} of {interview.length * 3} points.</p><p>{got >= 13 ? 'You are ready. Say it aloud once more to a friend.' : 'Do it again tomorrow, out loud. It gets easier each time.'}</p><button className="btn solid" onClick={() => { setI(0); setScore([]); }}>Start again</button></div>; }
  return (
    <div className="split wide-left"><div><EnglishOnly /><p className="lab-count"><strong>{i + 1}</strong> of {interview.length}</p><h2 className="ask" {...english()}>{x.q}</h2><Listen text={x.q} label="Hear the question" /><label className="field under">Your answer<textarea rows="6" value={text} onChange={(e) => setText(e.target.value)} placeholder="Write it, or say it out loud" /></label><p className="row under"><button className="btn solid" disabled={seen} onClick={() => setSeen(true)}>Compare my answer</button></p></div>
      {seen && <div className="card" {...english()}><h3>Tick what you said</h3><ul className="checks">{x.good.map((g, k) => <li key={g}><label><input type="checkbox" checked={ticks.includes(k)} onChange={() => setTicks(ticks.includes(k) ? ticks.filter((y) => y !== k) : [...ticks, k])} />{g}</label></li>)}</ul><p className="lab-sheet"><strong>One possible answer. </strong>{x.sample}</p><button className="btn solid" onClick={next}>{i + 1 < interview.length ? 'Next question' : 'Finish'}</button></div>}</div>
  );
}
const CV = [['Name', 1], ['Phone and email', 1], ['Town', 1], ['Profile in two sentences', 3, 'Calm, reliable care assistant with experience in…'], ['Work experience', 5, 'Year, employer, tasks. Family care counts too.'], ['Training and certificates', 4], ['Languages', 2], ['Driving licence, shifts, start date', 2]];
function Cv() {
  const ref = useRef(); const r = useStore(); const mine = Object.keys(r.certificates).filter((c) => courseById[c]).map((c) => `${tr(courseById[c].title)} (Wardlight)`).join('\n');
  return <><p className="notice"><Icon n="lock" /><span>Your CV is not saved. Print it or save it as a PDF before you leave the page.</span></p><div className="tool-sheet cv" ref={ref}><h2>Curriculum vitae</h2>{CV.map(([t, rows, ph]) => <label key={t} className="field">{t}<textarea rows={rows} placeholder={ph} defaultValue={t === 'Name' ? r.student?.name : t.startsWith('Training') ? mine : ''} /></label>)}</div><div className="row under"><PrintButton of={ref} /></div></>;
}
function Career() {
  const [tab, setTab] = useState('jobs');
  return (
    <><Tabs label="Finding work" value={tab} onChange={setTab} tabs={[['jobs', 'Jobs in care'], ['interview', 'Practise an interview'], ['cv', 'Write a CV']]} /><div className="under">
      {tab === 'jobs' && <><ul className="jobs">{jobs.map((j) => <li key={j.t} style={{ '--c': courseById[j.c].colour.solid }}><h2>{j.t}</h2><p>{j.d}</p><p><strong>A good fit if </strong><span>{j.fit}</span></p><Link to={`/courses/${j.c}`}>{courseById[j.c].title}</Link></li>)}</ul><p className="lead-p">Titles, required diplomas and pay differ from country to country. Check the official requirements where you live. Wardlight certificates do not replace them.</p></>}
      {tab === 'interview' && <Interview />}{tab === 'cv' && <Cv />}</div></>
  );
}
const blank = () => ({ q: '', o: ['', '', '', ''], why: '' });
function Builder({ quiz, onClose }) {
  const { saveQuiz, say } = useStore(); const [title, setTitle] = useState(quiz?.title || ''); const [qs, setQs] = useState(() => (quiz ? quiz.questions.map((x) => ({ ...x, o: [...x.o, '', '', ''].slice(0, 4) })) : [blank()])); const [err, setErr] = useState('');
  const put = (i, patch) => setQs(qs.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const save = (e) => { e.preventDefault(); const filled = qs.filter((x) => x.q.trim()); const z = cleanQuiz({ id: quiz?.id || Math.random().toString(36).slice(2, 9), title, questions: filled }); if (!z || z.questions.length < filled.length) { setErr('Every quiz needs a title, and every question at least two different answers.'); return; } saveQuiz(z); say('Quiz saved.'); onClose(); };
  return (
    <form className="builder" onSubmit={save}><label className="field">Title of the quiz<input value={title} maxLength={100} onChange={(e) => setTitle(e.target.value)} /></label>
      {qs.map((x, i) => <fieldset key={i} className="card"><legend className="sr">Question {i + 1}</legend><div className="row between"><h3>Question {i + 1}</h3>{qs.length > 1 && <button type="button" className="link" onClick={() => setQs(qs.filter((_, k) => k !== i))}>Remove</button>}</div><label className="field">Question<input value={x.q} maxLength={300} onChange={(e) => put(i, { q: e.target.value })} /></label>{x.o.map((o, k) => <label key={k} className="field">{k ? `Wrong answer ${k}` : 'Right answer'}<input value={o} maxLength={200} onChange={(e) => put(i, { o: x.o.map((y, m) => (m === k ? e.target.value : y)) })} /></label>)}<label className="field">Explanation<input value={x.why} maxLength={400} onChange={(e) => put(i, { why: e.target.value })} /></label></fieldset>)}
      <p className="error" role="alert">{err}</p><div className="row"><button type="button" className="btn line" onClick={() => setQs([...qs, blank()])}>Add a question</button><button className="btn solid">Save the quiz</button><button type="button" className="link" onClick={onClose}>Cancel</button></div></form>
  );
}
const LETTERS = ['A', 'B', 'C', 'D'];
function Session({ quiz, onClose }) {
  const list = useMemo(() => quiz.questions.map((x) => mixOptions(x)), [quiz]); const [i, setI] = useState(0); const [show, setShow] = useState(false); const [votes, setVotes] = useState({}); const [right, setRight] = useState({}); const box = useRef(); const q = list[i]; const total = Object.values(votes).reduce((a, b) => a + b, 0);
  const step = (d) => { setI(Math.max(0, Math.min(list.length, i + d))); setShow(false); setVotes({}); };
  const reveal = () => { setShow(true); setRight({ ...right, [i]: [votes[q.options.findIndex((o) => o.right)] || 0, total] }); };
  useEffect(() => { box.current.focus(); box.current.requestFullscreen?.().catch(() => {}); return () => { if (document.fullscreenElement) document.exitFullscreen(); }; }, []);
  const key = (e) => { if (e.target.tagName === 'BUTTON' && [' ', 'Enter'].includes(e.key)) return; if (e.key === 'ArrowRight') (show || !q ? step(1) : reveal()); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'Escape' && !document.fullscreenElement) onClose(); };
  const sum = Object.values(right).reduce(([a, b], [c, d]) => [a + c, b + d], [0, 0]);
  return (
    <div className="session" ref={box} tabIndex={-1} role="dialog" aria-label={quiz.title} onKeyDown={key}><header><strong translate="no">{quiz.title}</strong><span>{q ? `${i + 1} of ${list.length}` : ''}</span><button className="btn ghost" onClick={onClose}>End the session</button></header>
      {q ? <div className="session-main"><h1 translate="no">{q.q}</h1><ol>{q.options.map((o, k) => <li key={o.text} className={show ? (o.right ? 'right' : 'dim') : ''}><b translate="no">{LETTERS[k]}</b><span translate="no">{o.text}</span><button aria-label={`Add a vote for ${LETTERS[k]}`} disabled={show} onClick={() => setVotes({ ...votes, [k]: (votes[k] || 0) + 1 })}>{votes[k] || 0}</button></li>)}</ol>{show && q.why && <p className="session-why" translate="no">{q.why}</p>}</div>
        : <div className="session-main end"><h1>Thank you, everyone</h1><p>{sum[1] ? `${sum[0]} of ${sum[1]} votes were right.` : 'Which question did you talk about the most?'}</p></div>}
      <footer><button className="btn ghost" disabled={!i} onClick={() => step(-1)}>Previous</button>{q && (show ? <button className="btn lamp big" onClick={() => step(1)}>{i + 1 < list.length ? 'Next question' : 'Finish'}</button> : <button className="btn lamp big" onClick={reveal}>Show the answer</button>)}</footer></div>
  );
}
function Trainer() {
  const { quizzes, saveQuiz, removeQuiz, say } = useStore(); const [edit, setEdit] = useState(null); const [run, setRun] = useState(null); const [c, setC] = useState('m1'); const [n, setN] = useState(8); const [sure, setSure] = useState(null);
  const load = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; let z = null; try { const d = JSON.parse(await f.text()); z = d?.app === 'wardlight-quiz' ? cleanQuiz(d.quiz) : null; } catch { z = null; } if (z) { saveQuiz(quizzes.some((q) => q.id === z.id && q.title !== z.title) ? { ...z, id: `${z.id}b` } : z); say('Quiz imported.'); } else say('That file is not a Wardlight quiz.'); };
  if (edit) return <Builder quiz={edit === 'new' ? null : edit} onClose={() => setEdit(null)} />;
  return (
    <><div className="split wide-left"><div><div className="row between"><h2>Your quizzes</h2><div className="row"><label className="btn line file">Import<input type="file" accept="application/json,.json" onChange={load} /></label><button className="btn solid" onClick={() => setEdit('new')}>New quiz</button></div></div>
      {quizzes.length ? <ul className="quiz-list">{quizzes.map((q) => <li key={q.id}><div><h3 translate="no">{q.title}</h3><p className="meta">{q.questions.length} questions</p></div><div className="row"><button className="btn solid" onClick={() => setRun(q)}>Present</button><button className="btn line" onClick={() => setEdit(q)}>Edit</button><button className="btn line" onClick={() => download(`wardlight-quiz-${q.id}.json`, JSON.stringify({ app: 'wardlight-quiz', version: 1, quiz: q }, null, 2), 'application/json')}>Share as a file</button>{sure === q.id ? <button className="btn danger" onClick={() => { removeQuiz(q.id); setSure(null); }}>Yes, delete</button> : <button className="link" onClick={() => setSure(q.id)}>Delete</button>}</div></li>)}</ul> : <p className="empty">No quiz yet. Write one, or import a file from a colleague.</p>}</div>
      <div className="card"><h2>Use a Wardlight course</h2><label className="field">Course<select value={c} onChange={(e) => setC(e.target.value)}>{courses.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}</select></label><label className="field">Questions<select value={n} onChange={(e) => setN(Number(e.target.value))}>{[5, 8, 12].map((x) => <option key={x}>{x}</option>)}</select></label><button className="btn lamp" onClick={() => setRun({ title: courseById[c].title, questions: shuffle(coursePool(c)).slice(0, n) })}>Present on the big screen</button><EnglishOnly /></div></div>
      <section className="under"><h2>A session in five steps</h2><ol className="say-list">{['Connect the screen and open the quiz.', 'Read the question aloud and give ten seconds of silence.', 'Count hands and click the number beside each answer.', 'Let somebody explain their choice before you show the answer.', 'Arrow keys work too: right for next, left for back.'].map((t) => <li key={t}><span>{t}</span></li>)}</ol><p className="lead-p">Skills are signed in the <Link to="/house/logbook">skills logbook</Link> of each student.</p></section>{run && <Session quiz={run} onClose={() => setRun(null)} />}</>
  );
}
const spaces = [
  { id: 'family', pic: 'thanks', c: '#8C3A5E', t: 'For families', d: 'Six short steps in plain language for those who care for someone at home.', C: Family },
  { id: 'wellbeing', pic: 'breath', c: '#1F7F62', t: 'Your wellbeing', d: 'A quick check, two minutes of breathing and advice that fits between shifts.', C: Wellbeing },
  { id: 'career', pic: 'nurse', c: '#2F69B8', t: 'Finding work', d: 'Jobs in care, an interview to practise and a CV to print.', C: Career },
  { id: 'trainer', pic: 'yes', c: '#46566B', t: 'For trainers', d: 'Run a group session, write your own quizzes and share them as files.', C: Trainer },
];
export function Support() {
  useTitle('Support');
  return <><PageHead title="Who cares for the carers?"><p>We try to. Help for families, for tired days, for job hunting and for trainers.</p></PageHead><section className="band"><div className="wrap"><Hub items={[...spaces.map((x) => ({ ...x, to: `/support/${x.id}` })), { to: '/community', pic: 'phone', c: '#5B4B9A', t: 'Community', d: 'Boards for notices, questions and introductions.' }, { to: '/help', pic: 'wait', c: '#0F7387', t: 'Help', d: 'Frequent questions and a way to write to us.' }]} /></div></section></>;
}
export function Space() {
  const { space } = useParams(); const x = spaces.find((y) => y.id === space); useTitle(x?.t);
  if (!x) return <NotFound />;
  return <><PageHead colour={x.c} title={x.t} crumb={<Back to="/support">Support</Back>}><p>{x.d}</p></PageHead><section className="band tool" style={{ '--c': x.c }}><div className="wrap"><x.C /></div></section></>;
}
