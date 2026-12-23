// The panel pieces every lab shares.
export function Frame({ view, children }) { return <div className="lab"><div className="lab-view">{view}</div><div className="lab-panel">{children}</div></div>; }
export function Feedback({ f }) { return <div className="lab-feedback" role="status" aria-live="polite">{f && <p className={f.ok ? 'good' : 'bad'} key={f.key ?? f.text}><strong>{f.ok ? 'Right.' : 'Not quite.'}</strong> {f.text}</p>}</div>; }
export function Dots({ n, total }) { return <p className="lab-count"><strong>{n}</strong> of {total}</p>; }
export function Finished({ text, again }) { return <div className="lab-finished"><p><strong>Lab complete.</strong> {text}</p><button className="btn line" onClick={again}>Do it again</button></div>; }
