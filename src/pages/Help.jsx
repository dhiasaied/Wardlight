import { useState } from 'react';
import { faq } from '../data/support.js';
import { useStore } from '../learning/store.js';
import { Icon, PageHead, useTitle } from '../components/ui.jsx';

const EMAIL = import.meta.env.VITE_SUPPORT_EMAIL || 'campus-support@example.com';
const kinds = ['Technical issue', 'Course information', 'My progress or certificate', 'Something else'];
export default function Help() {
  useTitle('Help'); const student = useStore((s) => s.student); const [f, setF] = useState({ name: student?.name || '', kind: '', message: '' }); const [err, setErr] = useState({}); const [sent, setSent] = useState(false); const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: '' }); setSent(false); };
  const send = (e) => { e.preventDefault(); const x = {}; if (f.name.trim().length < 2) x.name = 'Write your name.'; if (!f.kind) x.kind = 'Choose what it is about.'; if (f.message.trim().length < 10) x.message = 'Tell us a little more, at least ten characters.'; setErr(x); if (Object.keys(x).length) { document.getElementById(`h-${Object.keys(x)[0]}`).focus(); return; } window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Wardlight: ${f.kind}`)}&body=${encodeURIComponent(`${f.message.trim()}\n\n${f.name.trim()}`)}`; setSent(true); };
  return (
    <>
      <PageHead title="Help"><p>Answers first. If yours is missing, write to us.</p></PageHead>
      <section className="band"><div className="wrap split wide-left"><div className="faq">{faq.map((x) => <details key={x.q}><summary>{x.q}<Icon n="down" /></summary><p>{x.a}</p></details>)}</div>
        <form className="card" onSubmit={send} noValidate><h2>Write to us</h2>
          <label className="field">Name<input id="h-name" value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={Boolean(err.name)} /></label><p className="error" role="alert">{err.name}</p>
          <label className="field">What is it about?<select id="h-kind" value={f.kind} onChange={set('kind')} aria-invalid={Boolean(err.kind)}><option value="">Choose one</option>{kinds.map((k) => <option key={k}>{k}</option>)}</select></label><p className="error" role="alert">{err.kind}</p>
          <label className="field">Message<textarea id="h-message" rows="6" value={f.message} onChange={set('message')} aria-invalid={Boolean(err.message)} /></label><p className="error" role="alert">{err.message}</p>
          <button className="btn solid big">Write the email</button><p className="meta" role="status">{sent ? `Your email app should now show the message, addressed to ${EMAIL}. Press send there.` : 'This opens your own email app with the message ready to send.'}</p></form>
      </div></section>
    </>
  );
}
