import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { EnrollDialog, Footer, Nav, Toast } from './components/ui.jsx';
import { useStore, reducedMotion } from './learning/store.js';
import { left } from './learning/care.js';
import { hasPack, loadPack, tr } from './i18n/tr.js';

gsap.registerPlugin(ScrollTrigger);
const Home = lazy(() => import('./pages/Home.jsx'));
const Courses = lazy(() => import('./pages/Courses.jsx'));
const Course = lazy(() => import('./pages/Course.jsx'));
const Lesson = lazy(() => import('./pages/Lesson.jsx'));
const Assessment = lazy(() => import('./pages/Assessment.jsx'));
const Paths = lazy(() => import('./pages/Paths.jsx'));
const Library = lazy(() => import('./pages/Library.jsx'));
const Community = lazy(() => import('./pages/Community.jsx'));
const Help = lazy(() => import('./pages/Help.jsx'));
const MyHouse = lazy(() => import('./pages/MyHouse.jsx'));
const pick = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));
const practice = () => import('./pages/Practice.jsx'); const toolbox = () => import('./pages/Toolbox.jsx'); const support = () => import('./pages/Support.jsx');
const Practice = pick(practice, 'Practice'); const Stories = pick(practice, 'Stories'); const Story = pick(practice, 'Story'); const Today = pick(practice, 'Today'); const Review = pick(practice, 'Review'); const Shoes = pick(practice, 'Shoes');
const Shift = lazy(() => import('./pages/Shift.jsx')); const Toolbox = pick(toolbox, 'Toolbox'); const Tool = pick(toolbox, 'Tool'); const Support = pick(support, 'Support'); const Space = pick(support, 'Space');
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

let lenis;
function Scrolling() {
  const calm = useStore((s) => s.calm); const { pathname, hash } = useLocation();
  useEffect(() => {
    if (calm || reducedMotion()) return undefined;
    lenis = new Lenis({ lerp: 0.12 }); lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null; };
  }, [calm]);
  useEffect(() => { if (hash) return; if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); else window.scrollTo(0, 0); document.getElementById('main')?.focus({ preventScroll: true }); }, [pathname, hash]);
  return null;
}
export const scrollToY = (y) => { if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else window.scrollTo(0, y); };

/** Reminds about a due turn on every page, once for each turn. */
function TimerWatch() {
  const timers = useStore((s) => s.timers); const told = useRef({});
  useEffect(() => { if (!timers.length) return undefined; const look = () => timers.forEach((t) => { if (left(t, Date.now()) <= 0 && told.current[t.id] !== t.at) { told.current[t.id] = t.at; useStore.getState().say(`${t.room}: ${tr('turning is due now.')}`); } }); look(); const x = setInterval(look, 5000); return () => clearInterval(x); }, [timers]);
  return null;
}
export default function App() {
  const lang = useStore((s) => s.lang);
  // Each language is loaded when it is chosen. The page is then drawn again from the top.
  const [ready, setReady] = useState(hasPack(lang)); useEffect(() => { let on = true; if (hasPack(lang)) setReady(lang); else { setReady(false); loadPack(lang).then(() => on && setReady(lang), () => on && setReady(lang)); } return () => { on = false; }; }, [lang]);
  if (!ready) return <div className="loading" role="status" />;
  return (
    <BrowserRouter key={lang}>
      <a className="skip" href="#main">Skip to content</a>
      <Scrolling /><Nav />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="loading" role="status"><span>Turning on the lights</span></div>}>
          <Routes>
            <Route path="/" element={<Home />} /><Route path="/courses" element={<Courses />} /><Route path="/courses/:id" element={<Course />} />
            <Route path="/learn/:id/:lessonId" element={<Lesson />} /><Route path="/assessment/:id" element={<Assessment />} />
            <Route path="/paths" element={<Paths />} /><Route path="/library" element={<Library />} /><Route path="/community" element={<Community />} /><Route path="/help" element={<Help />} />
            <Route path="/practice" element={<Practice />} /><Route path="/practice/shift" element={<Shift />} /><Route path="/practice/stories" element={<Stories />} /><Route path="/practice/stories/:id" element={<Story />} /><Route path="/practice/today" element={<Today />} /><Route path="/practice/review" element={<Review />} /><Route path="/practice/shoes" element={<Shoes />} />
            <Route path="/toolbox" element={<Toolbox />} /><Route path="/toolbox/:tool" element={<Tool />} /><Route path="/support" element={<Support />} /><Route path="/support/:space" element={<Space />} />
            <Route path="/house/*" element={<MyHouse />} /><Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </Suspense>
      </main>
      <EnrollDialog /><Toast /><TimerWatch />
    </BrowserRouter>
  );
}
