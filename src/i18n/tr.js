// The interface is written in English. Each other language is a dictionary from the English text.
// Shared through globalThis, so that the pages and the JSX runtime always use the same dictionary.
const S = (globalThis.__wardlight ||= { packs: {}, lang: 'en', words: null });
export const LANGS = [['en', 'English'], ['fr', 'Français'], ['es', 'Español'], ['it', 'Italiano'], ['ar', 'العربية']];
export const VOICES = { en: 'en-GB', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', ar: 'ar-SA' };
export const locale = () => ({ en: 'en-GB', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', ar: 'ar-u-nu-latn' })[S.lang];
export const language = () => S.lang;
export const isRtl = () => S.lang === 'ar';
export const addPack = (id, pack) => { S.packs[id] = pack; if (id === S.lang) S.words = pack; };
/** Entries with a gap, such as “Next: {}”. “#” is a number there too. What fills the gap is translated as well. */
const gaps = new WeakMap(); const NUM = '\\d+(?:[.:]\\d+)*';
function gapsOf(pack) {
  if (!gaps.has(pack)) gaps.set(pack, Object.entries(pack).filter(([k]) => k.includes('{}')).map(([k, v]) => ({ marks: k.match(/{}|#/g), v, re: new RegExp(`^${k.split(/({}|#)/).map((x) => (x === '{}' ? '(.+?)' : x === '#' ? `(${NUM})` : x.replace(/[.*+?^$()|[\]\\]/g, '\\$&'))).join('')}$`) })));
  return gaps.get(pack);
}
export const hasPack = (id) => id === 'en' || Boolean(S.packs[id]);
const load = { fr: () => import('./fr.js'), es: () => import('./es.js'), it: () => import('./it.js'), ar: () => import('./ar.js') };
export const loadPack = (id) => load[id]().then((m) => addPack(id, m.default));
export function setLanguage(id) { S.lang = id; S.words = S.packs[id] || null; }

/** In development, everything shown on screen is noted so that missing translations can be listed. */
const seen = import.meta.env?.DEV ? (globalThis.__seen ||= new Set()) : null;

/** Translates a text. Numbers are taken out first, so “3 of 4” uses the entry “# of #”. */
export function tr(text) {
  if (typeof text !== 'string') return text;
  const core = text.trim();
  if (!core || !/\p{L}{2}/u.test(core)) return text;
  if (seen && S.lang === 'en') seen.add(core);
  const { words } = S;
  if (!words) return text;
  let out = words[core];
  if (out === undefined && /\d/.test(core)) {
    const n = core.match(/\d+(?:[.:]\d+)*/g); const found = words[core.replace(/\d+(?:[.:]\d+)*/g, '#')];
    if (found !== undefined) { let i = 0; out = found.replace(/#/g, () => n[i++]); }
  }
  if (out === undefined) for (const { re, marks, v } of gapsOf(words)) {
    const m = core.match(re); if (!m) continue;
    const fill = { '{}': [], '#': [] }; marks.forEach((k, i) => fill[k].push(k === '#' ? m[i + 1] : tr(m[i + 1])));
    out = v.replace(/{}|#/g, (k) => fill[k].shift()); break;
  }
  if (out === undefined && seen) (globalThis.__missing ||= new Set()).add(core);
  return out === undefined ? text : text.replace(core, () => out);
}
