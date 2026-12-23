import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../src/learning/progress.js';
import { annex, core, courses, paths, lessonCount } from '../src/data/courses.js';
import { glossary, words } from '../src/data/glossary.js';
import { starterThreads, boards, videos } from '../src/data/support.js';

const finish = (r, c) => c.lessons.reduce((acc, l) => P.markLesson(P.markLesson(acc, c.id, l.id, { lab: true }), c.id, l.id, { score: 4 }), r);

test('every lesson has content, a playable lab and four fair questions', () => {
  const ids = new Set();
  for (const c of courses) for (const l of c.lessons) {
    assert.ok(!ids.has(c.id + l.id)); ids.add(c.id + l.id);
    assert.ok(l.sections.length >= 4 || l.sections.length === 3, l.id);
    assert.equal(l.check.length, 4, l.id);
    assert.ok(l.lab.title && l.lab.intro, l.id);
    if (l.lab.type === 'sort') for (const i of l.lab.items) assert.ok(l.lab.bins.some((b) => b.id === i.bin), i.id);
    if (l.lab.type === 'hazard') assert.ok(l.lab.items.some((i) => !i.bad) && l.lab.items.some((i) => i.bad));
    if (l.lab.type === 'dialogue') for (const s of l.lab.steps) assert.equal(s.o.filter((o) => o.s === 2).length, 1, l.id);
    if (l.lab.type === 'bed') for (const t of l.lab.tasks) assert.ok(t.back[0] < t.back[1] && t.ok);
  }
  assert.equal(ids.size, lessonCount);
});
test('questions have four different options and an explanation', () => {
  for (const c of courses) for (const q of P.coursePool(c.id)) {
    assert.equal(new Set(q.o).size, 4, q.q);
    assert.ok(q.why, q.q);
  }
});
test('numbers quoted on hazard labs match the hazards', () => {
  const n = { four: 4, five: 5 };
  for (const c of courses) for (const { lab } of c.lessons) if (lab.type === 'hazard') {
    const said = lab.intro.match(/\b(four|five)\b/)[1];
    assert.equal(lab.items.filter((i) => i.bad).length, n[said], lab.title);
  }
});
test('a lesson needs both the lab and a passed check', () => {
  let r = P.emptyRecord();
  r = P.markLesson(r, 'm1', 'dependency', { score: 4 });
  assert.equal(P.isLessonDone(r, 'm1', 'dependency'), false);
  r = P.markLesson(r, 'm1', 'dependency', { lab: true });
  assert.equal(P.isLessonDone(r, 'm1', 'dependency'), true);
  r = P.markLesson(r, 'm1', 'dependency', { score: 0 });
  assert.equal(P.isLessonDone(r, 'm1', 'dependency'), true, 'a worse retry never takes it away');
  assert.equal(r.lessons['m1/dependency'].check.best, 4);
  assert.equal(r.activity.length, 1);
});
test('a check below the pass mark does not complete the lesson', () => {
  let r = P.markLesson(P.emptyRecord(), 'm1', 'dependency', { lab: true });
  r = P.markLesson(r, 'm1', 'dependency', { score: 2 });
  assert.equal(P.isLessonDone(r, 'm1', 'dependency'), false);
});
test('assessments award one certificate and keep the first date', () => {
  let r = finish(P.emptyRecord(), courses[0]);
  assert.equal(P.allLessonsDone(r, 'm1'), true);
  r = P.recordTest(r, 'm1', 6, 10, 1000);
  assert.equal(r.certificates.m1, undefined);
  r = P.recordTest(r, 'm1', 7, 10, 2000);
  r = P.recordTest(r, 'm1', 10, 10, 3000);
  assert.deepEqual(r.certificates.m1, { at: 2000 });
  assert.equal(r.tests.m1.best, 10);
  assert.equal(P.courseProgress(r, 'm1'), 1);
});
test('the exam opens after the five core assessments and gives the programme certificate', () => {
  let r = P.emptyRecord();
  for (const c of core) { assert.equal(P.examOpen(r), false); r = P.recordTest(finish(r, c), c.id, 9, 10); }
  assert.equal(P.examOpen(r), true);
  assert.equal(P.nextStep(r).kind, 'exam');
  assert.equal(P.lampLevels(r).lantern, 0);
  r = P.recordTest(r, 'exam', 19, 25);
  assert.ok(r.certificates.programme);
  assert.equal(P.overallProgress(r), 1);
  assert.equal(P.nextStep(r).kind, 'finished');
});
test('tests draw the right number of unique questions with one right answer', () => {
  for (const id of [...courses.map((c) => c.id), 'exam']) {
    const t = P.buildTest(id);
    assert.equal(t.length, id === 'exam' ? 25 : 10);
    assert.equal(new Set(t.map((q) => q.q)).size, t.length);
    for (const q of t) { assert.equal(q.options.filter((o) => o.right).length, 1); assert.equal(q.options.find((o) => o.right).text, q.o[0]); }
  }
  const by = P.buildTest('exam').reduce((m, q) => ({ ...m, [q.course]: (m[q.course] || 0) + 1 }), {});
  assert.deepEqual(Object.values(by), [5, 5, 5, 5, 5]);
});
test('certificate references are stable and personal', () => {
  const at = Date.UTC(2026, 11, 23, 9);
  assert.equal(P.certificateRef('Ana Ruiz', 'm1', at), P.certificateRef(' ana ruiz ', 'm1', at + 1000));
  assert.notEqual(P.certificateRef('Ana Ruiz', 'm1', at), P.certificateRef('Ana Ruiz', 'm2', at));
  assert.notEqual(P.certificateRef('Ana Ruiz', 'm1', at), P.certificateRef('Ana Ruis', 'm1', at));
});
test('streak counts consecutive days and forgives today', () => {
  const now = new Date(2026, 11, 23, 12).getTime();
  const d = (n) => ({ at: now - n * 864e5 });
  assert.equal(P.streak([d(0), d(1), d(2), d(4)], now), 3);
  assert.equal(P.streak([d(1), d(2)], now), 2);
  assert.equal(P.streak([d(3)], now), 0);
});
test('the study plan covers everything on the chosen days only', () => {
  const sum = (list) => list.reduce((n, c) => n + c.lessons.length + 1, 0);
  const joined = { ...P.emptyRecord(), enrolled: { [annex[0].id]: 1 } };
  assert.equal(P.studyPlan(joined, { from: new Date(2026, 11, 23), weekdays: [1], perDay: 5 }).length, sum(core) + annex[0].lessons.length + 2, 'a joined annex course is planned too');
  const plan = P.studyPlan(P.emptyRecord(), { from: new Date(2026, 11, 23), weekdays: [1, 3], perDay: 2 });
  assert.equal(plan.length, sum(core) + 1);
  for (const e of plan) assert.ok([1, 3].includes(new Date(`${e.date}T12:00`).getDay()));
  assert.equal(plan.at(-1).title, 'Final exam');
  assert.deepEqual(P.studyPlan(P.emptyRecord(), { from: new Date(), weekdays: [] }), []);
});
test('backups round-trip and foreign files are refused', () => {
  const r = P.recordTest(finish(P.emptyRecord(), courses[0]), 'm1', 8, 10);
  const back = P.readBackup(JSON.stringify({ app: 'wardlight', record: { ...r, student: { name: 'Ana', goal: 'full', since: 5 } } }));
  assert.equal(P.courseProgress(back, 'm1'), 1);
  assert.equal(back.student.name, 'Ana');
  assert.throws(() => P.readBackup('{"a":1}'));
  assert.throws(() => P.readBackup('hello'));
});
test('the CPR meter reads 110 a minute from evenly spaced presses', () => {
  const gap = 60000 / 110;
  assert.equal(P.cprRate([0, 1, 2, 3, 4, 5].map((i) => i * gap)), 110);
  assert.equal(P.cprRate([0, 500]), 0);
});
test('paths, glossary, threads and videos point at things that exist', () => {
  const ids = courses.map((c) => c.id);
  for (const p of paths) assert.ok(p.courses.every((c) => ids.includes(c)));
  for (const g of [...glossary, ...videos]) assert.ok(ids.includes(g.c), g.term || g.t);
  for (const id of ids) assert.ok(words.some((w) => w.c === id), `no game words for ${id}`);
  for (const t of starterThreads) assert.ok(boards.some((b) => b.id === t.board));
  for (const c of courses) for (const l of c.lessons) for (const t of l.terms) assert.equal(typeof t, 'string');
});
