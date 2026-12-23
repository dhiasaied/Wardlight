// Spaced repetition for missed questions. Pure rules, tested in Node.
import { courseById } from '../data/courses.js';

export const STEPS = [1, 3, 7, 14, 30]; // days until the question comes back
const DAY = 864e5;
export const reviewKey = (course, q) => `${course}|${q}`;

/** Adds missed questions, or sends them back to the first step. */
export function missed(review, list, now = Date.now()) {
  const next = { ...review };
  for (const { course, q } of list) next[reviewKey(course, q)] = { box: 0, due: now + STEPS[0] * DAY };
  return next;
}
/** A right answer waits longer each time. After the last step the question leaves the pile. */
export function answered(review, key, right, now = Date.now()) {
  const next = { ...review };
  if (!next[key]) return next;
  const box = right ? next[key].box + 1 : 0;
  if (box >= STEPS.length) delete next[key];
  else next[key] = { box, due: now + STEPS[box] * DAY };
  return next;
}
/** Everything in the pile with its full question, soonest first. Questions that no longer exist are skipped. */
export function pile(review) {
  return Object.entries(review).map(([key, r]) => {
    const [id, ...rest] = key.split('|'); const c = courseById[id]; const text = rest.join('|');
    const question = c && [...c.lessons.flatMap((l) => l.check.map((q) => ({ ...q, lesson: l }))), ...c.extra].find((q) => q.q === text);
    return question && { key, course: c, question, ...r };
  }).filter(Boolean).sort((a, b) => a.due - b.due);
}
export const dueNow = (review, now = Date.now()) => pile(review).filter((x) => x.due <= now);
