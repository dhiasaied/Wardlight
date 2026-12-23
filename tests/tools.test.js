import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyRecord, cleanQuiz, markLesson, readBackup, recordTest } from '../src/learning/progress.js';
import { answered, dueNow, missed, pile, reviewKey, STEPS } from '../src/learning/review.js';
import { domains, left, nextSide, skillsReview, turned } from '../src/learning/care.js';
import { buildShift, maxOf, review, scoreOrder, scoreSbar } from '../src/learning/shift.js';
import { areas, surprises } from '../src/data/shift.js';
import { courses, courseById, findLesson } from '../src/data/courses.js';
import { glossary } from '../src/data/glossary.js';
import { stories, endingsOf } from '../src/data/stories.js';
import { caseOf, daily } from '../src/data/daily.js';
import { activities, themes } from '../src/data/toolbox.js';
import { phraseGroups, phrases } from '../src/data/phrases.js';
import { pictos } from '../src/data/pictos.js';
import { family, interview, jobs, skillCount, skills } from '../src/data/people.js';

const DAY = 864e5; const q = courseById.m1.lessons[0].check[0].q; const key = reviewKey('m1', q);
test('a missed question comes back after 1, 3, 7, 14 and 30 days, then leaves', () => {
  let r = missed({}, [{ course: 'm1', q }], 0);
  assert.equal(dueNow(r, 0).length, 0);
  let t = 0;
  for (const [i, d] of STEPS.entries()) { t += d * DAY; assert.equal(r[key].due, t); assert.equal(dueNow(r, t).length, 1); r = answered(r, key, true, t); assert.equal(Boolean(r[key]), i < STEPS.length - 1); }
});
test('a wrong answer starts the waiting again', () => {
  let r = missed({}, [{ course: 'm1', q }], 0); r = answered(r, key, true, DAY); assert.equal(r[key].box, 1); r = answered(r, key, false, 4 * DAY); assert.deepEqual(r[key], { box: 0, due: 5 * DAY });
  assert.equal(pile({ ...r, 'm1|gone': { box: 0, due: 0 }, 'zz|x': { box: 0, due: 0 } }).length, 1);
});
test('turning goes back, left, back, right', () => {
  let t = { side: 'back', min: 120, at: 0 }; const seen = []; for (let i = 0; i < 5; i++) { t = turned(t, i); seen.push(t.side); }
  assert.deepEqual(seen, ['left', 'back', 'right', 'back', 'left']); assert.equal(nextSide({ side: 'right' }), 'back');
  assert.equal(left({ at: 0, min: 60 }, 3600000), 0); assert.ok(left({ at: 0, min: 60 }, 3660000) < 0);
});
test('every shift runs from morning to the handover, with two surprises', () => {
  for (let i = 0; i < 30; i++) { const s = buildShift(); assert.equal(s.length, 9); assert.equal(s.at(-1).kind, 'sbar'); assert.equal(s.filter((e) => surprises.includes(e)).length, 2); const at = s.map((e) => e.at); assert.deepEqual(at, [...at].sort()); for (const e of s) assert.ok(areas[e.area]); }
});
test('a perfect shift gives 100 percent, a bad one 0', () => {
  const s = buildShift();
  assert.equal(review(s.map((event) => ({ event, got: event.kind === 'prioritise' ? scoreOrder(event, [...event.items].sort((a, b) => a.r - b.r).map((x) => x.id)) : event.kind === 'sbar' ? scoreSbar([true, true, true, true]) : 2 }))).percent, 100);
  assert.equal(review(s.map((event) => ({ event, got: 0 }))).percent, 0);
  for (const e of s) if (e.kind === 'choice') assert.deepEqual(e.o.map((o) => o.s).sort(), [0, 1, 2], e.id); else assert.equal(maxOf(e), 4);
});
test('every story scene can be reached, leads somewhere and has a good, mixed and bad ending', () => {
  for (const s of stories) {
    const seen = new Set(); const go = (id) => { if (seen.has(id)) return; seen.add(id); assert.ok(s.scenes[id], `${s.id}/${id}`); (s.scenes[id].o || []).forEach(([, to]) => go(to)); }; go(s.first);
    assert.equal(seen.size, Object.keys(s.scenes).length, s.id);
    for (const [id, n] of Object.entries(s.scenes)) assert.ok(n.end ? n.learn && n.title : n.o.length >= 2, `${s.id}/${id}`);
    assert.deepEqual([...new Set(endingsOf(s).map((id) => s.scenes[id].end))].sort(), ['good', 'mixed', 'poor']);
  }
});
test('the daily case changes each day and stays the same within it', () => {
  const a = caseOf(new Date(2026, 11, 23, 1)); assert.equal(a, caseOf(new Date(2026, 11, 23, 23))); assert.notEqual(a, caseOf(new Date(2026, 11, 24)));
  for (const c of daily) { assert.equal(new Set(c.o).size, 3); assert.ok(courseById[c.c]); }
});
test('the skills review covers every course once and names strengths, gaps and one next lesson', () => {
  assert.deepEqual(domains.flatMap((d) => d.courses).sort(), courses.map((c) => c.id).sort());
  let r = emptyRecord(); let v = skillsReview(r); assert.equal(v.strong.length + v.gaps.length, 0); assert.ok(v.advice.lesson);
  for (const l of courseById.m5.lessons) r = markLesson(r, 'm5', l.id, { lab: true, score: 4 }); r = recordTest(r, 'm5', 10, 10);
  r = markLesson(r, 'm10', courseById.m10.lessons[0].id, { score: 1 });
  v = skillsReview(r); assert.equal(v.strong[0].id, 'alarm'); assert.equal(Math.round(v.strong[0].score * 100), 100); assert.equal(v.gaps[0].id, 'rights'); assert.equal(v.advice.course.id, 'm10');
  const l = courseById.m3.lessons[1]; r.review = missed({}, l.check.slice(0, 3).map((x) => ({ course: 'm3', q: x.q })), 0); assert.equal(skillsReview(r).advice.lesson.id, l.id);
});
test('quizzes from files are cleaned or refused', () => {
  assert.equal(cleanQuiz(null), null); assert.equal(cleanQuiz({ title: 'x', questions: [{ q: 'a', o: ['1'] }] }), null); assert.equal(cleanQuiz({ title: 'x', questions: [{ q: 'a', o: ['1', '1'] }] }), null);
  const z = cleanQuiz({ title: ' Hands ', questions: [{ q: 'When?', o: ['Before', 'Never', '', 3], why: 5 }], extra: 1 }); assert.equal(z.title, 'Hands'); assert.deepEqual(z.questions, [{ q: 'When?', o: ['Before', 'Never'], why: '' }]); assert.ok(z.id);
});
test('a backup keeps the logbook, missed questions, shifts and quizzes', () => {
  const r = { ...emptyRecord(), student: { name: 'Ana' }, logbook: { hands: { self: 2, by: 'Eva' } }, review: missed({}, [{ course: 'm1', q }], 0), shifts: [{ at: 1, percent: 80 }], quizzes: [{ id: 'a', title: 'T', questions: [{ q: 'Q', o: ['1', '2'], why: '' }] }] };
  const b = readBackup(JSON.stringify({ app: 'wardlight', record: r })); for (const k of ['logbook', 'review', 'shifts', 'quizzes']) assert.deepEqual(b[k], r[k], k);
});
test('new labs hold together', () => {
  const PPE = ['gloves', 'apron', 'mask', 'goggles'];
  for (const c of courses) for (const { id, lab } of c.lessons) {
    if (lab.type === 'hands') for (const t of lab.tasks) assert.ok(t.need.every((n) => PPE.includes(n)) && t.why, id);
    if (lab.type === 'pressure') { for (const r of lab.rounds) assert.ok(r.points.some((x) => x[2]) && r.points.some((x) => !x[2])); assert.equal(lab.aids.o.filter((o) => o[2]).length, 3); }
    if (lab.type === 'cases') for (const x of lab.cases) assert.ok(x.clues.length && new Set(x.o).size === 3 && x.look.pose, id);
    if (lab.type === 'texture') for (const x of lab.rounds) { assert.equal(x.plates.filter((y) => y[2]).length, 1); assert.ok(x.plates[0][2] && x.drinks[0][2], id); }
    if (lab.type === 'nonverbal') for (const x of lab.rounds) assert.ok(x.pick.every((y) => pictos[y]), id);
    if (lab.type === 'adapt') assert.ok(lab.items.some((x) => x.bad) && lab.items.some((x) => !x.bad));
  }
});
test('every word to keep has a definition', () => { const known = new Set(glossary.map((g) => g.term.toLowerCase())); for (const c of courses) for (const l of c.lessons) for (const t of l.terms) assert.ok(known.has(t.toLowerCase()), `${l.id}: ${t}`); });
test('phrases and pictures exist in all five languages', () => {
  for (const x of phrases) { for (const l of ['en', 'fr', 'es', 'it', 'ar', 'say']) assert.ok(x[l], `${x.en} ${l}`); assert.ok(phraseGroups.some(([g]) => g === x.g)); }
  for (const [id, x] of Object.entries(pictos)) for (const l of ['en', 'fr', 'es', 'it', 'ar']) assert.ok(x.t[l], `${id} ${l}`);
});
test('activities cover every theme and level; people data points at real courses', () => {
  for (const t of Object.keys(themes)) for (const l of [1, 2, 3]) assert.ok(activities.some((a) => a.theme === t && a.level.includes(l)), `${t} ${l}`);
  for (const j of jobs) assert.ok(courseById[j.c]); for (const g of skills) assert.ok(courseById[g.c]); assert.equal(new Set(skills.flatMap((g) => g.list.map((x) => x[0]))).size, skillCount); assert.equal(new Set(family.map((s) => s.id)).size, 6); assert.ok(interview.every((x) => x.good.length === 3)); assert.ok(findLesson('m1', courseById.m1.lessons[0].id));
});
test('every language has the same entries, with the same numbers and gaps', async () => {
  const { default: fr } = await import('../src/i18n/fr.js'); const keys = Object.keys(fr); const count = (s, x) => s.split(x).length;
  for (const l of ['es', 'it', 'ar']) assert.deepEqual(Object.keys((await import(`../src/i18n/${l}.js`)).default), keys, l);
  for (const l of ['fr', 'es', 'it', 'ar']) for (const [k, v] of Object.entries((await import(`../src/i18n/${l}.js`)).default)) assert.ok(v && count(k, '#') === count(v, '#') && count(k, '{}') === count(v, '{}'), `${l}: ${k}`);
});
test('translation handles numbers, gaps and unknown text', async () => {
  const { tr, setLanguage, loadPack } = await import('../src/i18n/tr.js'); await loadPack('fr'); setLanguage('fr');
  assert.equal(tr('3 of 4'), '3 sur 4'); assert.equal(tr(' Courses '), ' Cours '); assert.equal(tr('Next: Fear and fog'), 'Ensuite : Fear and fog'); assert.equal(tr('Next: First aid'), 'Ensuite : Premiers secours');
  assert.equal(tr('Passed the First aid assessment: 9 of 10'), 'Réussi, évaluation « Premiers secours » : 9 sur 10'); assert.equal(tr('Rosa'), 'Rosa'); setLanguage('en'); assert.equal(tr('Courses'), 'Courses');
});
