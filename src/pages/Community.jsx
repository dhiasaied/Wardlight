import { useState } from 'react';
import { Link } from 'react-router-dom';
import { locale } from '../i18n/tr.js';
import { boards, starterThreads } from '../data/support.js';
import { useStore } from '../learning/store.js';
import { Icon, PageHead, Tabs, useTitle } from '../components/ui.jsx';

const date = (t) => new Date(t).toLocaleDateString(locale(), { day: 'numeric', month: 'short' });
function Thread({ t }) {
  const { addReply, removeThread } = useStore(); const [text, setText] = useState('');
  return (
    <details className="thread"><summary><span><strong>{t.title}</strong>{t.author}{t.at && `, ${date(t.at)}`}</span><em>{t.replies.length === 1 ? '1 reply' : `${t.replies.length} replies`}</em><Icon n="down" /></summary>
      <div><p>{t.body}</p>{t.link && <p><Link to={t.link}>Open it</Link></p>}{t.replies.map((r) => <blockquote key={r.id}><cite>{r.author}, {date(r.at)}</cite>{r.body}</blockquote>)}
        <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) { addReply(t.id, text.trim()); setText(''); } }}><label className="field">Your reply<textarea rows="3" value={text} maxLength={1000} onChange={(e) => setText(e.target.value)} /></label><div className="row"><button className="btn solid" disabled={!text.trim()}>Reply</button>{t.at && <button type="button" className="link" onClick={() => removeThread(t.id)}>Delete this topic</button>}</div></form></div></details>
  );
}
export default function Community() {
  useTitle('Community'); const { threads, addThread, student, openEnroll, say } = useStore(); const [board, setBoard] = useState('introductions'); const [title, setTitle] = useState(''); const [body, setBody] = useState(''); const b = boards.find((x) => x.id === board);
  const extra = Object.fromEntries(threads.filter((t) => t.starter).map((t) => [t.id, t.replies])); const list = [...threads.filter((t) => !t.starter && t.board === board), ...starterThreads.filter((t) => t.board === board).map((t) => ({ ...t, replies: extra[t.id] || [] }))];
  const post = (e) => { e.preventDefault(); const run = () => { addThread(board, title.trim(), body.trim()); setTitle(''); setBody(''); say('Topic posted on your board.'); }; student ? run() : openEnroll({ then: run }); };
  return (
    <>
      <PageHead title="The common room"><p>Four boards for notices, introductions, doubts and everything else. Wardlight has no server yet, so what you write is saved in this browser and only you can see it.</p></PageHead>
      <section className="band"><div className="wrap"><Tabs label="Boards" value={board} onChange={setBoard} tabs={boards.map((x) => [x.id, x.name])} /><p className="lead-p">{b.d}</p>
        <div className="split wide-left"><div className="threads">{list.map((t) => <Thread key={t.id} t={t} />)}</div>
          {board !== 'notices' ? <form className="card" onSubmit={post}><h2>New topic</h2><label className="field">Title<input required value={title} maxLength={100} onChange={(e) => setTitle(e.target.value)} /></label><label className="field">Message<textarea required rows="5" value={body} maxLength={2000} onChange={(e) => setBody(e.target.value)} /></label><button className="btn solid" disabled={!title.trim() || !body.trim()}>Post topic</button><p className="meta">Never write a resident’s name or health details here.</p></form> : <div className="card"><h2>House rules</h2><ul><li>Be respectful.</li><li>Give your topic a clear title.</li><li>Check whether the question already exists.</li><li>Share your sources when you can.</li></ul></div>}</div>
      </div></section>
    </>
  );
}
