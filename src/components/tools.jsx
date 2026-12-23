// Small pieces shared by the practice, toolbox and support pages.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../learning/store.js';
import { canSpeak, hush, speak, useVoice } from '../learning/speech.js';
import { language, tr } from '../i18n/tr.js';
import { Icon } from './ui.jsx';
import Picto from './Picto.jsx';

/** Reads a text aloud. `lang` is the language the text is written in. */
export function Listen({ text, lang = 'en', label = 'Listen', rate }) {
  const [on, setOn] = useState(false); useVoice(lang); useEffect(() => hush, [text]);
  if (!canSpeak) return null;
  return <button type="button" className="listen" aria-pressed={on} onClick={() => { if (on) { hush(); setOn(false); } else { setOn(true); speak(text, lang, { rate, onEnd: () => setOn(false) }); } }}><Icon n={on ? 'stop' : 'sound'} s={20} />{on ? 'Stop' : label}</button>;
}
/** Honest about what is not translated. */
export function EnglishOnly() { const lang = useStore((s) => s.lang); return lang === 'en' ? null : <p className="english-note">The menus are translated. This text is still in English.</p>; }
export const english = () => (language() === 'en' ? {} : { lang: 'en', dir: 'ltr' });

export function Hub({ items }) {
  return <ul className="hub">{items.map((x) => <li key={x.to} style={{ '--c': x.c }}><Link to={x.to}><span className="hub-pic"><Picto id={x.pic} size={68} /></span><strong>{x.t}</strong><span>{x.d}</span></Link></li>)}</ul>;
}
export const Back = ({ to, children }) => <Link className="crumb" to={to}>{children}</Link>;
export function Copy({ text }) { const say = useStore((s) => s.say); return <button type="button" className="btn line" onClick={() => navigator.clipboard.writeText(text()).then(() => say('Copied.'), () => say('Copying is blocked in this browser.'))}>Copy the text</button>; }

/** Prints one sheet alone, on A4 portrait. Whatever was typed is written into the copy. */
export function printSheet(el) {
  const root = document.createElement('div'); root.id = 'print-root'; const copy = el.cloneNode(true);
  const from = el.querySelectorAll('input, textarea, select'); copy.querySelectorAll('input, textarea, select').forEach((f, i) => {
    const o = from[i]; const s = document.createElement('span');
    if (o.type === 'checkbox') { s.className = `tick ${o.checked ? 'on' : ''}`; } else { s.className = 'typed'; s.textContent = o.tagName === 'SELECT' ? o.selectedOptions[0]?.textContent : o.value; }
    f.replaceWith(s);
  });
  copy.querySelectorAll('button, .no-print').forEach((b) => b.remove());
  root.append(copy); document.body.append(root); const title = document.title; document.title = `Wardlight ${copy.querySelector('h2')?.textContent || ''}`.trim();
  window.print(); document.title = title; root.remove();
}
export const PrintButton = ({ of }) => <button type="button" className="btn solid" onClick={() => printSheet(of.current)}>Print or save as PDF</button>;
export { tr };
