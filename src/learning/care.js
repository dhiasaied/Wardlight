// Turning timers and the skills review. Pure rules, tested in Node.
import { courses } from '../data/courses.js';
import { isLessonDone, lessonState, myCourses } from './progress.js';
import { pile } from './review.js';

/** Seconds until the next turn. Negative when it is late. */
export const left = (t, now) => Math.round((t.at + t.min * 60000 - now) / 1000);
/** Back, left, back, right, and round again. `from` is the last side the person lay on. */
export const nextSide = (t) => (t.side !== 'back' ? 'back' : t.from === 'left' ? 'right' : 'left');
export const turned = (t, now) => ({ ...t, side: nextSide(t), from: t.side === 'back' ? t.from : t.side, at: now });

/** What the skills review looks at. Each skill draws on whole courses. */
export const domains = [
  { id: 'body', name: 'Hygiene and skin', courses: ['m2', 'm6'] },
  { id: 'move', name: 'Moving and transfers', courses: ['m1', 'm8'] },
  { id: 'watch', name: 'Observing and reporting', courses: ['m3', 'm13'] },
  { id: 'alarm', name: 'Emergencies', courses: ['m5'] },
  { id: 'talk', name: 'Relationship and communication', courses: ['m4', 'm11'] },
  { id: 'mind', name: 'Dementia', courses: ['m7'] },
  { id: 'end', name: 'End of life', courses: ['m9'] },
  { id: 'rights', name: 'Rights and ethics', courses: ['m10'] },
  { id: 'home', name: 'Care at home', courses: ['m12'] },
];
/** Score 0 to 1 for each skill: half for finished lessons, half for how well the questions went. */
export function skillsReview(r) {
  const waiting = pile(r.review);
  const list = domains.map((d) => {
    const cs = d.courses.map((id) => courses.find((c) => c.id === id)); const lessons = cs.flatMap((c) => c.lessons.map((l) => ({ c, l })));
    const done = lessons.filter(({ c, l }) => isLessonDone(r, c.id, l.id)).length;
    const marks = [...lessons.map(({ c, l }) => lessonState(r, c.id, l.id).check?.best).filter((x) => x !== undefined).map((x) => x / 4), ...cs.map((c) => r.tests[c.id]).filter(Boolean).map((t) => t.best / t.total)];
    const quality = marks.length ? marks.reduce((a, b) => a + b, 0) / marks.length : 0;
    const missed = waiting.filter((x) => d.courses.includes(x.course.id)).length;
    return { ...d, started: marks.length > 0 || done > 0, score: Math.max(0, (done / lessons.length) * 0.5 + quality * 0.5 - Math.min(0.1, missed * 0.02)) * (marks.length || done ? 1 : 0), done, lessons: lessons.length, missed };
  });
  const started = list.filter((x) => x.started);
  const strong = started.filter((x) => x.score >= 0.7).sort((a, b) => b.score - a.score).slice(0, 3);
  const gaps = started.filter((x) => x.score < 0.7).sort((a, b) => a.score - b.score).slice(0, 3);
  return { list, strong, gaps, advice: advice(r, gaps, waiting) };
}
/** One lesson: first a missed topic, then the weakest skill, then the programme. */
function advice(r, gaps, waiting) {
  const again = waiting.find((x) => x.question.lesson);
  if (again && waiting.length >= 3) return { why: 'You missed questions on this topic.', course: again.course, lesson: again.question.lesson };
  for (const g of gaps) for (const id of g.courses) { const c = courses.find((x) => x.id === id); const l = c.lessons.find((x) => !isLessonDone(r, id, x.id)); if (l) return { why: 'It builds up one of your gaps.', course: c, lesson: l }; }
  const mine = myCourses(r); for (const c of [...mine, ...courses.filter((x) => !mine.includes(x))]) { const l = c.lessons.find((x) => !isLessonDone(r, c.id, x.id)); if (l) return { why: 'It is the next step in your programme.', course: c, lesson: l }; }
  return null;
}
