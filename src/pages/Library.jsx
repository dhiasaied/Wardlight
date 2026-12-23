import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { courses, courseById } from '../data/courses.js';
import { glossary, words } from '../data/glossary.js';
import { videos } from '../data/support.js';
import { HouseMark, Icon, PageHead, Tabs, useTitle } from '../components/ui.jsx';
import { english, EnglishOnly } from '../components/tools.jsx';

/** The original site listed a hangman game for each topic. Here a wrong letter turns off a lamp. */
function WordLamp() {
  const [course, setCourse] = useState('all'); const pool = useMemo(() => words.filter((w) => course === 'all' || w.c === course), [course]); const draw = (not) => { const p = pool.filter((w) => w !== not); return (p.length ? p : pool)[Math.floor(Math.random() * (p.length || pool.length))]; };
  const [word, setWord] = useState(() => words[Math.floor(Math.random() * words.length)]); const [tried, setTried] = useState([]); const [won, setWon] = useState(0);
  const letters = word.term.toUpperCase().split(''); const wrong = tried.filter((t) => !letters.includes(t)).length; const solved = letters.every((x) => tried.includes(x)); const lost = wrong >= 6; const on = ['m1', 'm3', 'm4', 'm2', 'm5', 'exam'].slice(wrong);
  const reset = (w) => { setWord(w); setTried([]); };
  const press = (k) => { if (solved || lost || tried.includes(k)) return; const t = [...tried, k]; setTried(t); if (letters.every((x) => t.includes(x))) setWon(won + 1); };
  return (
    <div className="game" tabIndex={0} aria-label="Word Lamp. Type letters to guess." onKeyDown={(e) => { if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'SELECT') press(e.key.toUpperCase()); }}>
      <div className="game-house"><HouseMark size={230} only={on} /><p>{6 - Math.min(6, wrong)} lamps left</p></div>
      <div><label className="field">Words from<select value={course} onChange={(e) => { const v = e.target.value; setCourse(v); const p = words.filter((w) => v === 'all' || w.c === v); reset(p[Math.floor(Math.random() * p.length)]); }}><option value="all">All courses</option>{courses.map((c) => <option key={c.id} value={c.id}>{c.short}</option>)}</select></label>
        <p className="clue">{word.d}</p><p className="slots" aria-label={letters.map((x) => (tried.includes(x) || lost ? x : 'blank')).join(' ')}>{letters.map((x, i) => <span key={i} className={lost && !tried.includes(x) ? 'missed' : ''}>{tried.includes(x) || lost ? x : ''}</span>)}</p>
        <div className="keys">{'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((k) => <button key={k} disabled={tried.includes(k) || solved || lost} className={tried.includes(k) ? (letters.includes(k) ? 'hit' : 'miss') : ''} onClick={() => press(k)}>{k}</button>)}</div>
        <p role="status">{solved && <strong>Yes, {word.term.toLowerCase()}. </strong>}{lost && <strong>The word was {word.term.toLowerCase()}. </strong>}{won > 0 && `${won} solved so far.`}</p>{(solved || lost) && <button className="btn solid" onClick={() => reset(draw(word))}>Next word</button>}</div>
    </div>
  );
}
export default function Library() {
  useTitle('Library'); const [p, setP] = useSearchParams(); const tab = ['words', 'videos', 'game'].includes(p.get('tab')) ? p.get('tab') : 'words'; const [q, setQ] = useState('');
  const found = glossary.filter((g) => `${g.term} ${g.d}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <PageHead title="The library"><p>The words of the job, films worth watching, and a game for the bus.</p></PageHead>
      <section className="band"><div className="wrap"><Tabs label="Library" value={tab} onChange={(t) => setP({ tab: t }, { replace: true, preventScrollReset: true })} tabs={[['words', 'Glossary'], ['videos', 'Videos'], ['game', 'Word Lamp']]} />
        {tab === 'words' && <><EnglishOnly /><div className="filters"><label className="field">Search {glossary.length} terms<input type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label></div><dl className="glossary" {...english()}>{found.map((g) => <div key={g.term} style={{ '--c': courseById[g.c].colour.solid }}><dt raw>{g.term}<b>{courseById[g.c].code}</b></dt><dd raw>{g.d}</dd></div>)}</dl>{!found.length && <p className="empty">No term matches “{q}”.</p>}</>}
        {tab === 'videos' && <><p className="lead-p">These films open on YouTube in a new tab. They belong to their authors and may differ from your centre’s protocol.</p><ul className="lesson-rows">{videos.map((v) => <li key={v.url}><a href={v.url} target="_blank" rel="noreferrer" style={{ '--c': courseById[v.c].colour.solid }}><b>{courseById[v.c].code}</b><span><strong>{v.t}</strong>{v.d}</span><em>{v.by}</em><Icon n="out" /></a></li>)}</ul></>}
        {tab === 'game' && <WordLamp />}
      </div></section>
    </>
  );
}
