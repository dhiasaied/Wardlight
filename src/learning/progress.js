// Pure learning rules. No React, no browser: the tests run this file in Node.
import { core, courses, courseById, isCore, lessonKey, PROGRAMME } from '../data/courses.js';

export const RULES = {
  lessonPass: 3, // of 4
  assessment: { count: 10, pass: 7 },
  exam: { count: 25, pass: 19, minutes: 30 },
};

export const emptyRecord = () => ({
  student: null,
  enrolled: {},
  lessons: {}, // 'm1/dependency': { read, lab, check: {best, tries}, done }
  tests: {}, // m1..m5, exam: { best, total, tries, passedAt }
  certificates: {}, // m1..m5, programme
  activity: [],
  review: {}, // missed questions: { 'm1|question': { box, due } }
  daily: {}, // '2026-12-23': points
  logbook: {}, // skill id: { self, by, role, at, note }
  stories: {}, // story id: endings seen
  shifts: [], // finished shifts, newest first
  family: {}, // steps read in the family path
  quizzes: [], // quizzes made in trainer mode
});

export const lessonState = (r, c, l) => r.lessons[lessonKey(c, l)] || {};
export const isLessonDone = (r, c, l) => Boolean(lessonState(r, c, l).done);
export const doneCount = (r, c) => courseById[c].lessons.filter((l) => isLessonDone(r, c, l.id)).length;
export const allLessonsDone = (r, c) => doneCount(r, c) === courseById[c].lessons.length;
export const testPassed = (r, id) => Boolean(r.tests[id]?.passedAt);
export const examOpen = (r) => core.every((c) => testPassed(r, c.id));

/** 0 to 1. The assessment counts as one more lesson. This is also the lamp level. */
export function courseProgress(r, c) {
  const n = courseById[c].lessons.length;
  return (doneCount(r, c) + (testPassed(r, c) ? 1 : 0)) / (n + 1);
}
export function overallProgress(r, ids = core.map((c) => c.id), exam = true) {
  const parts = ids.map((id) => courseProgress(r, id));
  if (exam) parts.push(testPassed(r, 'exam') ? 1 : 0);
  return parts.reduce((a, b) => a + b, 0) / parts.length;
}
export const lampLevels = (r) => ({
  ...Object.fromEntries(courses.map((c) => [c.id, courseProgress(r, c.id)])),
  hall: 1,
  lantern: testPassed(r, 'exam') ? 1 : 0,
});

/** The five core courses, plus the annex courses this student has joined. */
export const myCourses = (r) => courses.filter((c) => isCore(c.id) || r.enrolled[c.id]);

/** The next thing a student should do, in programme order. */
export function nextStep(r) {
  const order = myCourses(r).sort((a, b) => Number(Boolean(r.enrolled[b.id])) - Number(Boolean(r.enrolled[a.id])));
  for (const c of order) {
    const lesson = c.lessons.find((l) => !isLessonDone(r, c.id, l.id));
    if (lesson) return { kind: 'lesson', course: c, lesson, to: `/learn/${c.id}/${lesson.id}` };
    if (!testPassed(r, c.id)) return { kind: 'assessment', course: c, to: `/assessment/${c.id}` };
  }
  if (!testPassed(r, 'exam')) return { kind: 'exam', to: '/assessment/exam' };
  return { kind: 'finished', to: '/house/certificates' };
}

const log = (r, text, to, at) => [{ text, to, at }, ...r.activity].slice(0, 60);

export function markLesson(r, c, l, patch, at = Date.now()) {
  const key = lessonKey(c, l);
  const before = r.lessons[key] || {};
  const next = { ...before, ...patch };
  if (patch.score !== undefined) {
    next.check = { best: Math.max(before.check?.best || 0, patch.score), tries: (before.check?.tries || 0) + 1 };
    delete next.score;
  }
  next.done = Boolean(before.done || (next.lab && (next.check?.best || 0) >= RULES.lessonPass));
  const justDone = next.done && !before.done;
  if (justDone) next.doneAt = at;
  const lesson = courseById[c].lessons.find((x) => x.id === l);
  return {
    ...r,
    enrolled: r.enrolled[c] ? r.enrolled : { ...r.enrolled, [c]: at },
    lessons: { ...r.lessons, [key]: next },
    activity: justDone ? log(r, `Completed “${lesson.title}”`, `/learn/${c}/${l}`, at) : r.activity,
  };
}

export function recordTest(r, id, score, total, at = Date.now()) {
  const rule = id === 'exam' ? RULES.exam : RULES.assessment;
  const before = r.tests[id] || { best: 0, tries: 0 };
  const passed = score >= rule.pass;
  const test = { best: Math.max(before.best, score), total, tries: before.tries + 1, lastAt: at, passedAt: before.passedAt || (passed ? at : null) };
  const name = id === 'exam' ? 'the final exam' : `the ${courseById[id].short} assessment`;
  const certId = id === 'exam' ? 'programme' : id;
  const certificates = { ...r.certificates };
  if (passed && !certificates[certId]) certificates[certId] = { at };
  return {
    ...r,
    tests: { ...r.tests, [id]: test },
    certificates,
    activity: log(r, `${passed ? 'Passed' : 'Attempted'} ${name}: ${score} of ${total}`, `/assessment/${id}`, at),
  };
}

export const certificateTitle = (id) => (id === 'programme' ? PROGRAMME.title : courseById[id].title);

/** Short reference that always comes out the same for the same person, course and date. */
export function certificateRef(name, id, at) {
  const text = `${name.trim().toLowerCase()}|${id}|${new Date(at).toISOString().slice(0, 10)}`;
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  const code = (h >>> 0).toString(36).toUpperCase().padStart(7, '0');
  return `WL-${(id === 'programme' ? 'PRG' : id).toUpperCase()}-${code}`;
}

export function shuffle(list, random = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** In the data the right answer is always first. This mixes the options and keeps track of it. */
export const mixOptions = (question, random) => {
  const options = shuffle(question.o.map((text, i) => ({ text, right: i === 0 })), random);
  return { ...question, options };
};
export const coursePool = (c) => [...courseById[c].lessons.flatMap((l) => l.check), ...courseById[c].extra].map((q) => ({ ...q, course: c }));

export function buildTest(id, random = Math.random) {
  if (id !== 'exam') return shuffle(coursePool(id), random).slice(0, RULES.assessment.count).map((q) => mixOptions(q, random));
  // Five from each course, so no room is left out of the exam.
  const each = RULES.exam.count / core.length;
  return shuffle(core.flatMap((c) => shuffle(coursePool(c.id), random).slice(0, each)), random).map((q) => mixOptions(q, random));
}

const day = (t) => { const d = new Date(t); return Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5); };
export function streak(activity, now = Date.now()) {
  const days = new Set(activity.map((a) => day(a.at)));
  let d = day(now);
  if (!days.has(d)) d -= 1;
  let n = 0;
  while (days.has(d)) { n += 1; d -= 1; }
  return n;
}

/** Spreads the remaining lessons and assessments over the chosen weekdays. */
export function studyPlan(r, { from, weekdays, perDay = 1 }) {
  const todo = [];
  for (const c of myCourses(r)) {
    for (const l of c.lessons) if (!isLessonDone(r, c.id, l.id)) todo.push({ title: l.title, course: c.id, to: `/learn/${c.id}/${l.id}` });
    if (!testPassed(r, c.id)) todo.push({ title: `Assessment: ${c.short}`, course: c.id, to: `/assessment/${c.id}` });
  }
  if (!testPassed(r, 'exam')) todo.push({ title: 'Final exam', course: 'exam', to: '/assessment/exam' });
  const plan = [];
  if (!weekdays.length) return plan;
  const d = new Date(from);
  while (todo.length) {
    if (weekdays.includes(d.getDay())) for (const item of todo.splice(0, perDay)) plan.push({ ...item, date: isoDay(d) });
    d.setDate(d.getDate() + 1);
  }
  return plan;
}
export const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Accepts a file exported from Profile. Throws when it is something else. */
export function readBackup(text) {
  const data = JSON.parse(text);
  if (data?.app !== 'wardlight' || typeof data.record !== 'object' || !data.record) throw new Error('not a Wardlight record');
  const clean = emptyRecord();
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  for (const key of ['enrolled', 'lessons', 'tests', 'certificates']) if (isObj(data.record[key])) clean[key] = data.record[key];
  for (const key of ['activity']) if (Array.isArray(data.record[key])) clean[key] = data.record[key].filter((a) => typeof a?.text === 'string' && typeof a.at === 'number').slice(0, 60);
  if (typeof data.record.student?.name === 'string') clean.student = { name: data.record.student.name.slice(0, 60), goal: String(data.record.student.goal || 'full').slice(0, 20), since: Number(data.record.student.since) || Date.now() };
  for (const key of ['review', 'daily', 'logbook', 'stories', 'family']) if (isObj(data.record[key])) clean[key] = data.record[key];
  if (Array.isArray(data.record.shifts)) clean.shifts = data.record.shifts.slice(0, 20);
  if (Array.isArray(data.record.quizzes)) clean.quizzes = data.record.quizzes.map(cleanQuiz).filter(Boolean);
  clean.notes = isObj(data.record.notes) ? data.record.notes : {};
  clean.threads = Array.isArray(data.record.threads) ? data.record.threads : [];
  clean.events = Array.isArray(data.record.events) ? data.record.events : [];
  return clean;
}

/** Checks a quiz that came from a file. Returns null when it can't be played. */
export function cleanQuiz(z) {
  const text = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const title = text(z?.title, 100);
  const questions = (Array.isArray(z?.questions) ? z.questions : []).slice(0, 60)
    .map((x) => ({ q: text(x?.q, 300), o: (Array.isArray(x?.o) ? x.o : []).slice(0, 4).map((o) => text(o, 200)).filter(Boolean), why: text(x?.why, 400) }))
    .filter((x) => x.q && x.o.length >= 2 && new Set(x.o).size === x.o.length);
  return title && questions.length ? { id: text(z.id, 20) || `q${Math.abs(hash(title + questions[0].q))}`, title, questions } : null;
}
const hash = (t) => [...t].reduce((h, c) => Math.imul(h ^ c.codePointAt(0), 16777619), 2166136261);

export const cprRate = (times) => {
  const t = times.slice(-6);
  return t.length < 3 ? 0 : Math.round((60000 * (t.length - 1)) / (t[t.length - 1] - t[0]));
};
