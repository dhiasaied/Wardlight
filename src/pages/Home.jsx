import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { annex, core, courses, courseById, lessonCount, paths, PROGRAMME } from '../data/courses.js';
import { faq } from '../data/support.js';
import { useStore, isCalm } from '../learning/store.js';
import { nextStep } from '../learning/progress.js';
import { drawCertificate } from '../learning/certificate.js';
import { HouseMark, Icon, Plate, Switch, hours, useTitle } from '../components/ui.jsx';
import { scrollToY } from '../App.jsx';
import { Guard, HouseCanvas } from '../three/Stage.jsx';
import { createHouse } from '../three/House.jsx';

const Lab = lazy(() => import('../three/labs/Labs.jsx'));
const SCENES = ['wide', 'm1', 'm2', 'm3', 'm4', 'm5', 'dawn'];


function Tour() {
  const live = useMemo(() => createHouse(), []); const rig = useRef({ t: 0 }); const track = useRef(); const [active, setActive] = useState(true); const [ready, setReady] = useState(false); const [hover, setHover] = useState(null);
  const off = useRef({}); const seen = useRef(0); const [, redraw] = useState(0); const [bed, setBed] = useState(false); const [aed, setAed] = useState(false); const [music, setMusic] = useState(true);
  const student = useStore((s) => s.student); const openEnroll = useStore((s) => s.openEnroll); const record = useStore(); const go = useNavigate(); const next = nextStep(record);
  const light = () => { const t = rig.current.t; SCENES.slice(1, 6).forEach((id, i) => { live.lit[id] = off.current[id] ? 0 : t > i + 0.55 || t > 5.4 ? 1 : 0; }); live.lit.lantern = t > 5.5 ? 1 : 0; live.day = gsap.utils.clamp(0, 1, (t - 5.2) / 0.7); const n = SCENES[Math.round(t)]; live.focus = courseById[n] ? n : null; };
  useGSAP(() => {
    const st = ScrollTrigger.create({ trigger: track.current, start: 'top top', end: 'bottom bottom', onUpdate: (s) => { rig.current.t = s.progress * (SCENES.length - 1); light(); const n = Math.round(rig.current.t); if (n !== seen.current) { seen.current = n; redraw((x) => x + 1); } }, onToggle: () => {} });
    ScrollTrigger.create({ trigger: track.current, start: 'top bottom', end: 'bottom top', onToggle: (s) => setActive(s.isActive) });
    if (!isCalm()) {
      gsap.from('.hero h1 span', { yPercent: 110, duration: 0.9, stagger: 0.09, ease: 'power4.out', delay: 0.1 });
      gsap.from('.hero-side > *', { y: 22, autoAlpha: 0, duration: 0.6, stagger: 0.09, delay: 0.5, clearProps: 'all' });
      gsap.utils.toArray('.stop-panel').forEach((p) => gsap.from(p, { y: 70, autoAlpha: 0, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 78%', toggleActions: 'play none none reverse' } }));
    }
    return () => st.kill();
  }, { scope: track });
  const visit = (id) => { const i = id === 'hall' ? 0 : SCENES.indexOf(id); const el = track.current; scrollToY(el.offsetTop + ((el.offsetHeight - innerHeight) * i) / (SCENES.length - 1)); };
  const toggle = (id) => { off.current[id] = !off.current[id]; light(); redraw((x) => x + 1); };
  return (
    <section className="tour" ref={track} aria-label="A walk through the house">
      <div className="tour-back"><div className={`tour-canvas ${ready ? 'ready' : ''} ${hover ? 'point' : ''}`}>
        <Guard fallback={<img src="/rooms/house.webp" alt="The Wardlight house, with its six rooms open to view" />}><HouseCanvas live={live} shots={SCENES} rig={rig} active={active} onReady={() => setReady(true)} onRoom={(id) => rig.current.t < 0.5 && visit(id)} onHover={(id) => setHover(rig.current.t < 0.5 ? id : null)} label="A cutaway care residence with a bedroom, clinic, living room, kitchen, hall and first aid bay" /></Guard>
        {hover && hover !== 'hall' && <p className="room-tag"><b>{courseById[hover].room}</b>{courseById[hover].short}</p>}
      </div></div>
      <div className="stop hero"><div className="wrap">
        <h1><span className="line"><span>Learn to care,</span></span><span className="line"><span>one room at a time</span></span></h1>
        <div className="hero-side"><p>Wardlight is a training house for sociosanitary care. Finish a lesson and its lamp comes on.</p><div className="row">{student ? <Link className="btn lamp big" to={next.to}>Continue learning</Link> : <button className="btn lamp big" onClick={() => openEnroll({ then: () => go('/house') })}>Enroll now</button>}<button className="btn ghost big" onClick={() => visit('m1')}>Walk through the house</button></div></div>
      </div></div>
      {core.map((c) => (
        <div className="stop" key={c.id}><div className="wrap"><article className="stop-panel" style={{ '--c': c.colour.solid }}>
          <header><b>{c.code}</b>{c.room}</header>
          <h2>{c.title}</h2><p>{c.tagline}</p>
          <ul>{c.lessons.map((l) => <li key={l.id}><Link to={`/learn/${c.id}/${l.id}`}>{l.title}<Icon n="arrow" s={18} /></Link></li>)}</ul>
          <div className="row"><Link className="btn solid" to={`/courses/${c.id}`}>Open the course</Link>
            <Switch on={!off.current[c.id]} onClick={() => toggle(c.id)}>Lamp</Switch>
            {c.id === 'm1' && <Switch on={bed} onClick={() => { setBed(!bed); live.bed.current = { back: bed ? 25 : 68, height: 0.44 }; }}>Sit her up</Switch>}
            {c.id === 'm4' && <Switch on={music} onClick={() => { setMusic(!music); live.spin.current = !music; }}>Record</Switch>}
            {c.id === 'm5' && <Switch on={aed} onClick={() => { setAed(!aed); live.aed.current = !aed; }}>Open AED</Switch>}</div>
        </article></div></div>
      ))}
      <div className="stop dawn"><div className="wrap"><article className="stop-panel" style={{ '--c': '#1B2F57' }}>
        <header><HouseMark size={30} only={['m1', 'm2', 'm3', 'm4', 'm5', 'exam']} />The roof lantern</header><h2>Every lamp on, and then the lantern</h2><p>Pass the five assessments of this house and the final exam opens. It lights the lantern and earns you the certificate for the whole programme, {PROGRAMME.title}.</p>
        <div className="row"><Link className="btn solid" to="/paths">See the learning paths</Link></div></article></div></div>
    </section>
  );
}

function Near({ children, h = 600 }) {
  const ref = useRef(); const [on, setOn] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '300px' }); o.observe(ref.current); return () => o.disconnect(); }, []);
  return <div ref={ref} style={{ minHeight: h }}>{on && children}</div>;
}
function CertificateTry() {
  const [name, setName] = useState(''); const ref = useRef(); const openEnroll = useStore((s) => s.openEnroll); const today = useMemo(() => Date.now(), []);
  useEffect(() => { drawCertificate(ref.current, { id: 'programme', name: name.trim() || 'Your name', at: today, preview: true }); }, [name]);
  return (
    <section className="cert-try"><div className="wrap">
      <div><h2>Put your name on the wall</h2><p>Each course ends with an assessment and a certificate you can print or download. Try yours for size.</p>
        <label className="field">Your name<input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="As you want it printed" autoComplete="off" /></label>
        <button className="btn lamp big" onClick={() => openEnroll()}>Enroll to earn it</button></div>
      <div className="hung"><i className="hook" /><canvas ref={ref} role="img" aria-label={`Preview of the programme certificate for ${name || 'your name'}`} /></div>
    </div></section>
  );
}

export default function Home() {
  useTitle(); const demo = courseById.m3; const root = useRef();
  useGSAP(() => { if (isCalm()) return; gsap.utils.toArray('.how-step').forEach((el, i) => gsap.fromTo(el.querySelector('.pane'), { '--on': 0 }, { '--on': 1, duration: 0.5, delay: i * 0.25, scrollTrigger: { trigger: el, start: 'top 75%' } })); }, { scope: root });
  return (
    <div ref={root}>
      <Tour />
      <section className="band"><div className="wrap">
        <div className="lead"><h2>Try it before you enroll</h2><p>This is a real lab from the clinic. A nurse calls out a position, and you find the angle.</p></div>
        <Near><Suspense fallback={<div className="lab-wait" />}><Lab lab={demo.lessons[0].lab} colour={demo.colour} /></Suspense></Near>
      </div></section>
      <section className="how"><div className="wrap">
        <h2>How a lamp comes on</h2>
        <div className="how-row">
          {[['Read', 'Short sections, clear tables and the words you will hear on the ward. Eleven to sixteen minutes a lesson.'], ['Practise', 'A 3D lab for every lesson. Move a bed, clear a room, calm a conversation, keep a CPR rhythm.'], ['Check', 'Four questions, each with an explanation. Three correct answers and the lamp gets brighter.']].map(([t, d], i) => <div className="how-step" key={t}><div className="pane" style={{ backgroundImage: `url(/rooms/${['m1', 'm3', 'm5'][i]}.webp)` }}><i /><i /><i /><i /></div><h3>{t}</h3><p>{d}</p></div>)}
        </div>
        <p className="sum">{courses.length} courses, {lessonCount} lessons, {hours(courses.reduce((n, c) => n + c.minutes, 0))} of guided study</p>
      </div></section>
      <section className="band"><div className="wrap">
        <div className="lead"><h2>Choose your way in</h2><p>Take the whole house, or only the rooms you need this month.</p></div>
        <div className="path-rows">{paths.map((p) => <Link key={p.id} to={`/paths#${p.id}`} className="path-row"><HouseMark size={72} only={[...p.courses, ...(p.exam ? ['exam'] : [])]} /><span><strong>{p.name}</strong>{p.who}</span><em>{hours(p.courses.reduce((n, id) => n + courseById[id].minutes, 0))}</em><Icon n="arrow" s={26} /></Link>)}</div>
      </div></section>
      <CertificateTry />
      <section className="band"><div className="wrap split"><div className="lead"><h2>Before you start</h2><p><Link to="/help">All questions and contact</Link></p></div><div className="faq">{[0, 4, 6].map((i) => <details key={faq[i].q}><summary>{faq[i].q}<Icon n="down" /></summary><p>{faq[i].a}</p></details>)}</div></div></section>
    </div>
  );
}
