// The rules of Shift mode. No React: tested in Node.
import { areas, day, sbar, surprises } from '../data/shift.js';
import { shuffle } from './progress.js';

const minutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
/** The fixed day, two surprises at their own time, and the handover at the end. */
export const buildShift = (random = Math.random) => [...[...day, ...shuffle(surprises, random).slice(0, 2)].sort((a, b) => minutes(a.at) - minutes(b.at)), sbar];
export const maxOf = (e) => (e.kind === 'choice' ? 2 : 4);
/** One point for each item that stands where it belongs. */
export const scoreOrder = (e, ids) => ids.filter((id, i) => e.items.find((x) => x.id === id).r === i + 1).length;
export const scoreSbar = (picks) => picks.filter(Boolean).length;
/** The final review: points for each area, and the total in percent. */
export function review(log) {
  const by = Object.fromEntries(Object.keys(areas).map((a) => [a, { got: 0, max: 0 }]));
  for (const { event, got } of log) { by[event.area].got += got; by[event.area].max += maxOf(event); }
  const got = log.reduce((n, x) => n + x.got, 0); const max = log.reduce((n, x) => n + maxOf(x.event), 0);
  return { by, got, max, percent: max ? Math.round((got / max) * 100) : 0 };
}
