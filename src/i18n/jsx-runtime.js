// The project's JSX runtime. It is React's own, plus one step: visible text goes through tr().
import * as R from 'react/jsx-runtime';
import { tr } from './tr.js';

const SPOKEN = ['placeholder', 'aria-label', 'alt', 'title'];
const each = (c) => (typeof c === 'string' ? tr(c) : Array.isArray(c) && c.some((x) => typeof x === 'string') ? c.map((x) => (typeof x === 'string' ? tr(x) : x)) : c);
export function translate(type, props) {
  if (!props || props.translate === 'no') return props;
  // `raw` marks lesson text that stays in English, even where a single word happens to be in the dictionary.
  if ('raw' in props) { const { raw, ...rest } = props; return rest; }
  let next = props;
  const c = each(props.children);
  if (c !== props.children) next = { ...next, children: c };
  if (typeof type === 'string') for (const k of SPOKEN) if (typeof props[k] === 'string') { const v = tr(props[k]); if (v !== props[k]) next = { ...next, [k]: v }; }
  return next;
}
export const Fragment = R.Fragment;
export const jsx = (type, props, key) => R.jsx(type, translate(type, props), key);
export const jsxs = (type, props, key) => R.jsxs(type, translate(type, props), key);
